"""Export the lines listed in scripts/dialogue as voice clips and TypeScript data."""

from __future__ import annotations

import json
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from build_story_lines import ROOT
from dialogue_spec import CHARACTERS, SPEC_DIR, Clip, Spec, voice_path

VOICE_OUT = ROOT / "public" / "assets" / "audio" / "voice" / "dialogue"
SCENES_TS = ROOT / "src" / "packs" / "duoScenes.ts"
SOLO_TS = ROOT / "src" / "packs" / "soloLines.ts"
CUTS_PATH = SPEC_DIR / "cuts.json"
JOIN_PAUSE = 0.28
FADE = 0.03


def render(clip: Clip, spec: Spec, cuts: dict[str, list[float]], dest: Path) -> None:
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg is None:
        raise SystemExit("ffmpeg is required to export the dialogue")
    inputs: list[str] = []
    chains: list[str] = []
    for index, segment in enumerate(clip.segments):
        inputs += ["-i", str(voice_path(segment.line_id))]
        steps = ["pan=mono|c0=0.5*c0+0.5*c1", "aresample=48000"]
        if spec.needs_cut(segment):
            start, end = cuts[segment.key]
            steps += [
                f"atrim={start:.3f}:{end:.3f}",
                "asetpts=PTS-STARTPTS",
                f"afade=t=in:d={FADE}",
                f"afade=t=out:st={max(0.0, end - start - FADE):.3f}:d={FADE}",
            ]
        if index + 1 < len(clip.segments):
            steps.append(f"apad=pad_dur={JOIN_PAUSE}")
        chains.append(f"[{index}:a]{','.join(steps)}[s{index}]")
    labels = "".join(f"[s{index}]" for index in range(len(clip.segments)))
    chains.append(f"{labels}concat=n={len(clip.segments)}:v=0:a=1[out]")
    subprocess.run(
        [
            ffmpeg, "-v", "error", "-y", *inputs,
            "-filter_complex", ";".join(chains), "-map", "[out]",
            "-c:a", "libvorbis", "-q:a", "3", "-map_metadata", "-1", str(dest),
        ],
        check=True,
    )


def audio_url(clip: Clip) -> str:
    return f"/assets/audio/voice/dialogue/{clip.name}.ogg"


def dump(value: object) -> str:
    return json.dumps(value, ensure_ascii=False)


def scenes_source(spec: Spec) -> str:
    blocks = []
    for scene_id, (pair, turns) in spec.scenes.items():
        rows = ",\n".join(
            "      "
            + dump(
                {
                    "speaker": turn.speaker,
                    "posture": turn.posture,
                    "audio": audio_url(turn),
                    "text": {"hk": turn.hk, "ja": turn.ja},
                }
            )
            for turn in turns
        )
        blocks.append(
            f'  {{\n    "id": {dump(scene_id)},\n    "pair": {dump(list(pair))},\n    "turns": [\n{rows}\n    ]\n  }}'
        )
    body = ",\n".join(blocks)
    return (
        'import type { DuoConversation } from "./types";\n\n'
        f"export const DUO_SCENES: DuoConversation[] = [\n{body}\n];\n"
    )


def solo_source(spec: Spec) -> str:
    blocks = []
    for char in CHARACTERS:
        rows = ",\n".join(
            "    "
            + dump(
                {
                    "posture": clip.posture,
                    "category": category,
                    "audio": audio_url(clip),
                    "text": {"hk": clip.hk, "ja": clip.ja},
                }
            )
            for category, clips in spec.solo[char].items()
            for clip in clips
        )
        blocks.append(f"  {char}: [\n{rows}\n  ]")
    body = ",\n".join(blocks)
    return (
        'import type { CharacterId, VoiceLine } from "./types";\n\n'
        f"export const SOLO_LINES: Record<CharacterId, VoiceLine[]> = {{\n{body}\n}};\n"
    )


def export_dialogue() -> None:
    spec = Spec()
    cuts = json.loads(CUTS_PATH.read_text(encoding="utf-8"))
    clips = spec.all_clips()
    absent = [
        segment.key
        for clip in clips.values()
        for segment in clip.segments
        if spec.needs_cut(segment) and segment.key not in cuts
    ]
    if absent:
        raise SystemExit("run align_dialogue_cuts.py first, no times for: " + ", ".join(absent))

    VOICE_OUT.mkdir(parents=True, exist_ok=True)
    for stale in VOICE_OUT.glob("*.ogg"):
        if stale.stem not in clips:
            stale.unlink()
    with ThreadPoolExecutor(8) as pool:
        list(pool.map(lambda clip: render(clip, spec, cuts, VOICE_OUT / f"{clip.name}.ogg"), clips.values()))

    SCENES_TS.write_text(scenes_source(spec), encoding="utf-8", newline="\n")
    SOLO_TS.write_text(solo_source(spec), encoding="utf-8", newline="\n")
    solo_total = sum(len(rows) for groups in spec.solo.values() for rows in groups.values())
    print(f"  dialogue exported: {len(spec.scenes)} scenes, {solo_total} solo lines, {len(clips)} clips")


if __name__ == "__main__":
    export_dialogue()
