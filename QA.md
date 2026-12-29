# QA report — Slice 12

Run date: 2026-12-29 (lane environment)

## Results

| Check | Result | Evidence |
|---|---|---|
| `npm run build` | **FAIL** | TypeScript errors in inherited `src/audio/AudioManager.ts:374` (`Window.AudioContext`) and `src/engine/CameraController.ts:15` (`Point[]` inference). No source files outside this slice were changed. |
| Vite-only build (`npx vite build`) | **PASS, limited** | Generated `dist/`; validates asset copying only, not type correctness or a playable game. |
| Audio inventory and bundle cap | **PASS** | `python3 scripts/verify_bundle.py dist`: 38/38 manifest WAVs found in source and bundle; 61,764,743 bytes (58.90 MiB), below 120 MiB. |
| Playwright E2E | **FAIL / blocked** | Against Vite preview, `#game` is empty and hidden; `screen-title` and game controls are absent. Full journey cannot execute. Standard runner also cannot build because of the TypeScript errors above. |
| Console errors, 404s, external requests | **NOT VERIFIED** | The test fails before reaching the game assertions or journey. |
| 1280×960 composed screenshot gallery | **NOT CAPTURED** | No composed title/map/game screen exists in the frontend. A blank capture would not meet the gallery requirement. |
| Reference comparison | **FAIL / no candidates** | `python3 scripts/compare_refshots.py` wrote `qa-gallery/refshot-comparison.csv`; 0/20 gallery captures found. |
| Tauri Rust check | **PASS** | `cargo check --manifest-path src-tauri/Cargo.toml` finished successfully in 1m 31s. |
| Tauri binary build | **PASS** | `cargo build --manifest-path src-tauri/Cargo.toml` completed successfully; binary at `src-tauri/target/debug/tonka-construction`. |
| Tauri GUI smoke | **BLOCKED BY HEADLESS SESSION** | Launch attempted; GTK initialization panicked because `DISPLAY` is unset. No window can be observed in this session. |

## Current frontend scope

`src/main.ts` only installs an F11 handler. `index.html` contains an empty `<main id="game">`. There is no renderer, title scene, module navigation, task completion, certificate flow, or visible save UI in this lane. The test suite records the intended selectors and acceptance path but cannot pass without those features.

## Bundle audit details

Manifest declares 38 audio files and all 38 exist in `public/assets/audio/` and `dist/assets/audio/`. Total generated `dist/` size is 61,764,743 bytes (58.90 MiB). This is the web bundle size; a Tauri installer size was not measured.
