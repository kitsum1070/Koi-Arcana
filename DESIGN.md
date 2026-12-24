# Koi-Arcana Design Specification (v2 / 0.2.0)

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Visual identity

`Koi-Arcana` is styled as a portrait Japanese mobile game companion grounded in the gothic storybook visual system of `manosaba` (`manosaba_ui/sprites`, `official/Background`, `official/character`) and the dark dossier aesthetic of `manosaba.com`.

Core rules governing every screen:

- No top header bar repeating the app name or tab name on the lobby. Any introduction to the app sits at the bottom of the Settings sheet as an unboxed colophon.
- No generic SaaS cards, uniform rounded rectangle borders, pill tag grids, or flat grey modals. Containers, dividers, tabs, toggles, dropdowns, sliders, and buttons use authentic `manosaba` textures and sprites, gilded Tarot/astrolabe framing, or crisp `0px` gothic hairlines.
- Standing characters keep their feet planted on the room floor with zero vertical floating. Posture transitions default to smooth dual-layer opacity crossfades (`postureSway: false`); optional subtle `0.65deg` weight sway can be enabled in Settings.

## Typography

| Role | Font stack | Source and purpose |
|---|---|---|
| Headings, buttons, metadata, `原罪` dossier, Arcana numerals | `"TsukushiMincho", "Noto Serif HK", "Yu Mincho", serif` | High-contrast literary Mincho matching in-game typography (`TsukushiMincho.otf`) with HK glyph fallback |
| Character dialogue, notes, task lines (`zh-HK`) | `"LXGW WenKai TC", "Klee One", "TsukushiMincho", "Noto Serif HK", serif` | Uniform handwritten brush-regular script with complete Hong Kong Traditional Chinese glyph coverage |
| Character dialogue, notes, task lines (`ja`) | `"Klee One", "TsukushiMincho", serif` | Crisp handwritten Japanese textbook script matching `manosaba.com/#character` |

## Colour tokens and coordinated harmony

Active palette stays within deep ink charcoal (`#0d090b`), weathered parchment (`#efe5de` with `#1a1315` ink), warm ash secondary text (`#d5c5bc` / `#b6a59c`), antique gold filigree (`#d6ae66`), and one coordinated accent. Four harmony modes coordinate `--accent`, `--crimson-sin`, `--gold-filigree`, `--plate-filter`, and re-tinted acanthus corner sprites (`printer_grass_{1,2}_{crimson,gold,silver,rose}.webp`):

| Harmony mode | Rule |
|---|---|
| `auto_room` | Matches active room (`sakura_library` crimson, `warm_cabin` gold, `moonlit_attic` silver, `stained_cloister` rose) |
| `auto_character` | Matches active navigator (`hiro` crimson, `ema` rose, `sherry` gold, `meruru` silver) |
| `auto_weather` | Matches effective weather (`rain`/`storm` slate-teal, `snow`/`cloudy` silver, `clear` gold, `night` crimson) |
| `festival_gold` | Vermilion and antique gold celebratory treatment |

## Dialogue box styles

All dialogue frames keep the text uncluttered (no mood tag, advance dots, duplicate audio control, or history icon inside the box). Tapping the dialogue text finishes the typewriter reveal or advances to the next line. Audio mute/unmute lives solely on the right-HUD speaker button, and the 15-line dialogue backlog sits inside the Season sheet (`對白紀錄` tab).

| Style ID | Visual treatment |
|---|---|
| `grimoire` (default, `典藏花紋`) | Gothic reliquary bookplate over `log_base.webp` with a subtle repeating baroque damask watermark, double gold hairline frame with rotated diamond corner pins, theme-tinted acanthus flourishes (`NormalPrinter_Grass_{1,2}`), overlapping `NamePlateBase` diamond seal, `NameUnderline`, and `toast_normal_line.webp` bottom ornament |
| `parchment` (`羊皮卷軸`) | Aged storybook parchment over `dialog_base.webp` with warm sepia vignette, deep `#1c1215` ink text, double garnet hairline frame with corner pins, ink-stamped crimson botanical flourishes, and brushed garnet header rule |
| `inkstage` (`黑墨書頁`) | Borderless feathered ink-mist backdrop dissolving cleanly into the room, overlapping `NamePlateBase` diamond crest, brushed `NameUnderline`, floating trailing botanical flourish, and bottom hairline ornament |

## Button and control tiers

Controls avoid flat solid-colour HTML rectangles and avoid stretching narrow sprites horizontally across wide buttons:

| Tier | Component | Treatment |
|---|---|---|
| Tier 1 (wide CTAs `>= 240px`) | `加入星點`, `記下這件事`, `重新抽取`, `收起計時` | Primary actions use `choice_active.webp` baroque scrollwork ribbons with `◆` flanking marks; secondary wide actions use dark smoked-ink double-hairline ribbons over `log_base.webp` with fixed-size corner L-brackets and `◇` flanking marks |
| Tier 2 (medium plaques) | `+ 新目標`, `開始執行`, `完成`, `匯出 JSON`, weather fetch actions | Textured `log_base.webp` plaques glazed with antique gold-umber, deep garnet-crimson, or obsidian-parchment patina, inset double bevel, and fixed-size CSS corner L-brackets that never distort at any width |
| Tier 3 (micro-actions & painted chips) | `執行`, `完成` step actions, Settings chips, Rescue filters, `ON | OFF` toggles | Step micro-actions use corner-bracket dark/gold filigree frames; option chips restore painted `tab_default.webp` / `tab_active.webp` brushwork; toggles pair `toggle_outline.webp` with painted `toggle_off.webp` and patina-glazed `toggle_on.webp` halves for clear polarity |

