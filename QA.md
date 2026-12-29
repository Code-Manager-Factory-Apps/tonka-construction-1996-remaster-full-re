# Tonka Construction — 1996 Remaster QA Report

## Bundle & Assets
- Total `site/` size: **40 MB** (`<= 55 MB` constraint satisfied).
- Backgrounds: 36 native `classic` WebP + 36 2x Lanczos `hd` WebP.
- Overlays: 2,796 lossless RGBA WebP sprites across all 36 modules.
- Audio: 38 original 1996 WAVs (`AMBNT*.WAV`, `LOAD.WAV`, `SFX1..7.WAV`) + UI stem aliases in `assets/catalog.json`, all verified HTTP 200.

## Automated Checks
- `node --check` on `app.js`, `scenes/*.js`, `shared/*.js`: **PASS**
- `node --test shared/state.test.mjs`: **6 / 6 PASS**
- Playwright headless walkthrough (`1280x960`):
  - Title (`0`) -> Sign-In (`15`) -> Time Card (`13`, 4 slots + `#name`) -> Main Map (`10`) -> Quarry (`1`) task loop -> Certificate (`61` with player name) -> Continue (`1`).
  - All 37 scenes (`0`, `01..16`, `51..59`, `61..68`, `71`, `81`, `91`) loaded and rendered cleanly with **0 console errors** and **0 failed requests**.
- `verify_and_screenshot.py --fast`: **PASS** (`ok: true`, `canvas_count: 1`, `horizontal_overflow: false`).
