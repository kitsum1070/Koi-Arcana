"""Prepare optimised Manosaba character rigs, tinted UI sprites, SFX, voices, and PWA icons."""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageOps

from build_dialogue import export_dialogue
from build_stature import export_stature
from build_story_lines import export_story_lines

REPO_ROOT = Path(__file__).resolve().parent.parent
MANO_ROOT = REPO_ROOT.parent / "manosaba"
OUT_ROOT = REPO_ROOT / "public" / "assets"
PROTO_ASSETS = REPO_ROOT / "docs" / "prototype_assets"

CHAR_DIR = MANO_ROOT / "official" / "character"
SHEET_DIR = CHAR_DIR / "character_sheets"
SPRITE_DIR = MANO_ROOT / "manosaba_ui" / "sprites"
BG_DIR = MANO_ROOT / "official" / "Background"
VOICE_DIR = MANO_ROOT / "manosaba_audio" / "voice"
SFX_DIR = MANO_ROOT / "manosaba_audio" / "sfx"
BGM_DIR = MANO_ROOT / "manosaba_audio" / "bgm"
FONT_DIR = MANO_ROOT / "manosaba_ui" / "fonts"

BGM_LUFS = -23.0

BGM_TRACKS: dict[str, str] = {
    "manor_box": "Bgm_001_001_Loop.flac",
    "sunny_parlour": "Bgm_002_001_Loop.flac",
    "afternoon_tea": "Bgm_004_001_Loop.flac",
    "quiet_piano": "Bgm_009_001_Loop.flac",
    "starlit_guitar": "Bgm_017_001_Loop.flac",
    "moonlit_harp": "Bgm_028_001_Loop.flac",
}

TARGET_HEIGHT = 1040