## Touch VFX and audio feedback

Five selectable canvas Touch VFX modes (`petals`, `ink_ripple`, `starlight`, `arcane_seal`, `none`) render on a pooled, zero-idle-CPU `<canvas>` overlay and share an interactive preview pad inside Settings. Audio always boots muted (`audioEnabled: false`); ten tactile `.flac` UI SFX are throttled (`>=90ms` gap) and gated behind both master audio and `touchSfx`.

## Character pack contract and postures

Every navigator pack (`ema`, `hiro`, `anan`, `noah`, `leia`, `miria`, `margo`, `nanoka`, `alisa`, `sherry`, `hanna`, `coco`, `meruru`) exports 10 union-aligned full-body WebP frames (`1040px` height, identical bounds per character so feet never shift): `default`, `blink`, `smile`, `thinking`, `greet`, `guide`, `blush`, `angry`, `surprised`, and `pensive`, plus a cover-cropped avatar, chibi icon, and voiced `.ogg` audio clip on every idle and reaction line.

| Character | Prisoner No. | Union frame | Official `原罪` (JA) | `原罪` (HK) |
|---|---|---|---|---|
| 櫻羽艾瑪 (Ema) | `No. 658` | `419 x 1040` | `忌み嫌われるもの` | `受厭惡之人` |
| 二階堂希羅 (Hiro) | `No. 659` | `486 x 1040` | `正義の執行者` | `正義的執行者` |
| 夏目安安 (AnAn) | `No. 660` | `716 x 1040` | `嘘言《ソラゴト》の眠り姫` | `謊言睡美人` |
| 城崎諾亞 (Noah) | `No. 661` | `627 x 1040` | `偽りの芸術家《アーティスト》` | `虛偽的藝術家` |
| 蓮見蕾雅 (Leia) | `No. 662` | `466 x 1040` | `舞台上の偶像《アイドル》` | `舞台上的偶像` |
| 佐伯米莉亞 (Miria) | `No. 663` | `427 x 1040` | `高校デビューギャル` | `高中出道辣妹` |
| 寶生瑪格 (Margo) | `No. 664` | `457 x 1040` | `愛を知る人` | `深諳愛之人` |
| 黑部奈乃香 (Nanoka) | `No. 665` | `436 x 1040` | `過去からの狙撃手《スナイパー》` | `來自過去的狙擊手` |
| 紫藤愛麗莎 (Alisa) | `No. 666` | `406 x 1040` | `自罰中毒` | `自罰中毒` |
| 橘雪莉 (Sherry) | `No. 667` | `450 x 1040` | `破壊探偵《クラッシャー》` | `毀滅偵探` |
| 遠野漢娜 (Hanna) | `No. 668` | `670 x 1040` | `空想令嬢` | `空想千金` |
| 澤渡可可 (Coco) | `No. 669` | `404 x 1040` | `孤独な配信者《ソロ・ストリーマー》` | `孤獨的實況主` |
| 冰上梅露露 (Meruru) | `No. 670` | `418 x 1040` | `怯える天使` | `膽怯的天使` |

Hit-zone interaction mapping on the standing navigator:

- Head zone (top 0% to 26%, or horizontal rub gesture) triggers headpat reactions (`blush` / `smile`, `touch_sparkle` SFX, soft blush petal burst).
- Face zone (26% to 43%) triggers `surprised` / `blush` reactions; 3 rapid pokes within 5 seconds escalate into playful `angry` reactions (`touch_shock` SFX, crimson burst).
- Torso zone (43% to 100%) cycles conversational lines, mixing weather and time-of-day remarks naturally every fourth turn without repeating back-to-back.

## Adapted screen systems

- Tarot-Arcana Rescue drawer (`5m / 10m / 15m / 30m`, `外出 / 在家`) renders a single gilded Arcana card with bespoke woodcut SVG emblem, Roman numeral, 3D Y-axis card flip on redraw, and a working countdown Focus Mini-Timer that persists as a compact golden lobby chip when minimised.
- Star-track goals organise goals into `全部 / 長期 / 日常 / 重複` tabs with circular SVG astrolabe progress rings, inline goal and step editing (`title`, `category`, `monthlyTarget`, `dur`, `ctx`, `kind`), spine-aligned star-node steps (`執行`, `完成`, `移除` with undo), inline step addition with duration selector, and a companion chibi encouragement strip.
- Season, Weather & Log sheet keeps the concise date and weather readout centred cleanly inside `clock_base.webp` with seasonal prose underneath, alongside custom personal dates (with days-until counts and delete/undo), offline/manual/opt-in Open-Meteo weather controls, and a replayable 15-line dialogue backlog.
- Stage sheet renders the sharp `manosaba.com` `原罪` dossier with a live bust expression preview (`平常 / 微笑 / 臉紅 / 生氣 / 驚訝 / 沉思`) and spoken caption strip directly above the 13-character chibi switcher and 4-room gallery.
- Settings sheet includes live in-place previews for Dialogue Style (`grimoire`, `parchment`, `inkstage` over the active study room) and Theme Harmony (active brushwork source badge and three diamond accent medallions) plus the interactive Touch VFX ink-mirror stage.
