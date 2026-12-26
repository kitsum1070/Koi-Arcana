"""Read the clip, scene and solo line lists in scripts/dialogue."""

from __future__ import annotations

import re
from dataclasses import dataclass
from itertools import groupby
from pathlib import Path

from build_story_lines import VOICE_DIR, load_lines, tidy, to_hk

SPEC_DIR = Path(__file__).resolve().parent / "dialogue"
CHARACTERS = (
    "ema", "hiro", "anan", "noah", "leia", "miria", "margo",
    "nanoka", "alisa", "sherry", "hanna", "coco", "meruru",
)
POSTURES = {"default", "smile", "thinking", "greet", "guide", "blush", "angry", "surprised", "pensive"}
CATEGORIES = {
    "idle", "headpat", "poke_surprised", "poke_angry",
    "rain", "cold", "night", "morning", "clear", "festival",
}
TEXT_REPLACEMENTS = (("奈葉香", "奈乃香"), ("亞里沙", "愛麗莎"), ("早上好", "早安"), ("籤個名", "簽個名"), ("夸人", "誇人"), ("放風時間", "自由時間"))
SCRIPT_TOKEN = re.compile(r"^(\d{4}|Common)[A-Za-z]+\d+$")
LINE_TOKEN = re.compile(r"^[A-Z][A-Za-z]+\d{3}$")


@dataclass(frozen=True)
class Segment:
    line_id: str
    excerpt: str | None = None

    @property
    def key(self) -> str:
        return f"{self.line_id}|{self.excerpt}"


@dataclass(frozen=True)
class Clip:
    name: str
    speaker: str
    posture: str
    segments: tuple[Segment, ...]
    hk: str
    ja: str


def speaker_of(line_id: str) -> str:
    return re.sub(r"\d+$", "", line_id.split("_", 1)[1]).lower()


def join_runs(turns: list[Clip]) -> list[Clip]:
    """Turn consecutive lines by one speaker into a single clip."""
    joined = []
    for _, group in groupby(turns, key=lambda turn: turn.speaker):
        run = list(group)
        joined.append(
            run[0]
            if len(run) == 1
            else Clip(
                "-".join(turn.name for turn in run),
                run[0].speaker,
                run[-1].posture,
                tuple(segment for turn in run for segment in turn.segments),
                "".join(turn.hk for turn in run),
                "".join(turn.ja for turn in run),
            )
        )
    return joined


def voice_path(line_id: str) -> Path:
    folder = re.sub(r"\d+$", "", line_id.split("_", 1)[1])
    return VOICE_DIR / folder / f"{line_id}.ogg"


class Spec:
    def __init__(self) -> None:
        from opencc import OpenCC

        self._converter = OpenCC("s2hk")
        self._ja = load_lines("all_lines.csv")
        self._zh = load_lines("all_lines_zh-Hans.csv")
        self.named = self._read_clips()
        self.scenes = self._read_scenes()
        self.solo = self._read_solo()

    def source_text(self, line_id: str) -> str:
        return self._ja[line_id]

    def needs_cut(self, segment: Segment) -> bool:
        return segment.excerpt is not None and segment.excerpt != self._ja[segment.line_id]

    def _rows(self, name: str) -> list[str]:
        text = (SPEC_DIR / name).read_text(encoding="utf-8")
        return [row.strip() for row in text.splitlines() if row.strip() and not row.startswith("#")]

    def _hk(self, line_id: str) -> str:
        text = to_hk(self._converter, self._zh[line_id])
        for src, dest in TEXT_REPLACEMENTS:
            text = text.replace(src, dest)
        return text.replace("\n", "")

    def _check_line(self, line_id: str) -> None:
        if line_id not in self._ja or line_id not in self._zh or not voice_path(line_id).exists():
            raise SystemExit(f"no voiced line {line_id}")

    def _read_clips(self) -> dict[str, Clip]:
        clips: dict[str, Clip] = {}
        for row in self._rows("clips.txt"):
            name, _, body = (part.strip() for part in row.partition("="))
            segments, ja, hk = [], [], []
            posture = ""
            for index, part in enumerate(body.split("||")):
                head, excerpt, hk_text = (cell.strip() for cell in part.split("|"))
                words = head.split()
                if index == 0:
                    posture = words[1]
                self._check_line(words[0])
                if excerpt not in self._ja[words[0]]:
                    raise SystemExit(f"{name}: excerpt is not in {words[0]}")
                segments.append(Segment(words[0], excerpt))
                ja.append(tidy(excerpt))
                hk.append(hk_text)
            speakers = {speaker_of(segment.line_id) for segment in segments}
            if len(speakers) != 1 or posture not in POSTURES or name in clips:
                raise SystemExit(f"bad clip {name}")
            speaker = speakers.pop()
            if not name.startswith(f"{speaker}_"):
                raise SystemExit(f"{name} is spoken by {speaker}")
            clips[name] = Clip(name, speaker, posture, tuple(segments), "".join(hk), "".join(ja))
        return clips

    def _tokens(self, body: str) -> list[Clip]:
        out: list[Clip] = []
        script = ""
        for token in body.split():
            word, _, posture = token.partition(":")
            if SCRIPT_TOKEN.match(word):
                script = word
            elif LINE_TOKEN.match(word):
                line_id = f"{script}_{word}"
                self._check_line(line_id)
                if posture not in POSTURES:
                    raise SystemExit(f"bad posture in {token}")
                out.append(
                    Clip(line_id.lower(), speaker_of(line_id), posture, (Segment(line_id),),
                         self._hk(line_id), tidy(self._ja[line_id]))
                )
            elif word in self.named:
                out.append(self.named[word])
            else:
                raise SystemExit(f"unknown token {token}")
        return out

    def _read_scenes(self) -> dict[str, tuple[tuple[str, str], list[Clip]]]:
        scenes: dict[str, tuple[tuple[str, str], list[Clip]]] = {}
        for row in self._rows("scenes.txt"):
            scene_id, _, body = (part.strip() for part in row.partition(" : "))
            a, b = scene_id.split("_")[:2]
            turns = join_runs(self._tokens(body))
            if {turn.speaker for turn in turns} != {a, b} or len(turns) < 3 or scene_id in scenes:
                raise SystemExit(f"bad scene {scene_id}")
            scenes[scene_id] = ((a, b), turns)
        return scenes

    def _read_solo(self) -> dict[str, dict[str, list[Clip]]]:
        solo: dict[str, dict[str, list[Clip]]] = {char: {} for char in CHARACTERS}
        for row in self._rows("solo.txt"):
            key, _, body = (part.strip() for part in row.partition(" : "))
            char, category = key.split(".")
            clips = self._tokens(body)
            if category not in CATEGORIES or any(clip.speaker != char for clip in clips):
                raise SystemExit(f"bad solo row {key}")
            solo[char].setdefault(category, []).extend(clips)
        return solo

    def all_clips(self) -> dict[str, Clip]:
        found: dict[str, Clip] = dict(self.named)
        for _, turns in self.scenes.values():
            found.update((turn.name, turn) for turn in turns)
        for rows in self.solo.values():
            for clips in rows.values():
                found.update((clip.name, clip) for clip in clips)
        return found