CHAR_SPECS: list[dict] = [
    {
        "id": "hiro",
        "json": "002_Hiro_Angle01.json",
        "profile": "Profile_Hiro.png",
        "chibi": "アイコン_ヒロ.png",
        "postures": [
            ("default", ["Arms1", "Default"], None),
            ("blink", ["Arms1", "Default"], {"Eyes01": "Eyes01_Normal_Closed01"}),
            ("smile", ["Arms2", "Smile"], None),
            ("thinking", ["ArmL1", "ArmR4", "Pensive"], None),
            ("greet", ["ArmL3", "ArmR1", "Default"], None),
            ("guide", ["ArmL1", "ArmR7", "Normal1"], None),
            ("blush", ["Arms3", "Flushed", "Sweat1-1"], None),
            ("angry", ["ArmL6", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR8", "Surprised"], None),
            ("pensive", ["Arms4", "Pensive2"], None),
        ],
    },
    {
        "id": "ema",
        "json": "Ema_Angle01.json",
        "profile": "Profile_Ema.png",
        "chibi": "アイコン_エマ.png",
        "postures": [
            ("default", ["ArmR1", "ArmL1", "Default"], None),
            ("blink", ["ArmR1", "ArmL1", "Default"], {"Eyes01": "Eyes01_Normal_Closed02"}),
            ("smile", ["ArmR3", "ArmL3", "Smile"], None),
            ("thinking", ["ArmR5", "ArmL1", "Pensive"], None),
            ("greet", ["ArmR1", "ArmL4", "Smile"], None),
            ("guide", ["ArmR7", "ArmL2", "Normal1"], None),
            ("blush", ["ArmR9", "ArmL9", "Flushed"], None),
            ("angry", ["ArmR6", "ArmL6", "Angry"], None),
            ("surprised", ["ArmR8", "ArmL8", "Surprised"], None),
            ("pensive", ["ArmR2-1", "ArmL5", "Pensive"], None),
        ],
    },
    {
        "id": "sherry",
        "json": "Sherry_Angle01.json",
        "profile": "Profile_Sherry.png",
        "chibi": "アイコン_シェリー.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed01"}),
            ("smile", ["ArmL3", "ArmR3", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL1", "ArmR5", "Smile"], None),
            ("guide", ["ArmL2", "ArmR7", "Normal1"], None),
            ("blush", ["ArmL9", "ArmR9", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR8", "Surprised"], None),
            ("pensive", ["ArmL4", "ArmR2", "Pensive"], None),
        ],
    },
    {
        "id": "meruru",
        "json": "003_Meruru_Angle01.json",
        "profile": "Profile_Meruru.png",
        "chibi": "アイコン_メルル.png",
        "postures": [
            ("default", ["ArmR1_1", "ArmL1", "Normal1"], None),
            ("blink", ["ArmR1_1", "ArmL1", "Normal1"], {"Eyes01": "Eyes01_Flushed_Closed01"}),
            ("smile", ["ArmR3_1", "ArmL3", "Smile"], None),
            ("thinking", ["ArmR5_1", "ArmL1", "Pensive"], None),
            ("greet", ["ArmR1_1", "ArmL4", "Smile"], None),
            ("guide", ["ArmR7_1", "ArmL2", "Normal1"], None),
            ("blush", ["ArmR9_1", "ArmL9", "Flushed"], None),
            ("angry", ["ArmR6_1", "ArmL6", "Angry"], None),
            ("surprised", ["ArmR8_1", "ArmL8", "Surprised"], None),
            ("pensive", ["ArmR2_1", "ArmL5", "Pensive2"], None),
        ],
    },
    {
        "id": "anan",
        "json": "AnAn_Angle01.json",
        "profile": "Profile_AnAn.png",
        "chibi": "アイコン_アンアン.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed"}),
            ("smile", ["ArmL3", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR1", "Smile"], None),
            ("guide", ["ArmL2", "ArmR3", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR5", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR4", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR6", "Surprised"], None),
            ("pensive", ["ArmL9", "ArmR7", "Pensive"], None),
        ],
    },
    {
        "id": "noah",
        "json": "Noah_Angle01.json",
        "profile": "Profile_Noah.png",
        "chibi": "アイコン_ノア.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Smile_Closed01"}),
            ("smile", ["ArmL2", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL3", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR2", "Smile"], None),
            ("guide", ["ArmL2", "ArmR3", "Normal1"], None),
            ("blush", ["ArmL5", "ArmR4", "Flushed"], None),
            ("angry", ["ArmL3", "ArmR5", "Angry"], None),
            ("surprised", ["ArmL4", "ArmR6", "Surprised"], None),
            ("pensive", ["ArmL5", "ArmR1", "Pensive"], None),
        ],
    },
    {
        "id": "leia",
        "json": "Leia_Angle01.json",
        "profile": "Profile_Leia.png",
        "chibi": "アイコン_レイア.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed01"}),
            ("smile", ["ArmL3", "ArmR3", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR2", "Smile"], None),
            ("guide", ["ArmL2", "ArmR5", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR7", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR8", "Surprised"], None),
            ("pensive", ["ArmL9", "ArmR4", "Pensive"], None),
        ],
    },
    {
        "id": "miria",
        "json": "Miria_Angle01.json",
        "profile": "Profile_Miria.png",
        "chibi": "アイコン_ミリア.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Pensive_Closed"}),
            ("smile", ["ArmL3", "ArmR3", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR2", "Smile"], None),
            ("guide", ["ArmL2", "ArmR5", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR7", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR8", "Surprised"], None),
            ("pensive", ["ArmL5", "ArmR4", "Pensive"], None),
        ],
    },
    {
        "id": "margo",
        "json": "Margo_Angle01.json",
        "profile": "Profile_Margo.png",
        "chibi": "アイコン_マーゴ.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed"}),
            ("smile", ["ArmL2", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL3", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR3", "Smile"], None),
            ("guide", ["ArmL2", "ArmR4", "Normal1"], None),
            ("blush", ["ArmL5", "ArmR5", "Flushed"], None),
            ("angry", ["ArmL3", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL4", "ArmR7", "Surprised"], None),
            ("pensive", ["ArmL5", "ArmR1", "Pensive"], None),
        ],
    },
    {
        "id": "nanoka",
        "json": "012_Nanoka_Angle01.json",
        "profile": "Profile_Nanoka.png",
        "chibi": "アイコン_ナノカ.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes01": "Eyes01_Normal_Closed01"}),
            ("smile", ["ArmL3", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR1", "Smile"], None),
            ("guide", ["ArmL2", "ArmR3", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR5", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR4", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR6", "Surprised"], None),
            ("pensive", ["ArmL9", "ArmR2", "Pensive"], None),
        ],
    },
    {
        "id": "alisa",
        "json": "Alisa_Angle01.json",
        "profile": "Profile_Alisa.png",
        "chibi": "アイコン_アリサ.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed"}),
            ("smile", ["ArmL3", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR3", "Smile"], None),
            ("guide", ["ArmL2", "ArmR4", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR6", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR5", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR7", "Surprised"], None),
            ("pensive", ["ArmL9", "ArmR8", "Pensive"], None),
        ],
    },
    {
        "id": "hanna",
        "json": "Hanna_Angle01.json",
        "profile": "Profile_Hanna.png",
        "chibi": "アイコン_ハンナ.png",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes01": "Eyes01_Smile_Closed"}),
            ("smile", ["ArmL2", "ArmR2", "Smile"], None),
            ("thinking", ["ArmL1", "ArmR3", "Pensive"], None),
            ("greet", ["ArmL2", "ArmR1", "Smile"], None),
            ("guide", ["ArmL1", "ArmR2", "Normal1"], None),
            ("blush", ["ArmL2", "ArmR3", "Flushed"], None),
            ("angry", ["ArmL1", "ArmR4", "Angry"], None),
            ("surprised", ["ArmL2", "ArmR4", "Surprised"], None),
            ("pensive", ["ArmL1", "ArmR2", "Pensive"], None),
        ],
    },
    {
        "id": "coco",
        "json": "Coco_Angle01.json",
        "profile": "Profile_Coco.png",
        "chibi": "アイコン_ココ.jpg",
        "postures": [
            ("default", ["ArmL1", "ArmR1", "Default"], None),
            ("blink", ["ArmL1", "ArmR1", "Default"], {"Eyes": "Eyes_Normal_Closed"}),
            ("smile", ["ArmL3", "ArmR3", "Smile"], None),
            ("thinking", ["ArmL5", "ArmR1", "Pensive"], None),
            ("greet", ["ArmL4", "ArmR2", "Smile"], None),
            ("guide", ["ArmL2", "ArmR5", "Normal1"], None),
            ("blush", ["ArmL7", "ArmR7", "Flushed"], None),
            ("angry", ["ArmL6", "ArmR6", "Angry"], None),
            ("surprised", ["ArmL8", "ArmR8", "Surprised"], None),
            ("pensive", ["ArmL9", "ArmR4", "Pensive"], None),
        ],
    },
]

EXTRA_UI_SPRITES: dict[str, tuple[str, int]] = {
    "nameplate_base": ("NamePlateBase.png", 360),
    "name_underline": ("NameUnderline.png", 312),
    "printer_grass_1": ("NormalPrinter_Grass_1.png", 240),
    "printer_grass_2": ("NormalPrinter_Grass_2.png", 240),
    "toast_normal_base": ("Toast_Normal_Base.png", 440),
    "toast_normal_line": ("Toast_Normal_Line.png", 440),
    "pager_deco": ("Pager_Decolation.png", 54),
    "debate_book": ("Debate_Deco_Book_Normal.png", 280),
    "debate_flame": ("Debate_Deco_Flame_Normal.png", 140),
    "debate_libra": ("Debate_Deco_Libra_Normal.png", 140),
    "initial_frame": ("InitialFrame.png", 139),
}

FILIGREE_VARIANTS: dict[str, tuple[int, int, int]] = {
    "crimson": (196, 72, 92),
    "gold": (214, 174, 102),
    "silver": (166, 188, 214),
    "rose": (218, 128, 148),
}

EXTRA_SFX: dict[str, str] = {
    "touch_soft": "Sfx_System_Move_001.flac",
    "touch_sparkle": "Sfx_System_ObtainItem_001a.flac",
    "touch_poke": "Sfx_System_Tab_001a.flac",
    "touch_shock": "Sfx_Common_006 Be shocked.flac",
    "page_turn": "Sfx_Scenario_043 Turn page book.flac",
    "card_paper": "Sfx_Scenario_066 Touch paper.flac",
}

# key -> (start, length) in seconds
SFX_TRIMS: dict[str, tuple[float, float]] = {
    "page_turn": (1.26, 0.66),
}

EXTRA_VOICES: dict[str, str] = {
    "hiro_07.ogg": "Hiro/0204Adv12_Hiro011.ogg",
    "hiro_08.ogg": "Hiro/0202Bad01_Hiro003.ogg",
    "hiro_09.ogg": "Hiro/0201Adv09_Hiro028.ogg",
    "hiro_10.ogg": "Hiro/0202Trial04_Hiro013.ogg",
    "hiro_11.ogg": "Hiro/0201Adv20_Hiro004.ogg",
    "hiro_12.ogg": "Hiro/0201Adv11_Hiro001.ogg",
    "ema_07.ogg": "Ema/0101Adv04_Ema018.ogg",
    "ema_08.ogg": "Ema/0101Adv07_Ema010.ogg",
    "ema_09.ogg": "Ema/0101Adv12_Ema006.ogg",
    "ema_10.ogg": "Ema/0203Trial10_Ema001.ogg",
    "ema_11.ogg": "Ema/0104Adv02_Ema001.ogg",
    "ema_12.ogg": "Ema/0101Adv30_Ema005.ogg",
    "sherry_07.ogg": "Sherry/0101Adv30_Sherry002.ogg",
    "sherry_08.ogg": "Sherry/0101Bad04_Sherry014.ogg",
    "sherry_09.ogg": "Sherry/0101Trial05_Sherry003.ogg",
    "sherry_10.ogg": "Sherry/0203Trial10_Sherry003.ogg",
    "sherry_11.ogg": "Sherry/0102Bad02_Sherry008.ogg",
    "sherry_12.ogg": "Sherry/0204Trial10_Sherry006.ogg",
    "meruru_07.ogg": "Meruru/0205Adv06_Meruru003.ogg",
    "meruru_08.ogg": "Meruru/0104Trial08_Meruru003.ogg",
    "meruru_09.ogg": "Meruru/0102Adv01_Meruru002.ogg",
    "meruru_10.ogg": "Meruru/0104Trial05_Meruru001.ogg",
    "meruru_11.ogg": "Meruru/0103Adv12_Meruru001.ogg",
    "meruru_12.ogg": "Meruru/0102Adv14_Meruru002.ogg",
    "hiro_s1.ogg": "Hiro/0201Adv04_Hiro010.ogg",
    "hiro_s2.ogg": "Hiro/0201Adv07_Hiro011.ogg",
    "hiro_s3.ogg": "Hiro/0201Adv24_Hiro019.ogg",
    "hiro_s4.ogg": "Hiro/0201Adv08_Hiro015.ogg",
    "ema_s1.ogg": "Ema/0101Adv04_Ema010.ogg",
    "ema_s2.ogg": "Ema/0101Adv13_Ema014.ogg",
    "ema_s3.ogg": "Ema/0101Adv15_Ema002.ogg",
    "ema_s4.ogg": "Ema/0102Adv04_Ema008.ogg",
    "sherry_s1.ogg": "Sherry/0101Adv10_Sherry014.ogg",
    "sherry_s2.ogg": "Sherry/0101Adv17_Sherry008.ogg",
    "sherry_s3.ogg": "Sherry/0101Adv18_Sherry024.ogg",
    "sherry_s4.ogg": "Sherry/0103Adv27_Sherry006.ogg",
    "meruru_s1.ogg": "Meruru/0101Adv19_Meruru007.ogg",
    "meruru_s2.ogg": "Meruru/0104Adv03_Meruru019.ogg",
    "meruru_s3.ogg": "Meruru/0101Adv20_Meruru002.ogg",
    "meruru_s4.ogg": "Meruru/0104Adv01_Meruru010.ogg",
    "anan_01.ogg": "AnAn/0202Adv20_AnAn016.ogg",
    "anan_02.ogg": "AnAn/0202Adv20_AnAn014.ogg",
    "anan_03.ogg": "AnAn/0203Adv06_AnAn019.ogg",
    "anan_04.ogg": "AnAn/0202Adv20_AnAn015.ogg",
    "anan_05.ogg": "AnAn/0203Adv06_AnAn015.ogg",
    "anan_06.ogg": "AnAn/0205Adv04_AnAn001.ogg",
    "anan_07.ogg": "AnAn/0203Adv14_AnAn002.ogg",
    "anan_08.ogg": "AnAn/0202Adv20_AnAn001.ogg",
    "anan_09.ogg": "AnAn/0203Adv10_AnAn002.ogg",
    "anan_10.ogg": "AnAn/0102Adv27_AnAn003.ogg",
    "noah_01.ogg": "Noah/0101Adv07_Noah001.ogg",
    "noah_02.ogg": "Noah/0101Adv19_Noah005.ogg",
    "noah_03.ogg": "Noah/0201Adv08_Noah007.ogg",
    "noah_04.ogg": "Noah/0201Adv08_Noah008.ogg",
    "noah_05.ogg": "Noah/0201Adv14_Noah003.ogg",
    "noah_06.ogg": "Noah/0101Adv07_Noah003.ogg",
    "noah_07.ogg": "Noah/0201Adv15_Noah006.ogg",
    "noah_08.ogg": "Noah/0202Adv14_Noah004.ogg",
    "noah_09.ogg": "Noah/0201Adv08_Noah011.ogg",
    "noah_10.ogg": "Noah/0201Adv08_Noah014.ogg",
    "leia_01.ogg": "Leia/0201Adv04_Leia002.ogg",
    "leia_02.ogg": "Leia/0201Adv07_Leia001.ogg",
    "leia_03.ogg": "Leia/0101Adv04_Leia016.ogg",
    "leia_04.ogg": "Leia/0202Adv01_Leia009.ogg",
    "leia_05.ogg": "Leia/0101Adv21_Leia009.ogg",
    "leia_06.ogg": "Leia/0101Adv22_Leia003.ogg",
    "leia_07.ogg": "Leia/0101Adv05_Leia001.ogg",
    "leia_08.ogg": "Leia/0101Adv22_Leia002.ogg",
    "leia_09.ogg": "Leia/0101Adv33_Leia009.ogg",
    "leia_10.ogg": "Leia/0201Adv20_Leia008.ogg",
    "miria_01.ogg": "Miria/0102Adv11_Miria011.ogg",
    "miria_02.ogg": "Miria/0202Adv05_Miria006.ogg",
    "miria_03.ogg": "Miria/0202Adv05_Miria009.ogg",
    "miria_04.ogg": "Miria/0202Adv14_Miria015.ogg",
    "miria_05.ogg": "Miria/0201Adv17_Miria002.ogg",
    "miria_06.ogg": "Miria/0102Adv15_Miria002.ogg",
    "miria_07.ogg": "Miria/0102Adv02_Miria007.ogg",
    "miria_08.ogg": "Miria/0101Adv12_Miria002.ogg",
    "miria_09.ogg": "Miria/0102Adv16_Miria007.ogg",
    "miria_10.ogg": "Miria/0102Adv06_Miria003.ogg",
    "margo_01.ogg": "Margo/0101Adv13_Margo002.ogg",
    "margo_02.ogg": "Margo/0101Adv13_Margo003.ogg",
    "margo_03.ogg": "Margo/0102Adv04_Margo005.ogg",
    "margo_04.ogg": "Margo/0102Adv02_Margo014.ogg",
    "margo_05.ogg": "Margo/0102Adv18_Margo006.ogg",
    "margo_06.ogg": "Margo/0102Adv04_Margo003.ogg",
    "margo_07.ogg": "Margo/0101Adv13_Margo007.ogg",
    "margo_08.ogg": "Margo/0101Adv13_Margo001.ogg",
    "margo_09.ogg": "Margo/0102Adv18_Margo008.ogg",
    "margo_10.ogg": "Margo/0102Adv16_Margo001.ogg",
    "nanoka_01.ogg": "Nanoka/0101Adv04_Nanoka001.ogg",
    "nanoka_02.ogg": "Nanoka/0101Adv20_Nanoka001.ogg",
    "nanoka_03.ogg": "Nanoka/0202Adv09_Nanoka014.ogg",
    "nanoka_04.ogg": "Nanoka/0202Adv09_Nanoka011.ogg",
    "nanoka_05.ogg": "Nanoka/0201Adv07_Nanoka001.ogg",
    "nanoka_06.ogg": "Nanoka/0104Adv06_Nanoka001.ogg",
    "nanoka_07.ogg": "Nanoka/0101Adv28_Nanoka001.ogg",
    "nanoka_08.ogg": "Nanoka/0202Adv19_Nanoka016.ogg",
    "nanoka_09.ogg": "Nanoka/0101Adv20_Nanoka010.ogg",
    "nanoka_10.ogg": "Nanoka/0104Adv06_Nanoka007.ogg",
    "alisa_01.ogg": "Alisa/0202Adv07_Alisa001.ogg",
    "alisa_02.ogg": "Alisa/0104Adv03_Alisa021.ogg",
    "alisa_03.ogg": "Alisa/0101Adv27_Alisa013.ogg",
    "alisa_04.ogg": "Alisa/0104Adv02_Alisa001.ogg",
    "alisa_05.ogg": "Alisa/0102Adv13_Alisa010.ogg",
    "alisa_06.ogg": "Alisa/0101Adv27_Alisa012.ogg",
    "alisa_07.ogg": "Alisa/0102Adv05_Alisa007.ogg",
    "alisa_08.ogg": "Alisa/0102Adv05_Alisa008.ogg",
    "alisa_09.ogg": "Alisa/0101Adv27_Alisa011.ogg",
    "alisa_10.ogg": "Alisa/0101Adv05_Alisa003.ogg",
    "hanna_01.ogg": "Hanna/0102Adv14_Hanna001.ogg",
    "hanna_02.ogg": "Hanna/0103Adv12_Hanna012.ogg",
    "hanna_03.ogg": "Hanna/0101Adv31_Hanna005.ogg",
    "hanna_04.ogg": "Hanna/0101Adv17_Hanna006.ogg",
    "hanna_05.ogg": "Hanna/0103Adv13_Hanna002.ogg",
    "hanna_06.ogg": "Hanna/0103Adv12_Hanna004.ogg",
    "hanna_07.ogg": "Hanna/0103Adv13_Hanna007.ogg",
    "hanna_08.ogg": "Hanna/0101Adv24_Hanna001.ogg",
    "hanna_09.ogg": "Hanna/0202Adv14_Hanna002.ogg",
    "hanna_10.ogg": "Hanna/0201Adv05_Hanna001.ogg",
    "coco_01.ogg": "Coco/0101Adv12_Coco002.ogg",
    "coco_02.ogg": "Coco/0101Adv22_Coco007.ogg",
    "coco_03.ogg": "Coco/0101Adv32_Coco005.ogg",
    "coco_04.ogg": "Coco/0101Adv22_Coco009.ogg",
    "coco_05.ogg": "Coco/0105Adv07_Coco030.ogg",
    "coco_06.ogg": "Coco/0102Adv14_Coco014.ogg",
    "coco_07.ogg": "Coco/0201Adv05_Coco003.ogg",
    "coco_08.ogg": "Coco/0202Adv14_Coco003.ogg",
    "coco_09.ogg": "Coco/0101Adv32_Coco004.ogg",
    "coco_10.ogg": "Coco/0202Adv14_Coco008.ogg",
}


def resolve_appearance(
    data: dict, names: list[str], extra_overrides: dict[str, str] | None = None
) -> dict[str, bool]:
    pose = data["poses"][0]
    layers = pose["layers"]
    vis = {l["path"]: bool(l.get("visible", False)) for l in layers}
    by_group: dict[str, list[dict]] = {}
    for l in layers:
        by_group.setdefault(l.get("group", ""), []).append(l)
    apps = data.get("appearances", {})

    def apply_name(name: str, depth: int = 0) -> None:
        if depth > 14 or name not in apps:
            return
        for st in apps[name].get("steps", []):
            if "apply" in st:
                apply_name(st["apply"], depth + 1)
                continue
            grp = st.get("group", "")
            op = st.get("op", "")
            lyr = st.get("layer", "")
            cand = f"{grp}{op}{lyr}"
            if cand in apps and cand != name:
                apply_name(cand, depth + 1)
                continue
            if op == ">":
                direct = by_group.get(grp, [])
                if direct:
                    for l in direct:
                        vis[l["path"]] = l["name"] == lyr or l["path"].endswith("/" + lyr)
                else:
                    prefix = grp + "/"
                    target_prefix = grp + "/" + lyr
                    for l in layers:
                        if l["path"].startswith(prefix):
                            vis[l["path"]] = (
                                bool(l.get("visible", True))
                                if (l["path"] == target_prefix or l["path"].startswith(target_prefix + "/"))
                                else False
                            )
            elif op == "+":
                for l in by_group.get(grp, []):
                    if l["name"] == lyr or l["path"].endswith("/" + lyr):
                        vis[l["path"]] = True
                if not by_group.get(grp):
                    for l in layers:
                        if l["path"] == f"{grp}/{lyr}" or l["path"].startswith(f"{grp}/{lyr}/"):
                            vis[l["path"]] = True
            elif op == "-":
                if lyr == "" or lyr.lower() == "off":
                    for l in layers:
                        if l.get("group") == grp or l["path"].startswith(grp + "/"):
                            vis[l["path"]] = False
                else:
                    for l in layers:
                        if (
                            l["path"] == f"{grp}/{lyr}"
                            or l["path"].startswith(f"{grp}/{lyr}/")
                            or (l.get("group") == grp and l["name"] == lyr)
                        ):
                            vis[l["path"]] = False

    for n in names:
        apply_name(n.strip())
    if extra_overrides:
        for grp_substr, layer_name in extra_overrides.items():
            for l in layers:
                if grp_substr in l.get("group", ""):
                    vis[l["path"]] = l["name"] == layer_name
    return vis


def composite_raw(data: dict, atlas: Image.Image, sprites: dict[str, dict], vis: dict[str, bool]) -> Image.Image:
    pose = data["poses"][0]
    cw, ch = int(pose["canvas"]["width"]), int(pose["canvas"]["height"])
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    for l in sorted(pose["layers"], key=lambda x: x.get("order", 0)):
        if not vis.get(l["path"], False):
            continue
        if l.get("blend") in ("Softlight", "Overlay"):
            continue
        if l.get("stencil", {}).get("role") == "clipped":
            continue
        sp = sprites.get(l["sprite"])
        if not sp:
            continue
        crop = atlas.crop((sp["x"], sp["y"], sp["x"] + sp["w"], sp["y"] + sp["h"]))
        lc = l["canvas"]
        if crop.size != (int(lc["w"]), int(lc["h"])):
            crop = crop.resize((int(lc["w"]), int(lc["h"])), Image.LANCZOS)
        col = l.get("color", [1, 1, 1, 1])
        if col[3] < 0.999:
            r, g, b, a = crop.split()
            a = a.point(lambda v: int(v * col[3]))
            crop = Image.merge("RGBA", (r, g, b, a))
        tmp = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        tmp.paste(crop, (int(lc["x"]), int(lc["y"])))
        canvas = Image.alpha_composite(canvas, tmp)
    return canvas


def build_pwa_icons(chibi_path: Path, icon_dir: Path) -> None:
    icon_dir.mkdir(parents=True, exist_ok=True)
    chibi = Image.open(chibi_path).convert("RGBA")
    for size in (192, 512):
        bg = Image.new("RGBA", (size, size), (13, 9, 11, 255))
        draw = ImageDraw.Draw(bg)
        pad = int(size * 0.08)
        draw.ellipse((pad, pad, size - pad, size - pad), outline=(155, 50, 71, 255), width=max(3, size // 48))
        inner = int(size * 0.74)
        scaled = chibi.resize((inner, inner), Image.LANCZOS)
        mask = Image.new("L", (inner, inner), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, inner, inner), fill=255)
        offset = (size - inner) // 2
        bg.paste(scaled, (offset, offset), mask)
        bg.save(icon_dir / f"icon-{size}.png", "PNG")


def tint_filigree(img: Image.Image, target_rgb: tuple[int, int, int]) -> Image.Image:
    """Recolour engraved acanthus line art into luminous metallic or crimson ink."""
    arr = np.asarray(img.convert("RGBA"), dtype=np.float32)
    rgb = arr[:, :, :3]
    alpha = arr[:, :, 3]
    lum = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    # Dark stroke interiors stay rich shadow; bright engraved bevel edges pick up metallic hue.
    factor = 0.28 + 0.92 * np.clip(lum * 1.45, 0.0, 1.0)
    out = np.zeros_like(arr)
    for c in range(3):
        out[:, :, c] = np.clip(target_rgb[c] * factor, 0, 255)
    out[:, :, 3] = np.clip(alpha * 0.9, 0, 255)
    return Image.fromarray(out.astype(np.uint8), mode="RGBA")


def build_dark_balloon(src_path: Path, out_path: Path) -> None:
    """Create a dark obsidian-parchment speech balloon variant with crisp antique rim."""
    img = Image.open(src_path).convert("RGBA")
    img.thumbnail((680, 240), Image.LANCZOS)
    arr = np.asarray(img, dtype=np.float32)
    rgb = arr[:, :, :3]
    alpha = arr[:, :, 3]
    lum = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0
    # Invert bright paper interior to deep smoked ink while keeping dark ink contour lines bright-parchment.
    out = np.zeros_like(arr)
    is_line = lum < 0.34
    out[:, :, 0] = np.where(is_line, 214, 18 + lum * 20)
    out[:, :, 1] = np.where(is_line, 186, 12 + lum * 13)
    out[:, :, 2] = np.where(is_line, 174, 15 + lum * 16)
    out[:, :, 3] = np.where(alpha > 20, np.clip(alpha * 0.94, 0, 255), 0)
    Image.fromarray(out.astype(np.uint8), mode="RGBA").save(out_path, "WEBP", quality=86, method=4)


def export_extra_ui() -> None:
    ui_out = OUT_ROOT / "ui"
    ui_out.mkdir(parents=True, exist_ok=True)
    for key, (filename, max_w) in EXTRA_UI_SPRITES.items():
        src = SPRITE_DIR / filename
        if not src.exists():
            print(f"  WARN missing sprite: {src}")
            continue
        im = Image.open(src).convert("RGBA")
        if im.width > max_w:
            nh = max(1, int(round(im.height * (max_w / im.width))))
            im = im.resize((max_w, nh), Image.LANCZOS)
        im.save(ui_out / f"{key}.webp", "WEBP", quality=85, method=4)

        if key in ("printer_grass_1", "printer_grass_2"):
            for variant, rgb in FILIGREE_VARIANTS.items():
                tinted = tint_filigree(im, rgb)
                tinted.save(ui_out / f"{key}_{variant}.webp", "WEBP", quality=85, method=4)

    balloon_src = SPRITE_DIR / "Balloon_Default.png"
    if balloon_src.exists():
        build_dark_balloon(balloon_src, ui_out / "balloon_dark.webp")

    initial_src = SPRITE_DIR / "InitialFrame.png"
    if initial_src.exists():
        im = Image.open(initial_src).convert("RGBA")
        im.save(ui_out / "initial_frame.webp", "WEBP", quality=90, method=4)
    else:
        print(f"  WARN missing sprite: {initial_src}")

    flourish_src = SPRITE_DIR / "NormalPrinter_Grass_1.png"
    if flourish_src.exists():
        im = Image.open(flourish_src).convert("RGBA")
        if im.width > 260:
            nh = max(1, int(round(im.height * (260 / im.width))))
            im = im.resize((260, nh), Image.LANCZOS)
        im.save(ui_out / "menu_corner_flourish.webp", "WEBP", quality=88, method=4)
    else:
        print(f"  WARN missing sprite: {flourish_src}")


EXTRA_ROOMS: dict[str, str] = {
    "velvet_parlour": "Background_005_001.png",
    "chandelier_lounge": "Background_011_001.png",
    "portrait_stairs": "Background_010_001.png",
    "atelier_studio": "Background_029_001.png",
    "fountain_courtyard": "Background_028_001.png",
    "manor_front": "Background_019_001.png",
    "emerald_pond": "Background_017_001.png",
    "rainbow_meadow": "Background_016_001.png",
    "dining_hall": "Background_006_001.png",
    "guest_cabins": "Background_022_001.png",
    "witch_court": "Background_013_001.png",
    "stained_cloister_night": "Background_009_002.png",
    "atelier_studio_night": "Background_029_002.png",
    "fountain_courtyard_night": "Background_028_002.png",
    "manor_front_night": "Background_019_002.png",
    "emerald_pond_night": "Background_017_002.png",
    "guest_cabins_night": "Background_022_002.png",
}

DUO_VOICES: dict[str, str] = {
    "d_sherry_01.ogg": "Sherry/0101Adv13_Sherry006.ogg",
    "d_margo_01.ogg": "Margo/0101Adv13_Margo004.ogg",
    "d_margo_02.ogg": "Margo/0101Adv13_Margo005.ogg",
    "d_hiro_01.ogg": "Hiro/0203Adv06_Hiro006.ogg",
    "d_anan_01.ogg": "AnAn/0203Adv06_AnAn010.ogg",
    "d_hiro_02.ogg": "Hiro/0203Adv06_Hiro020.ogg",
    "d_anan_02.ogg": "AnAn/0203Adv06_AnAn011.ogg",
    "d_leia_01.ogg": "Leia/0201Adv07_Leia002.ogg",
    "d_hiro_03.ogg": "Hiro/0201Adv07_Hiro018.ogg",
    "d_leia_02.ogg": "Leia/0201Adv07_Leia003.ogg",
    "d_hiro_04.ogg": "Hiro/0201Adv13_Hiro001.ogg",
    "d_hanna_01.ogg": "Hanna/0201Adv13_Hanna001.ogg",
    "d_hiro_05.ogg": "Hiro/0201Adv13_Hiro002.ogg",
    "d_hiro_06.ogg": "Hiro/0201Adv04_Hiro012.ogg",
    "d_sherry_02.ogg": "Sherry/0201Adv04_Sherry002.ogg",
    "d_hiro_07.ogg": "Hiro/0201Adv04_Hiro013.ogg",
    "d_coco_01.ogg": "Coco/0201Adv04_Coco004.ogg",
    "d_hiro_08.ogg": "Hiro/0201Adv04_Hiro010.ogg",
    "d_miria_01.ogg": "Miria/0201Adv04_Miria001.ogg",
    "d_hiro_09.ogg": "Hiro/0201Adv04_Hiro022.ogg",
    "d_miria_02.ogg": "Miria/0201Adv04_Miria002.ogg",
    "d_nanoka_01.ogg": "Nanoka/0101Adv04_Nanoka001.ogg",
    "d_hiro_10.ogg": "Hiro/0101Adv04_Hiro001.ogg",
    "d_hiro_11.ogg": "Hiro/0201Adv08_Hiro005.ogg",
    "d_noah_01.ogg": "Noah/0201Adv08_Noah004.ogg",
    "d_hiro_12.ogg": "Hiro/0201Adv04_Hiro020.ogg",
    "d_meruru_01.ogg": "Meruru/0201Adv04_Meruru001.ogg",
    "d_hiro_13.ogg": "Hiro/0201Adv04_Hiro021.ogg",
    "d_ema_01.ogg": "Ema/0101Adv13_Ema008.ogg",
    "d_margo_03.ogg": "Margo/0101Adv13_Margo002.ogg",
    "d_ema_02.ogg": "Ema/0101Adv13_Ema009.ogg",
    "d_margo_04.ogg": "Margo/0101Adv13_Margo003.ogg",
    "d_sherry_03.ogg": "Sherry/0101Adv04_Sherry004.ogg",
    "d_ema_03.ogg": "Ema/0101Adv04_Ema011.ogg",
    "d_ema_04.ogg": "Ema/0101Adv07_Ema009.ogg",
    "d_noah_02.ogg": "Noah/0101Adv07_Noah003.ogg",
    "d_ema_05.ogg": "Ema/0101Adv08_Ema015.ogg",
    "d_hanna_02.ogg": "Hanna/0101Adv08_Hanna019.ogg",
    "d_ema_06.ogg": "Ema/0101Adv32_Ema005.ogg",
    "d_coco_02.ogg": "Coco/0101Adv32_Coco008.ogg",
    "d_ema_07.ogg": "Ema/0101Adv04_Ema006.ogg",
    "d_meruru_02.ogg": "Meruru/0101Adv04_Meruru003.ogg",
    "d_leia_03.ogg": "Leia/0101Adv05_Leia020.ogg",
    "d_ema_08.ogg": "Ema/0101Adv05_Ema006.ogg",
    "d_noah_03.ogg": "Noah/0202Adv01_Noah001.ogg",
    "d_anan_03.ogg": "AnAn/0202Adv01_AnAn001.ogg",
    "d_noah_04.ogg": "Noah/0202Adv01_Noah002.ogg",
    "d_miria_03.ogg": "Miria/0102Adv06_Miria006.ogg",
    "d_anan_04.ogg": "AnAn/0102Adv06_AnAn001.ogg",
    "d_anan_05.ogg": "AnAn/0203Adv09_AnAn005.ogg",
    "d_alisa_01.ogg": "Alisa/0203Adv09_Alisa001.ogg",
    "d_noah_05.ogg": "Noah/0201Adv15_Noah006.ogg",
    "d_alisa_02.ogg": "Alisa/0201Adv15_Alisa011.ogg",
    "d_noah_06.ogg": "Noah/0201Adv15_Noah007.ogg",
    "d_alisa_03.ogg": "Alisa/0201Adv15_Alisa012.ogg",
    "d_meruru_03.ogg": "Meruru/0104Adv03_Meruru012.ogg",
    "d_alisa_04.ogg": "Alisa/0104Adv03_Alisa013.ogg",
    "d_alisa_05.ogg": "Alisa/0203Adv02_Alisa003.ogg",
    "d_hanna_03.ogg": "Hanna/0203Adv02_Hanna005.ogg",
    "d_alisa_06.ogg": "Alisa/0202Adv02_Alisa001.ogg",
    "d_coco_03.ogg": "Coco/0202Adv02_Coco005.ogg",
    "d_sherry_04.ogg": "Sherry/0101Adv04_Sherry008.ogg",
    "d_leia_04.ogg": "Leia/0101Adv04_Leia011.ogg",
    "d_sherry_05.ogg": "Sherry/0101Adv04_Sherry009.ogg",
    "d_hanna_04.ogg": "Hanna/0101Adv04_Hanna003.ogg",
    "d_leia_05.ogg": "Leia/0101Adv04_Leia003.ogg",
    "d_hanna_05.ogg": "Hanna/0101Adv04_Hanna004.ogg",
    "d_coco_04.ogg": "Coco/0101Adv22_Coco002.ogg",
    "d_leia_06.ogg": "Leia/0101Adv22_Leia001.ogg",
    "d_leia_07.ogg": "Leia/0101Adv04_Leia013.ogg",
    "d_noah_07.ogg": "Noah/0101Adv04_Noah001.ogg",
    "d_hanna_06.ogg": "Hanna/0101Adv32_Hanna002.ogg",
    "d_coco_05.ogg": "Coco/0101Adv32_Coco012.ogg",
    "d_hanna_07.ogg": "Hanna/0101Adv32_Hanna003.ogg",
    "d_meruru_04.ogg": "Meruru/0102Adv14_Meruru002.ogg",
    "d_coco_06.ogg": "Coco/0102Adv14_Coco002.ogg",
    "d_coco_07.ogg": "Coco/0101Adv22_Coco007.ogg",
    "d_miria_04.ogg": "Miria/0101Adv22_Miria004.ogg",
    "d_coco_08.ogg": "Coco/0101Adv12_Coco002.ogg",
    "d_sherry_06.ogg": "Sherry/0101Adv12_Sherry007.ogg",
    "d_hanna_08.ogg": "Hanna/0101Adv04_Hanna005.ogg",
    "d_sherry_07.ogg": "Sherry/0101Adv04_Sherry002.ogg",
    "d_noah_08.ogg": "Noah/0201Adv09_Noah015.ogg",
    "d_hanna_09.ogg": "Hanna/0201Adv09_Hanna004.ogg",
    "d_nanoka_02.ogg": "Nanoka/0101Adv20_Nanoka010.ogg",
    "d_margo_05.ogg": "Margo/0101Adv20_Margo005.ogg",
    "d_nanoka_03.ogg": "Nanoka/0101Adv20_Nanoka011.ogg",
    "d_noah_09.ogg": "Noah/0205Adv04_Noah001.ogg",
    "d_margo_06.ogg": "Margo/0205Adv04_Margo002.ogg",
    "d_meruru_05.ogg": "Meruru/0102Adv02_Meruru004.ogg",
    "d_miria_05.ogg": "Miria/0102Adv02_Miria006.ogg",
    "d_meruru_06.ogg": "Meruru/0102Adv02_Meruru005.ogg",
    "d_sherry_08.ogg": "Sherry/0101Adv08_Sherry007.ogg",
    "d_meruru_07.ogg": "Meruru/0101Adv08_Meruru002.ogg",
    "d_miria_06.ogg": "Miria/0201Adv17_Miria002.ogg",
    "d_noah_10.ogg": "Noah/0201Adv17_Noah011.ogg",
    "d_sherry_09.ogg": "Sherry/0101Adv28_Sherry001.ogg",
    "d_nanoka_04.ogg": "Nanoka/0101Adv28_Nanoka001.ogg",
}

def export_extra_rooms() -> None:
    bgs_out = OUT_ROOT / "bgs"
    bgs_out.mkdir(parents=True, exist_ok=True)
    for room_id, filename in EXTRA_ROOMS.items():
        src = BG_DIR / filename
        if not src.exists():
            print(f"  WARN missing bg: {src}")
            continue
        im = Image.open(src).convert("RGB")
        if im.width > 1440:
            nh = max(1, int(round(im.height * (1440 / im.width))))
            im = im.resize((1440, nh), Image.LANCZOS)
        im.save(bgs_out / f"{room_id}.webp", "WEBP", quality=82, method=4)
        print(f"  bg {room_id}: {im.size}")

def export_duo_voices() -> None:
    duo_out = OUT_ROOT / "audio" / "voice" / "duo"
    duo_out.mkdir(parents=True, exist_ok=True)
    copied = 0
    for dst_name, rel_src in DUO_VOICES.items():
        src = VOICE_DIR / rel_src
        if src.exists():
            shutil.copy2(src, duo_out / dst_name)
            copied += 1
        else:
            print(f"  WARN missing duo voice: {src}")
    print(f"  duo voices copied: {copied}/{len(DUO_VOICES)}")

def trim_sfx(src: Path, dest: Path, start: float, length: float) -> None:
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg is None:
        raise SystemExit("ffmpeg is required to trim sound effects")
    fade_out = min(0.12, length / 3)
    fades = f"afade=t=in:d=0.02,afade=t=out:st={length - fade_out:.3f}:d={fade_out:.3f}"
    subprocess.run(
        [
            ffmpeg, "-v", "error", "-y",
            "-ss", f"{start:.3f}", "-t", f"{length:.3f}", "-i", str(src),
            "-af", fades, "-map_metadata", "-1", str(dest),
        ],
        check=True,
    )


def export_extra_audio() -> None:
    sfx_out = OUT_ROOT / "audio" / "sfx"
    sfx_out.mkdir(parents=True, exist_ok=True)
    for key, filename in EXTRA_SFX.items():
        src = SFX_DIR / filename
        if not src.exists():
            print(f"  WARN missing sfx: {src}")
            continue
        dest = sfx_out / f"{key}.flac"
        if key in SFX_TRIMS:
            trim_sfx(src, dest, *SFX_TRIMS[key])
        else:
            shutil.copy2(src, dest)

    voice_out = OUT_ROOT / "audio" / "voice"
    voice_out.mkdir(parents=True, exist_ok=True)
    for dst_name, rel_src in EXTRA_VOICES.items():
        src = VOICE_DIR / rel_src
        if src.exists():
            shutil.copy2(src, voice_out / dst_name)
        else:
            print(f"  WARN missing voice: {src}")


def build_characters(contact_sheet_path: Path | None) -> dict[str, tuple[int, int]]:
    chars_out = OUT_ROOT / "chars"
    chars_out.mkdir(parents=True, exist_ok=True)
    dims: dict[str, tuple[int, int]] = {}
    contact_rows: list[tuple[str, list[tuple[str, Image.Image]]]] = []

    for spec in CHAR_SPECS:
        cid = spec["id"]
        data = json.loads((SHEET_DIR / spec["json"]).read_text(encoding="utf-8"))
        atlas = Image.open(CHAR_DIR / data["texture"]["file"]).convert("RGBA")
        sprites = {s["name"]: s for s in data["sprites"]} if isinstance(data["sprites"], list) else data["sprites"]

        raw_frames: list[tuple[str, Image.Image]] = []
        union_box: tuple[int, int, int, int] | None = None
        for pname, parts, overrides in spec["postures"]:
            vis = resolve_appearance(data, parts, overrides)
            im = composite_raw(data, atlas, sprites, vis)
            bbox = im.getbbox()
            if bbox:
                if union_box is None:
                    union_box = bbox
                else:
                    union_box = (
                        min(union_box[0], bbox[0]),
                        min(union_box[1], bbox[1]),
                        max(union_box[2], bbox[2]),
                        max(union_box[3], bbox[3]),
                    )
            raw_frames.append((pname, im))

        assert union_box is not None, f"Empty character composite for {cid}"
        ux0, uy0, ux1, uy1 = union_box
        uw, uh = ux1 - ux0, uy1 - uy0
        target_w = max(1, int(round(uw * (TARGET_HEIGHT / uh))))
        dims[cid] = (target_w, TARGET_HEIGHT)
        print(f"  {cid}: union=({uw}x{uh}) -> ({target_w}x{TARGET_HEIGHT})")

        avatar_dst = chars_out / f"{cid}_avatar.webp"
        if not avatar_dst.exists():
            prof_src = CHAR_DIR / spec["profile"]
            if prof_src.exists():
                prof_im = Image.open(prof_src).convert("RGBA")
                prof_im = ImageOps.fit(prof_im, (240, 240), method=Image.LANCZOS, centering=(0.5, 0.2))
                prof_im.save(avatar_dst, "WEBP", quality=85, method=4)
            else:
                print(f"  WARN missing profile: {prof_src}")

        chibi_dst = chars_out / f"{cid}_chibi.webp"
        if not chibi_dst.exists():
            chibi_src = CHAR_DIR / spec["chibi"]
            if chibi_src.exists():
                chibi_im = Image.open(chibi_src).convert("RGBA")
                chibi_im = ImageOps.fit(chibi_im, (180, 180), method=Image.LANCZOS, centering=(0.5, 0.5))
                chibi_im.save(chibi_dst, "WEBP", quality=85, method=4)
            else:
                print(f"  WARN missing chibi: {chibi_src}")

        row_tiles: list[tuple[str, Image.Image]] = []
        for pname, im in raw_frames:
            cropped = im.crop(union_box).resize((target_w, TARGET_HEIGHT), Image.LANCZOS)
            cropped.save(chars_out / f"{cid}_{pname}.webp", "WEBP", quality=84, method=4)
            if contact_sheet_path is not None:
                thumb = cropped.copy()
                thumb.thumbnail((150, 310), Image.LANCZOS)
                row_tiles.append((pname, thumb))
        contact_rows.append((cid, row_tiles))

    if contact_sheet_path is not None:
        tw, th = 160, 336
        sheet = Image.new("RGBA", (tw * 10, th * len(contact_rows)), (20, 15, 18, 255))
        draw = ImageDraw.Draw(sheet)
        for ri, (cid, tiles) in enumerate(contact_rows):
            for ci, (pname, im) in enumerate(tiles):
                x = ci * tw + (tw - im.width) // 2
                y = ri * th + (th - 24 - im.height)
                sheet.alpha_composite(im, (x, y))
                draw.text((ci * tw + 8, ri * th + th - 20), f"{cid}:{pname}", fill=(244, 232, 222, 255))
        contact_sheet_path.parent.mkdir(parents=True, exist_ok=True)
        sheet.save(contact_sheet_path, "PNG")
        print(f"Saved contact sheet: {contact_sheet_path}")

    return dims


def bgm_gain_db(src: Path) -> float:
    """Gain that brings a track to BGM_LUFS without clipping its peaks."""
    log = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(src), "-af", "ebur128=peak=sample", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    ).stderr
    summary = log[log.rfind("Summary:"):]
    loudness = float(re.search(r"I:\s+(-?[\d.]+)", summary)[1])
    peak = float(re.search(r"Peak:\s+(-?[\d.]+)", summary)[1])
    return min(BGM_LUFS - loudness, -1.0 - peak)


def export_bgm(force: bool = False) -> None:
    bgm_out = OUT_ROOT / "audio" / "bgm"
    bgm_out.mkdir(parents=True, exist_ok=True)
    for track_id, src_name in BGM_TRACKS.items():
        src = BGM_DIR / src_name
        dst = bgm_out / f"{track_id}.ogg"
        if dst.exists() and not force:
            print(f"  skip existing bgm: {dst.name}")
            continue
        if not src.exists():
            print(f"  WARN missing bgm: {src}")
            continue
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(src), "-vn", "-af", f"volume={bgm_gain_db(src):.2f}dB",
             "-c:a", "libvorbis", "-q:a", "4", str(dst)],
            check=True,
        )
        size_mb = dst.stat().st_size / (1024 * 1024)
        print(f"  bgm {dst.name}: {size_mb:.2f} MB")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--contact-sheet", type=Path, default=None)
    parser.add_argument("--fast-extras", action="store_true")
    parser.add_argument("--fast-bgm", action="store_true")
    parser.add_argument("--fast-ui", action="store_true")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    if args.fast_ui:
        export_extra_ui()
        return

    if args.fast_bgm:
        export_bgm(force=args.force)
        return

    if args.fast_extras:
        export_extra_rooms()
        export_duo_voices()
        export_story_lines()
        export_dialogue()
        return

    # Copy base v1 optimised files first for rooms, fonts, avatars, chibis, base UI, and base 01..06 voices.
    if PROTO_ASSETS.exists():
        for sub in ("chars", "bgs", "ui", "audio", "fonts"):
            src = PROTO_ASSETS / sub
            dst = OUT_ROOT / sub
            if dst.exists():
                shutil.rmtree(dst)
            shutil.copytree(src, dst)

    dims = build_characters(args.contact_sheet)
    export_stature()
    export_extra_ui()
    export_extra_audio()
    export_extra_rooms()
    export_duo_voices()
    export_story_lines()
    export_dialogue()
    export_bgm(force=args.force)
    build_pwa_icons(OUT_ROOT / "chars" / "hiro_chibi.webp", OUT_ROOT / "icons")
    print("Prepared v2 asset pack:", json.dumps(dims))


if __name__ == "__main__":
    main()
