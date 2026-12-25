"""Export voiced story lines for each navigator into the app pack."""

from __future__ import annotations

import csv
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANO_ROOT = ROOT.parent / "manosaba"
LINES_DIR = MANO_ROOT / "manosaba_lines"
VOICE_DIR = MANO_ROOT / "manosaba_audio" / "voice"
VOICE_OUT = ROOT / "public" / "assets" / "audio" / "voice" / "story"
TS_OUT = ROOT / "src" / "packs" / "storyLines.ts"

# character -> [(script line id, posture)]
STORY_LINES: dict[str, list[tuple[str, str]]] = {
    "ema": [
        ("0103Adv05_Ema001", "smile"),
        ("0103Adv01_Ema028", "greet"),
        ("0102Adv15_Ema005", "blush"),
        ("0104Adv01_Ema008", "thinking"),
        ("0102Adv15_Ema010", "guide"),
    ],
    "hiro": [
        ("0201Adv13_Hiro007", "thinking"),
        ("0203Adv06_Hiro023", "guide"),
        ("0202Adv06_Hiro006", "thinking"),
        ("0201Adv03_Hiro004", "default"),
        ("0202Adv15_Hiro015", "pensive"),
        ("0201Adv16_Hiro026", "guide"),
    ],
    "anan": [
        ("0203Adv06_AnAn015", "pensive"),
        ("0205Adv04_AnAn001", "pensive"),
        ("0203Adv14_AnAn005", "smile"),
        ("0203Adv06_AnAn012", "thinking"),
        ("0203Adv06_AnAn001", "thinking"),
        ("0202Adv15_AnAn001", "surprised"),
    ],
    "noah": [
        ("0201Adv16_Noah001", "smile"),
        ("0201Adv15_Noah006", "surprised"),
        ("0101Adv09_Noah001", "smile"),
        ("0201Adv08_Noah013", "greet"),
        ("0201Adv14_Noah003", "guide"),
        ("0201Adv19_Noah001", "angry"),
    ],
    "leia": [
        ("0101Adv22_Leia003", "greet"),
        ("0202Adv01_Leia009", "smile"),
        ("0203Adv05_Leia007", "guide"),
        ("0202Adv17_Leia005", "smile"),
        ("0203Adv05_Leia005", "thinking"),
        ("0205Adv07_Leia004", "smile"),
    ],
    "miria": [
        ("0102Adv14_Miria004", "smile"),
        ("0202Adv05_Miria009", "guide"),
        ("0204Adv01_Miria002", "thinking"),
        ("0102Adv15_Miria003", "smile"),
        ("0204Adv05_Miria006", "greet"),
        ("0203Adv07_Miria006", "smile"),
    ],
    "margo": [
        ("0205Adv04_Margo002", "smile"),
        ("0102Adv26_Margo001", "default"),
        ("0201Adv04_Margo002", "thinking"),
        ("0102Adv04_Margo005", "guide"),
        ("0102Adv04_Margo001", "smile"),
        ("0105Adv03_Margo005", "guide"),
    ],
    "nanoka": [
        ("0202Adv09_Nanoka014", "blush"),
        ("0202Adv19_Nanoka003", "default"),
        ("0204Adv01_Nanoka004", "thinking"),
        ("0204Adv16_Nanoka004", "pensive"),
        ("0202Adv09_Nanoka003", "blush"),
    ],
    "alisa": [
        ("0201Adv26_Alisa001", "thinking"),
        ("0104Adv03_Alisa021", "blush"),
        ("0203Adv05_Alisa007", "guide"),
        ("0201Adv15_Alisa011", "blush"),
        ("0202Adv07_Alisa001", "default"),
        ("0104Adv02_Alisa004", "pensive"),
    ],
    "sherry": [
        ("0101Adv26_Sherry006", "guide"),
        ("0101Adv15_Sherry008", "smile"),
        ("0103Adv12_Sherry014", "smile"),
        ("0103Adv27_Sherry032", "greet"),
        ("0101Adv12_Sherry002", "smile"),
        ("0103Adv07_Sherry010", "smile"),
    ],
    "hanna": [
        ("0103Adv12_Hanna015", "angry"),
        ("0202Adv06_Hanna007", "thinking"),
        ("0202Adv06_Hanna016", "smile"),
        ("0103Adv12_Hanna012", "angry"),
        ("0203Adv02_Hanna005", "default"),
        ("0103Adv12_Hanna002", "blush"),
    ],
    "coco": [
        ("0202Adv08_Coco018", "smile"),
        ("0204Adv16_Coco008", "smile"),
        ("0105Adv04_Coco012", "surprised"),
        ("0202Adv19_Coco002", "greet"),
        ("0101Adv32_Coco005", "default"),
        ("0205Adv04_Coco001", "guide"),
    ],
    "meruru": [
        ("0104Adv01_Meruru001", "pensive"),
        ("0104Adv01_Meruru005", "smile"),
        ("0103Adv12_Meruru001", "greet"),
        ("0102Adv14_Meruru002", "guide"),
        ("0201Adv14_Meruru010", "pensive"),
        ("0103Adv01_Meruru004", "thinking"),
    ],
}

