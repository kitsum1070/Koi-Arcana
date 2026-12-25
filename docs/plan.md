# Koi-Arcana Plan

## Overview

`Koi-Arcana` is a private, single-user, mobile-first web app (PWA) for turning vague long-term goals into `<15m` steps and rescuing fragmented free time with anime character navigators, switchable rooms/themes, emotional warmth (情緒價值), and seasonal atmosphere (節日感).

Status: **v2 (`0.2.0`) active and under verification**. Complete restorable `v1` (`0.1.0`) baseline preserved outside the repository at `..\backups\v1\` (`..\backups\koi-arcana-v1-baseline.zip`, verified via SHA-256 manifest, test suite, and build).

## Approved and settled decisions

| Area | Decision |
|---|---|
| Project name and root | `Koi-Arcana` at `D:\workspace\git-repos\Koi-Arcana\Koi-Arcana` |
| Baseline preservation | Restorable `v1` (`0.1.0`) snapshot at `D:\workspace\git-repos\Koi-Arcana\backups\v1\` and `koi-arcana-v1-baseline.zip`; active repo version `0.2.0` |
| Target platforms | Mobile-first portrait PWA for Samsung Internet (Android WebAPK, standalone portrait, safe-area insets) and normal desktop web page in Firefox on Windows |
| Frontend stack | Vite, React 19, TypeScript, Zustand (browser-saved store with `v1` to `v2` migration), `vite-plugin-pwa` (Workbox offline precaching + `CacheFirst` audio/font runtime cache), Vitest |
| Backend and hosting | Supabase (PostgreSQL + RLS + optimistic concurrency versioning matching `Koi-Jarvis`'s `startpage.py` pattern) and Vercel HTTPS deployment |
| Navigation structure | Option B: 3 bottom game-dock tabs (`此刻` / Now, `目標` / Goals, `書架` / Shelf) |
| Visual direction | Portrait Japanese mobile game aesthetic built from `manosaba` sprites, rooms, voices, and `TsukushiMincho` + `LXGW WenKai TC` (`zh-HK`) / `Klee One` (`ja`) typography; zero generic SaaS cards or flat solid-colour button rectangles; no repeating app/feature header bar (About colophon appended at bottom of Settings only). Full spec in `DESIGN.md` |
| Character motion and rig format | 10 union-aligned full-body WebP posture frames per navigator (`default`, `blink`, `smile`, `thinking`, `greet`, `guide`, `blush`, `angry`, `surprised`, `pensive`). Feet remain locked with zero vertical float, adjustable scale (`70%` to `130%`), and motion sway OFF by default (`postureSway: false`, optional in Settings) |
| Stage rooms, random modes, and duo cast | 12 curated `manosaba` study, parlour, studio, and exterior rooms (`1440x720` WebP, lazily cached offline via Workbox runtime cache), `隨機同伴` / `隨機佈景` toggles (reroll on click and on cold launch), and `單人 / 雙人對話` mode rendering 2 navigators side by side at full brightness with selectable front-layer order (`說話者在前`, slot 1, or slot 2) and continuous auto-playing 3-to-4-turn alternating conversations (38 canonical scripts with `98` duo `.ogg` clips plus role-matched natural exchanges for all 78 pairs) |
| Character interactions and VFX | Hit-zone detection (headpat rub/tap, face poke escalating to playful anger on 3 rapid taps, torso talk with occasional weather remarks), 5 customisable canvas Touch VFX modes with live preview pad, 10 throttled `.flac` UI SFX |
| Dialogue box and harmony | 3 selectable uncluttered dialogue styles (`grimoire` / `典藏花紋` damask bookplate, `parchment` / `羊皮卷軸` aged paper, `inkstage` / `黑墨書頁` borderless feathered ink mist) with single right-HUD audio button and dialogue log inside Season sheet, plus 4 coordinated theme harmonies (`auto_room`, `auto_character`, `auto_weather`, `festival_gold`) |
| Weather and seasons | Offline calendar/clock auto default, manual preview selector, and strictly opt-in Open-Meteo live lookup (no background requests without user trigger). Custom personal dates editor with days-until countdowns and undoable removal |
| Festivals | `src/data/festivals.ts` lists 15 festivals (solar, lunar and winter solstice rules) with per-year lunar dates. Festival days show a per-motif lobby garland (`FestiveGarland`), a room tint, a once-a-day title card (`FestivalTitleCard`), a vermilion lobby banner, one of six `SeasonCanvas` motifs (`snow`, `lantern`, `spark`, `petal`, `star`, `ember`), favour festival lines and open with a greeting. A countdown banner appears three days ahead. The Season sheet shows today's festival with its small step (prefills Capture) and a seal stamp, an album of 15 yearly seals (`festivalStamps`), and the six nearest festivals. `festiveDecor` in Settings switches garland, tint and title card off |
| Idle speech | `useIdleSpeech` speaks unprompted every 26 to 50 seconds of idle lobby time (story lines, idle lines, weather and festival remarks; Duo casts advance their script). Off switch in Settings (`idleSpeech`), paused by open sheets, hidden tabs and a running focus timer |
| Voice synthesis boundary | Local offline research documented in `docs/research_voice-synthesis.md`; zero assets or audio samples sent externally without explicit approval |
| Audio rules | Muted by default on first visit (`audioEnabled: false`) and persisted across reloads; explicit user toggle enables `.ogg` voices, `.flac` UI SFX, and 6 looping `.ogg` background music tracks (`跟隨書齋` auto-match or manual track picker, independent BGM toggle/volume, and voice ducking) |

## Milestones

### Phase 1 (`v1 / 0.1.0`, preserved in `..\backups\v1\`)

Complete foundation PWA, `manosaba` asset pipeline (6 postures), browser-saved Zustand store, Supabase SQL schema + RLS migration, prototype, and verified muted Firefox/Chromium checks.

### Phase 2A (`v2 / 0.2.0`, current)

1. Restorable `v1` baseline archive and SHA-256 verification.
2. Expanded 10-posture character pack (`blush`, `angry`, `surprised`, `pensive`), 24 additional wholesome spoiler-free `.ogg` voice lines, 6 tactile SFX, 11 extra Manosaba UI sprites, and 9 custom PIL colour-treated sprite variants (`printer_grass_{1,2}_{crimson,gold,silver,rose}` + `balloon_dark`).
3. Multi-zone expressive character interactions (headpat, face poke + angry escalation, weather remarks) and smooth sway-free posture crossfades (`postureSway: false` default).
4. Five customisable canvas Touch VFX styles (`petals`, `ink_ripple`, `starlight`, `arcane_seal`, `none`) with interactive Settings preview pad.
5. Three uncluttered art-directed dialogue styles (`grimoire`, `parchment`, `inkstage` with automatic legacy migration), unified 3-tier gothic filigree and baroque ribbon buttons, painted `ON | OFF` toggles, ornate VFX preview stage, and four coordinated theme harmonies.
6. Tarot-Arcana Rescue drawer (`5m / 10m / 15m / 30m`, 3D flip, woodcut SVG emblems, live Focus Mini-Timer with lobby chip) and Constellation Star-Track Goals (`全部 / 長期 / 日常 / 重複`, astrolabe SVG progress rings, undoable removals, inline duration picker, chibi encouragement strip).
7. Personal milestone dates, opt-in Open-Meteo weather tab, 15-entry replayable dialogue history backlog, capture energy tags, shelf removal with undo, and local voice synthesis research doc.
8. Expanded 12-room gallery with lazy runtime caching, `隨機同伴` / `隨機佈景` modes, feet-anchored `立繪大小` slider (`70%` to `130%`) with `顯示全身` / `依身高取景` framing (relative heights from `scripts/build_stature.py` into `src/packs/stature.ts`), `雙人對話` mode with two-slot unselect/replace tray, silent in-sheet picking, continuous auto-playing 3-to-4-turn alternating conversations (38 canonical scripts with `98` `.ogg` clips plus role-matched exchanges across all 78 pairs), and 6 looping `manosaba` BGM tracks with auto room matching, volume control, and voice ducking.

### Phase 2B: Cloud sync, auth, and Koi-Jarvis bridge (pending user input)

1. Connect live Supabase project via `.env.local` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) and verify single-user sign-in across Samsung phone and Windows laptops.
2. Enable background push/pull sync with optimistic `version` conflict resolution and offline queue replay.
3. Add optional Koi-Jarvis tool (`D:\workspace\OpenJarvis`) to send Telegram quick captures or IG Digest reading items straight into `arcana_tasks` and `arcana_shelf`.
4. Deploy to Vercel over HTTPS and verify Android WebAPK installation and One UI share sheet on Samsung Internet.

### Phase 3: Optional offline voice generation and audio compression

1. Full 13-navigator roster (`Ema`, `Hiro`, `AnAn`, `Noah`, `Leia`, `Miria`, `Margo`, `Nanoka`, `Alisa`, `Sherry`, `Hanna`, `Coco`, `Meruru`) is now live with 10 union-aligned postures and 100% voiced `.ogg` audio coverage across idle and reaction lines.
2. After explicit user approval, test local Style-Bert-VITS2 or GPT-SoVITS offline generation on PC Doggy (`docs/research_voice-synthesis.md`) to pre-bake seasonal/weather voice clips into `public/assets/audio/voice/custom/`.
3. Optional `.flac` to `.ogg` Opus transcoding for UI SFX if smaller mobile download size is desired.

## Open decisions recorded for user review

1. **Supabase deployment target**: Reuse the existing Start Page Supabase project (adding `arcana_*` tables alongside `boards`) or create a separate Supabase project for `Koi-Arcana`.
2. **Single-user auth method**: Supabase Magic Link email login (matching `startpage.py`) or email + password for faster mobile re-authentication.
3. **HK Chinese UI tone**: Keep literary Hong Kong Traditional Chinese (`這裏`, `記下`, `沒有`) to match `TsukushiMincho`, or shift UI buttons/prompts to casual Cantonese (`喺度`, `記低`, `冇`).
4. **Local voice synthesis approval**: Whether to install Style-Bert-VITS2 (Japanese) or GPT-SoVITS (cross-lingual HK/JA) locally on PC Doggy for pre-baked weather and festival voice clips.
5. **Audio compression**: Whether to convert the `.flac` UI SFX to `.ogg` Opus before mobile deployment.

## Reference files

| Path | Description |
|---|---|
| `DESIGN.md` | Visual identity, harmony modes, dialogue styles, Touch VFX, `原罪` dossier contract, and posture specs |
| `docs/research_voice-synthesis.md` | Offline local TTS evaluation for PC Doggy (AMD RX 7600 XT) |
| `docs/prototype_ui.html` | Earlier standalone `v1` interactive visual prototype |
| `docs/draft_ui-blueprint.md` | Original exploratory scenarios and user comments |
| `docs/spec_device.md` | Local Windows PC environment and tooling |
| `supabase/migrations/0001_initial_schema.sql` | Relational schema and RLS policies for single-user cloud sync |
