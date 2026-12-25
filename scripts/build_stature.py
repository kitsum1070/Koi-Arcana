"""Export each navigator's relative standing height into the app pack."""

from __future__ import annotations

import json
import statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TS_OUT = ROOT / "src" / "packs" / "stature.ts"


def measure_stature() -> dict[str, float]:
    import prepare_manosaba_pack as pack

    shown: dict[str, float] = {}
    for spec in pack.CHAR_SPECS:
        data = json.loads((pack.SHEET_DIR / spec["json"]).read_text(encoding="utf-8"))
        atlas = pack.Image.open(pack.CHAR_DIR / data["texture"]["file"]).convert("RGBA")
        sprites = (
            {s["name"]: s for s in data["sprites"]}
            if isinstance(data["sprites"], list)
            else data["sprites"]
        )
        top: int | None = None
        bottom: int | None = None
        for _name, parts, overrides in spec["postures"]:
            vis = pack.resolve_appearance(data, parts, overrides)
            bbox = pack.composite_raw(data, atlas, sprites, vis).getbbox()
            if bbox:
                top = bbox[1] if top is None else min(top, bbox[1])
                bottom = bbox[3] if bottom is None else max(bottom, bbox[3])
        assert top is not None and bottom is not None, f"Empty character composite for {spec['id']}"
        # The sheet's pose scale is the size the game stages the art at.
        shown[spec["id"]] = (bottom - top) * float(data["poses"][0]["scale"][1])

    median = statistics.median(shown.values())
    return {cid: round(value / median, 3) for cid, value in shown.items()}


def export_stature() -> None:
    stature = measure_stature()
    rows = "\n".join(f"  {cid}: {ratio}," for cid, ratio in stature.items())
    TS_OUT.write_text(
        'import type { CharacterId } from "./types";\n\n'
        "export const CHARACTER_STATURE: Record<CharacterId, number> = {\n"
        f"{rows}\n"
        "};\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"  stature: {len(stature)} navigators -> {TS_OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    export_stature()