HK_REPLACEMENTS: tuple[tuple[str, str], ...] = (
    ("什麼", "甚麼"),
    ("説", "說"),
    ("痛快地遊", "痛快地游"),
    ("“", "「"),
    ("”", "」"),
    ("‘", "『"),
    ("’", "』"),
)
LONG_DASH = re.compile("[\u2014\u2015]+")


def load_lines(name: str) -> dict[str, str]:
    with open(LINES_DIR / name, encoding="utf-8-sig", newline="") as fh:
        return {row["id"]: row["text"].strip() for row in csv.DictReader(fh)}


def tidy(text: str) -> str:
    return LONG_DASH.sub("……", text).replace("\u3000", " ")


def to_hk(converter, text: str) -> str:
    out = converter.convert(text)
    for src, dest in HK_REPLACEMENTS:
        out = out.replace(src, dest)
    return tidy(out)


def export_story_lines() -> None:
    try:
        from opencc import OpenCC
    except ImportError as exc:
        raise SystemExit("opencc is required to build the story lines") from exc

    converter = OpenCC("s2hk")
    ja = load_lines("all_lines.csv")
    zh = load_lines("all_lines_zh-Hans.csv")
    VOICE_OUT.mkdir(parents=True, exist_ok=True)

    packs: dict[str, list[dict]] = {}
    for char_id, picks in STORY_LINES.items():
        entries: list[dict] = []
        for index, (line_id, posture) in enumerate(picks, start=1):
            folder = re.sub(r"\d+$", "", line_id.split("_", 1)[1])
            src = VOICE_DIR / folder / f"{line_id}.ogg"
            if line_id not in ja or line_id not in zh or not src.exists():
                print(f"  WARN missing story line: {line_id}")
                continue
            name = f"{char_id}_{index:02d}.ogg"
            shutil.copy2(src, VOICE_OUT / name)
            entries.append(
                {
                    "posture": posture,
                    "category": "idle",
                    "audio": f"/assets/audio/voice/story/{name}",
                    "text": {"hk": to_hk(converter, zh[line_id]), "ja": tidy(ja[line_id])},
                }
            )
        packs[char_id] = entries

    body = ",\n".join(
        f"  {char_id}: [\n"
        + ",\n".join(f"    {json.dumps(entry, ensure_ascii=False)}" for entry in entries)
        + "\n  ]"
        for char_id, entries in packs.items()
    )
    TS_OUT.write_text(
        'import type { CharacterId, VoiceLine } from "./types";\n\n'
        f"export const STORY_LINES: Record<CharacterId, VoiceLine[]> = {{\n{body}\n}};\n",
        encoding="utf-8",
        newline="\n",
    )
    total = sum(len(entries) for entries in packs.values())
    print(f"  story lines exported: {total}")


if __name__ == "__main__":
    export_story_lines()
