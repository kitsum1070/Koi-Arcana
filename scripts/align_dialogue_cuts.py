"""Find where each excerpt in scripts/dialogue starts and ends in its voice file.

Times go to scripts/dialogue/cuts.json. Existing entries are kept unless --redo is given.
"""

from __future__ import annotations

import argparse
import json
from concurrent.futures import ProcessPoolExecutor

import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio, pad_or_trim
from faster_whisper.tokenizer import Tokenizer

from dialogue_spec import SPEC_DIR, Spec, voice_path

CUTS_PATH = SPEC_DIR / "cuts.json"
RATE = 16000
HOP = 160
LEAD = 0.05
TAIL = 0.1
SEARCH = 0.6


def loudness(audio: np.ndarray) -> np.ndarray:
    frames = len(audio) // HOP
    chunk = audio[: frames * HOP].reshape(frames, HOP)
    rms = np.sqrt((chunk**2).mean(axis=1) + 1e-12)
    return np.convolve(20 * np.log10(rms), np.ones(3) / 3, mode="same")


def quiet_gaps(audio: np.ndarray) -> list[tuple[float, float]]:
    level = loudness(audio)
    limit = np.percentile(level, 95) - 32
    gaps, start = [], None
    for index, quiet in enumerate([*(level < limit), False]):
        if quiet and start is None:
            start = index
        elif not quiet and start is not None:
            if index - start >= 5:
                gaps.append((start * HOP / RATE, index * HOP / RATE))
            start = None
    return gaps


def snap(gaps: list[tuple[float, float]], before: float, after: float) -> tuple[float, float] | None:
    centre = (before + after) / 2
    near = [gap for gap in gaps if gap[0] - SEARCH <= centre <= gap[1] + SEARCH]
    if not near:
        return None
    return min(near, key=lambda gap: max(gap[0] - centre, centre - gap[1], 0) - 0.4 * min(gap[1] - gap[0], 0.5))


def word_times(model: WhisperModel, tokenizer: Tokenizer, audio: np.ndarray, text: str) -> list[dict]:
    features = model.feature_extractor(audio)
    frames = min(features.shape[-1], model.feature_extractor.nb_max_frames)
    encoded = model.encode(pad_or_trim(features[:, :frames]))
    return model.find_alignment(tokenizer, [tokenizer.encode(text)], encoded, frames)[0]


def boundaries(words: list[dict], total: float, start: int, end: int) -> tuple[tuple[float, float], tuple[float, float]]:
    offset, last = 0, 0.0
    first, final = (0.0, 0.0), (total, total)
    for word in words:
        following = offset + len(word["word"])
        if offset <= start < following:
            first = (last, float(word["start"]))
        if offset < end <= following:
            final = (float(word["end"]), total)
        elif offset == end:
            final = (final[0], float(word["start"]))
        offset, last = following, float(word["end"])
    return first, final


def load(model_name: str, threads: int) -> None:
    global MODEL, TOKENIZER
    MODEL = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=threads)
    TOKENIZER = Tokenizer(MODEL.hf_tokenizer, True, task="transcribe", language="ja")


def locate(job: tuple[str, str, str]) -> tuple[str, list[float], str]:
    line_id, excerpt, text = job
    audio = decode_audio(str(voice_path(line_id)), sampling_rate=RATE)
    total = len(audio) / RATE
    gaps = quiet_gaps(audio)
    start = text.index(excerpt)
    end = start + len(excerpt)
    first, final = boundaries(word_times(MODEL, TOKENIZER, audio, text), total, start, end)
    note = ""
    begin, finish = 0.0, total
    if start > 0:
        gap = snap(gaps, *first)
        begin = max(gap[0], gap[1] - LEAD) if gap else first[1]
        note += "" if gap else " no-gap-before"
    if end < len(text):
        gap = snap([gap for gap in gaps if gap[0] > begin + 0.2], *final)
        finish = min(gap[1], gap[0] + TAIL) if gap else final[0]
        note += "" if gap else " no-gap-after"
    return f"{line_id}|{excerpt}", [round(begin, 3), round(finish, 3)], note


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", default="small")
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--redo", action="store_true")
    args = parser.parse_args()

    spec = Spec()
    cuts = {} if args.redo or not CUTS_PATH.exists() else json.loads(CUTS_PATH.read_text(encoding="utf-8"))
    wanted = {
        segment.key: (segment.line_id, segment.excerpt, spec.source_text(segment.line_id))
        for clip in spec.all_clips().values()
        for segment in clip.segments
        if spec.needs_cut(segment)
    }
    cuts = {key: value for key, value in cuts.items() if key in wanted}
    missing = [job for key, job in wanted.items() if key not in cuts]
    with ProcessPoolExecutor(args.workers, initializer=load, initargs=(args.model, 3)) as pool:
        for key, span, note in pool.map(locate, missing):
            cuts[key] = span
            print(f"{key} {span[0]:.2f}-{span[1]:.2f}{note}", flush=True)
    CUTS_PATH.write_text(
        json.dumps(dict(sorted(cuts.items())), ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n"
    )
    print(f"{len(cuts)} excerpts, {len(missing)} newly aligned")


if __name__ == "__main__":
    main()
