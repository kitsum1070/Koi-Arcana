# Koi-Arcana

Mobile-first portrait companion PWA for breaking long-term goals into `<15m` steps and rescuing spare time with anime character navigators, switchable rooms, seasonal atmosphere, and expressive dialogue.

## Current status

Version `0.2.0` (`v2`) builds on the preserved `v1` (`0.1.0`) baseline stored outside the repository at `..\backups\v1\` (`..\backups\koi-arcana-v1-baseline.zip`).

- All 13 *Manosaba* navigators (`No. 658` to `No. 670`) with ten union-aligned body postures each (`default`, `blink`, `smile`, `thinking`, `greet`, `guide`, `blush`, `angry`, `surprised`, `pensive`), official `原罪` titles, live bust expression previews inside the Stage sheet, and voiced `.ogg` audio clips on every idle and reaction line.
- Hit-zone interactions (headpat, face poke with playful anger escalation, torso talk) paired with five customisable Touch VFX styles, a live preview pad, and ten throttled `.flac` UI SFX.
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

## Restoring the v1 baseline

See `..\backups\v1\RESTORE_V1.md` and `..\backups\v1\manifest_sha256.json`.

## Key documents

- `DESIGN.md` for tokens, harmony modes, dialogue styles, and posture specs.
- `docs/plan.md` for roadmap milestones and open Phase 2 choices.
- `docs/research_voice-synthesis.md` for local offline voice synthesis evaluation on PC Doggy.
- `docs/prototype_ui.html` for the earlier standalone `v1` visual prototype.
