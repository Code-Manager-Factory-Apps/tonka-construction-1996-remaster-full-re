# Tonka Construction — 1996 Remaster Specification

## Architecture
- **Logical Resolution**: `640x480` 4:3 canvas, DPR-scaled backing store, `120ms` crossfade between modules.
- **Asset Format**:
  - 36 backgrounds in `assets/bg/classic/XX.webp` (native 256-color lossless WebP) and `assets/bg/hd/XX.webp` (2x Lanczos + unsharp remaster WebP).
  - 2,796 overlay sprites in `assets/overlays/moduleXX/overlay_NNN[_frameMMM].webp` (lossless RGBA WebP).
  - 38 original 1996 WAVs (`AMBNT*.WAV`, `LOAD.WAV`, `SFX1..7.WAV`) in `assets/audio/`.
  - `assets/catalog.json` indexes all module backgrounds, sprites, entries, and audio stems.
- **Saves**: 4 named player time cards persisted in `localStorage` under `tonka96.v1` via `shared/state.js`.

## Scene Graph & Sprite Placements
| Module | Role | Key Sprites & Placement (`x, y, anchor, scale`) | Navigation Links |
|---|---|---|---|
| `0` | Title Screen | Custom 1996 Tonka Construction lockup + `m10` idx `3` `(28, 22, tl, 0.85)` | `15` (new) / `13` (active) |
| `15` | Sign-In Trailer | Background `module15` + punch clock hotspot `(440, 340, 100, 136)` | `13` |
| `13` | Time Card | Background `module13` + `#name` `(124, 60, 250, 26)` + 3x3 stamps `idx 6..13, 0` + OK `idx 32` `(92, 336)` | `10` |
| `10` | Main Map | Punch clock `idx 43` `(33, 322)` + landmarks + Master Trophy badge | `1, 2, 3, 11, 12, 13, 68` |
| `11` | City Map | `idx 0` `(44, 14, 0.85)`, `idx 1` `(404, 24, 0.85)`, `idx 2` `(114, 232, 0.85)`, `idx 16` `(594, 380)` | `4, 5, 6, 16, 10, 55` |
| `16` | City Overview | 3 site zones + back button | `4, 5, 6, 11` |
| `12` | Garage Hub | `idx 0` `(26, 224, 0.9)`, `idx 1` `(250, 234, 0.9)`, `idx 2` `(434, 240, 0.9)`, `idx 18` `(502, 98)` | `7, 8, 9, 67, 10` |
| `1..3` | Wide Sites | Wide backgrounds (`1280/1920/1908x480`) with smooth camera pan + `siteUI` + 3 animated task props | `61..63, 51..53, 14, 10` |
| `4..6` | City Sites | `640x480` backgrounds + `siteUI` + 3 animated task props | `64..66, 54..56, 14, 11` |
| `7..9` | Garage Bays | `m12` truck sprite `(320, 250, center, 1.25)` + 4 wrench repair checkpoints + `siteUI` | `71/81/91, 67, 57..59, 14, 12` |
| `71,81,91` | Truck Interiors | Cab `idx 0` `(0, 0, tl, 1)` + steering & horn hotspots | `7/8/9` |
| `51..59` | Help Boards | 4 blue boxes: `idx 0..3` at `(130, 101)`, `(351, 101)`, `(130, 266)`, `(351, 266)` + captions `idx 4..7` | Back to caller |
| `14` | Vehicle Info | `idx 0..5` in 3x2 grid | Back to caller |
| `61..68` | Certificates | Player name in Times-like serif at measured blank spot + Continue button | `1..6, 12, 10` |
