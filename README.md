# Koi-Arcana

Mobile-first portrait companion PWA for breaking long-term goals into `<15m` steps and rescuing spare time with anime character navigators, switchable rooms, seasonal atmosphere, and expressive dialogue.

## Current status

Version `0.2.0` (`v2`) builds on the preserved `v1` (`0.1.0`) baseline stored outside the repository at `..\backups\v1\` (`..\backups\koi-arcana-v1-baseline.zip`).

- All 13 *Manosaba* navigators (`No. 658` to `No. 670`) with ten union-aligned body postures each (`default`, `blink`, `smile`, `thinking`, `greet`, `guide`, `blush`, `angry`, `surprised`, `pensive`), official `原罪` titles, live bust expression previews inside the Stage sheet, adjustable character scale (`70%` to `130%`, feet anchored), an optional `依身高取景` framing that sizes each navigator by relative height and lets the legs run off screen, and voiced `.ogg` audio clips on every idle and reaction line.
- Single and Duo (`雙人對話`) stage modes with full-brightness characters (no listening dimming), selectable front-layer order (`說話者在前`, slot 1, or slot 2), two-slot duo tray with click-to-unselect and `×` removal, silent in-sheet character picking, dual-chibi HUD trigger, continuous auto-playing alternating conversations (257 pair scenes, at least three for each of the 78 pairs and opening on a random one, plus role-matched cross-talk), and `隨機同伴` / `隨機佈景` toggles that reroll on demand and on launch.
- 6 looping `manosaba` background music tracks (`public/assets/audio/bgm/*.ogg`) with room-matched auto selection (`跟隨書齋`), manual track picker, independent BGM toggle/volume, voice ducking while dialogue speaks, and muted-by-default cold start.
- 15 curated `manosaba` study, parlour, studio, hall, and exterior room backgrounds (`1440x720` WebP), six of them with a night view after dark, cached lazily on first visit by the service worker so initial PWA installation stays lightweight.
- Hit-zone interactions (headpat, face poke with playful anger escalation, torso talk) paired with five customisable Touch VFX styles, a live preview pad, and ten throttled `.flac` UI SFX.
- Unprompted idle speech (`閒時主動說話` toggle in Settings): a line every 26 to 50 seconds while the lobby is left alone, silent during a running focus timer, drawing on each character's idle lines, 76 story lines (`scripts/build_story_lines.py`) and the solo lines in `scripts/dialogue/solo.txt`. Duo casts continue their conversation instead.
- Festival calendar (`src/data/festivals.ts`) with 15 festivals for `zh-HK` and `ja` users. Lunar dates are resolved per year (almanac for 2024 to 2036, the `Intl` Chinese calendar beyond). On the day the lobby hangs a garland drawn for that festival, tints the room, shows a title card once, turns the banner under the date badge vermilion, and `SeasonCanvas` adds a festive particle motif while the navigator gives a festival greeting. The three days before a festival show a countdown banner. The Season sheet offers the day's small step and a seal stamp to collect, with an album of all 15 seals per year. Garland, tint and title card can be switched off in Settings (`festiveDecor`). Personal dates count as festive days too.
- Weather and seasonal engine (offline clock/calendar default, manual preview, and strictly opt-in Open-Meteo live lookup) driving `SeasonCanvas` particles and contextual lines.
- Three uncluttered dialogue box styles (`grimoire`, `parchment`, `inkstage`) pairing `TsukushiMincho` with `LXGW WenKai TC` (`zh-HK`) and `Klee One` (`ja`), live in-place Dialogue Style and Theme Harmony previews in Settings, unified 3-tier gothic filigree and baroque ribbon buttons, single right-HUD audio button, ornate VFX preview mirror, and four coordinated accent harmonies.
- Arcana rescue card (`5m/10m/15m/30m`) with 3D flip and live Focus Mini-Timer, star-track goals with astrolabe progress rings, inline goal and step editing, undoable removals, personal milestone dates inside a properly fitted clock ribbon, and a replayable dialogue backlog.
- Browser-saved Zustand persistence (`localStorage`, backward-compatible `v1` backup migration, JSON export/import), Android Web Share Target (`/?share_title=...&share_url=...`), and Supabase schema migration (`supabase/migrations/0001_initial_schema.sql`).

## Local development (Windows PowerShell 5.1)

```powershell
Set-Location "D:\workspace\git-repos\Koi-Arcana\Koi-Arcana"
npm install
npm run dev
```

Build and preview the production PWA (bound strictly to `127.0.0.1`):

```powershell
npm test
npm run build
npm run preview
```

Regenerate optimised assets, tinted UI sprites, SFX, voice clips, and PWA icons from the sibling `..\manosaba` archive:

```powershell
python scripts\prepare_manosaba_pack.py
```

Pair scenes and solo lines live in `scripts/dialogue/` (`scenes.txt`, `solo.txt`, and `clips.txt` for lines cut or joined from longer recordings). After editing them, find the cut times (needs `faster-whisper`) and rebuild:

```powershell
python scripts\align_dialogue_cuts.py
```

```powershell
python scripts\build_dialogue.py
```

This writes `src/packs/duoScenes.ts`, `src/packs/soloLines.ts` and `public/assets/audio/voice/dialogue/*.ogg`.

## Restoring the v1 baseline

See `..\backups\v1\RESTORE_V1.md` and `..\backups\v1\manifest_sha256.json`.

## Key documents

- `DESIGN.md` for tokens, harmony modes, dialogue styles, and posture specs.
- `docs/plan.md` for roadmap milestones and open Phase 2 choices.
- `docs/research_voice-synthesis.md` for local offline voice synthesis evaluation on PC Doggy.
- `docs/prototype_ui.html` for the earlier standalone `v1` visual prototype.
