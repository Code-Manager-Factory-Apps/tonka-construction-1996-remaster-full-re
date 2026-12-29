# Tonka Construction — placement specification

## Status

This lane has extracted assets but no running game renderer. Sprite screen coordinates are not inferred from `cx`/`cy`: the source spec says those fields are not placements. Every placement row marks the screen anchor unresolved until a composed screen has been checked against its reference shot. Tables preserve every module scene entry and source sprite dimension.

## Module routing and placement inventories

### Module 01

Background: `backgrounds_classic/module01_background.png` (1280×480); remaster `backgrounds_remaster/module01_background.webp`; 183 manifest overlay files; 99 scene entries.

Outgoing scene links: 14, 51, 61.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 184×172 | 96 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 640×480 | 50 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 144×204 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 136×120 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 220×112 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 144×86 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 164×82 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 88×80 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 84×124 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 72×144 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 56×128 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 200×180 | 5 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 640×400 | 92 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 640×400 | 131 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 640×400 | 47 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 640×400 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 1 | 144×89 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 3 | 640×480 | 156 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 92×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 88×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 124×110 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 3 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 3 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 88×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 0 | 84×124 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 0 | 72×144 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 56×128 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 640×480 | 108 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 28×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 24×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 1 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 68×50 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 1 | 32×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 1 | 640×480 | 60 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 200×180 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 172×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 84×149 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 1 | 32×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 1 | 32×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 108×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 76×116 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 3 | 640×480 | 121 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 3 | 640×480 | 68 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 1 | 100×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 3 | 640×480 | 36 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 1 | 32×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 1 | 32×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 1 | 640×480 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 1 | 20×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 1 | 20×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 1 | 20×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 1 | 60×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 1 | 60×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 1 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 1 | 28×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 1 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 86 | 3 | 640×480 | 162 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 87 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 88 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 89 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 90 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 91 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 92 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 93 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 94 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 95 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 96 | 3 | 72×49 | 1 | 61 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 97 | 3 | 40×78 | 2 | 51 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 98 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 02

Background: `backgrounds_classic/module02_background.png` (1920×480); remaster `backgrounds_remaster/module02_background.webp`; 236 manifest overlay files; 126 scene entries.

Outgoing scene links: 14, 52, 62.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 140×108 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 78×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 204×160 | 96 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 106×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 140×110 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 110×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 156×119 | 36 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 110×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 260×95 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 640×480 | 32 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 640×480 | 31 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 640×480 | 25 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 140×95 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 116×122 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 116×120 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 120×139 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 112×129 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 160×115 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 196×107 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 232×116 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 108×96 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 184×106 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 160×109 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 164×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 64×102 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 0 | 120×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 0 | 48×63 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 164×131 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 124×142 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 120×139 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 148×146 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 104×162 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 136×185 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 132×203 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 148×203 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 160×202 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 144×146 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 1 | 640×480 | 30 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 1 | 640×480 | 103 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 1 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 640×480 | 72 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 116×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 640×480 | 91 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 1 | 640×480 | 51 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 1 | 640×480 | 59 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 640×400 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 2 | 68×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 1 | 84×136 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 1 | 640×480 | 41 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 1 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 1 | 32×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 1 | 64×95 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 1 | 28×35 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 1 | 112×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 2 | 40×37 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 2 | 64×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 3 | 640×480 | 257 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 1 | 108×50 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 1 | 128×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 1 | 640×480 | 88 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 1 | 640×480 | 36 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 1 | 640×480 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 3 | 640×480 | 142 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 3 | 640×480 | 161 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 1 | 640×480 | 6 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 0 | 48×32 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 2 | 64×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 2 | 40×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 86 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 87 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 88 | 2 | 84×59 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 89 | 1 | 148×114 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 90 | 0 | 20×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 91 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 92 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 93 | 3 | 640×480 | 90 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 94 | 3 | 640×480 | 114 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 95 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 96 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 97 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 98 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 99 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 100 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 101 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 102 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 103 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 104 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 105 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 106 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 107 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 108 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 109 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 110 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 111 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 112 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 113 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 114 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 115 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 116 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 117 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 118 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 119 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 120 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 121 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 122 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 123 | 3 | 72×49 | 1 | 62 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 124 | 3 | 40×78 | 2 | 52 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 125 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 03

Background: `backgrounds_classic/module03_background.png` (1908×480); remaster `backgrounds_remaster/module03_background.webp`; 393 manifest overlay files; 280 scene entries.

Outgoing scene links: 10, 14, 53, 63.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 204×160 | 96 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 88×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 140×110 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 92×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 136×88 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 88×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 152×107 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 84×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 152×100 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 76×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 140×108 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 76×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 320×134 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 136×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 260×95 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 172×115 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 1 | 184×167 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 1 | 168×93 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 44×11 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 52×14 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 44×14 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 52×22 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 48×19 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 48×16 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 48×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 44×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 0 | 76×75 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 0 | 60×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 76×65 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 80×79 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 80×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 72×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 84×69 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 80×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 84×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 80×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 80×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 68×78 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 80×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 84×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 80×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 84×42 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 76×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 76×30 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 88×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 80×29 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 88×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 84×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 56×58 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 52×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 72×54 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 72×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 68×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 68×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 72×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 64×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 92×31 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 80×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 68×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 72×35 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 76×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 0 | 72×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 72×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 88×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 0 | 76×75 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 0 | 60×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 0 | 76×65 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 0 | 80×79 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 0 | 80×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 0 | 72×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 0 | 84×69 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 0 | 80×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 0 | 84×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 0 | 80×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 0 | 80×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 0 | 68×78 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 0 | 80×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 0 | 84×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 0 | 80×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 0 | 84×42 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 86 | 0 | 76×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 87 | 0 | 76×30 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 88 | 0 | 88×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 89 | 0 | 80×29 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 90 | 0 | 88×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 91 | 0 | 84×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 92 | 0 | 56×58 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 93 | 0 | 52×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 94 | 0 | 72×54 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 95 | 0 | 72×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 96 | 0 | 68×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 97 | 0 | 68×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 98 | 0 | 72×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 99 | 0 | 64×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 100 | 0 | 92×31 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 101 | 0 | 80×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 102 | 0 | 68×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 103 | 0 | 72×35 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 104 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 105 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 106 | 0 | 76×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 107 | 0 | 72×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 108 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 109 | 0 | 72×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 110 | 0 | 88×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 111 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 112 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 113 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 114 | 0 | 76×75 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 115 | 0 | 60×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 116 | 0 | 76×65 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 117 | 0 | 80×79 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 118 | 0 | 80×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 119 | 0 | 72×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 120 | 0 | 84×69 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 121 | 0 | 80×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 122 | 0 | 84×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 123 | 0 | 80×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 124 | 0 | 80×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 125 | 0 | 68×78 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 126 | 0 | 80×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 127 | 0 | 84×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 128 | 0 | 80×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 129 | 0 | 84×42 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 130 | 0 | 76×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 131 | 0 | 76×30 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 132 | 0 | 88×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 133 | 0 | 80×29 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 134 | 0 | 88×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 135 | 0 | 84×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 136 | 0 | 56×58 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 137 | 0 | 52×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 138 | 0 | 72×54 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 139 | 0 | 72×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 140 | 0 | 68×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 141 | 0 | 68×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 142 | 0 | 72×41 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 143 | 0 | 64×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 144 | 0 | 92×31 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 145 | 0 | 80×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 146 | 0 | 68×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 147 | 0 | 72×35 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 148 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 149 | 0 | 68×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 150 | 0 | 76×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 151 | 0 | 72×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 152 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 153 | 0 | 72×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 154 | 0 | 88×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 155 | 0 | 76×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 156 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 157 | 0 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 158 | 0 | 128×108 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 159 | 0 | 108×108 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 160 | 0 | 72×68 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 161 | 0 | 640×480 | 23 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 162 | 1 | 640×480 | 62 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 163 | 0 | 100×108 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 164 | 0 | 124×105 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 165 | 0 | 88×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 166 | 0 | 640×480 | 30 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 167 | 1 | 640×480 | 52 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 168 | 0 | 152×120 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 169 | 0 | 180×120 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 170 | 0 | 96×73 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 171 | 0 | 640×480 | 25 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 172 | 1 | 640×480 | 46 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 173 | 0 | 104×124 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 174 | 0 | 56×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 175 | 1 | 100×181 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 176 | 1 | 96×102 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 177 | 1 | 80×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 178 | 0 | 200×121 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 179 | 2 | 120×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 180 | 1 | 234×145 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 181 | 2 | 94×58 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 182 | 1 | 640×480 | 14 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 183 | 1 | 640×480 | 17 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 184 | 2 | 640×480 | 53 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 185 | 1 | 132×130 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 186 | 2 | 128×112 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 187 | 2 | 640×480 | 16 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 188 | 2 | 60×111 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 189 | 1 | 640×480 | 54 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 190 | 2 | 40×66 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 191 | 1 | 640×480 | 46 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 192 | 2 | 48×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 193 | 2 | 640×480 | 14 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 194 | 2 | 56×112 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 195 | 1 | 640×480 | 118 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 196 | 1 | 640×480 | 79 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 197 | 1 | 640×480 | 140 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 198 | 0 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 199 | 1 | 52×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 200 | 1 | 44×73 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 201 | 1 | 36×38 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 202 | 1 | 48×30 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 203 | 1 | 68×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 204 | 1 | 80×59 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 205 | 1 | 60×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 206 | 1 | 60×45 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 207 | 3 | 640×480 | 234 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 208 | 3 | 640×480 | 268 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 209 | 3 | 640×480 | 63 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 210 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 211 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 212 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 213 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 214 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 215 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 216 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 217 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 218 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 219 | 3 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 220 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 221 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 222 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 223 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 224 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 225 | 3 | 640×480 | 213 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 226 | 1 | 640×480 | 69 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 227 | 1 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 228 | 1 | 640×480 | 22 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 229 | 1 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 230 | 1 | 640×480 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 231 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 232 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 233 | 3 | 640×480 | 59 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 234 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 235 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 236 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 237 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 238 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 239 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 240 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 241 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 242 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 243 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 244 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 245 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 246 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 247 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 248 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 249 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 250 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 251 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 252 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 253 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 254 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 255 | 2 | 28×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 256 | 2 | 28×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 257 | 2 | 44×81 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 258 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 259 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 260 | 2 | 56×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 261 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 262 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 263 | 1 | 56×81 | 1 | 10 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 264 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 265 | 0 | 120×229 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 266 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 267 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 268 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 269 | 2 | 20×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 270 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 271 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 272 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 273 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 274 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 275 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 276 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 277 | 3 | 72×49 | 1 | 63 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 278 | 3 | 40×78 | 2 | 53 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 279 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 04

Background: `backgrounds_classic/module04_background.png` (640×480); remaster `backgrounds_remaster/module04_background.webp`; 307 manifest overlay files; 79 scene entries.

Outgoing scene links: 14, 54, 64.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 284×241 | 192 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 280×327 | 48 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 240×136 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 216×125 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 260×200 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 152×69 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 172×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 184×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 640×480 | 86 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 640×480 | 96 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 640×480 | 53 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 640×480 | 80 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 640×480 | 64 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 640×400 | 16 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 72×75 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 1 | 640×400 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 96×89 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 640×400 | 52 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 36×70 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 640×400 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 40×32 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 640×400 | 29 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 52×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×400 | 30 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 44×81 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 104×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 104×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 138×141 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 96×99 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 2 | 84×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 2 | 160×80 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 212×178 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 3 | 640×480 | 160 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 3 | 640×480 | 89 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 3 | 640×480 | 180 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 2 | 20×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 2 | 40×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 2 | 52×100 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 2 | 138×141 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 2 | 84×180 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 1 | 640×480 | 173 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 1 | 64×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 3 | 72×49 | 1 | 64 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 3 | 40×78 | 2 | 54 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 05

Background: `backgrounds_classic/module05_background.png` (640×480); remaster `backgrounds_remaster/module05_background.webp`; 368 manifest overlay files; 157 scene entries.

Outgoing scene links: 14, 55, 65.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 284×241 | 192 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 280×327 | 48 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 200×180 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 240×136 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 216×125 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 492×375 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 196×164 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 172×172 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 180×180 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 220×152 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 112×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 124×99 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 120×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 132×123 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 640×480 | 92 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 1 | 640×480 | 69 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 1 | 640×480 | 82 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 1 | 640×480 | 88 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 640×480 | 31 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 1 | 640×480 | 46 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 640×480 | 80 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 1 | 640×480 | 144 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 640×480 | 110 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 640×480 | 28 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 48×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 88×104 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 56×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 88×94 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 72×99 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 2 | 76×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 64×86 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 2 | 80×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 76×193 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 2 | 90×102 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 2 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 88×184 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 2 | 96×106 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 2 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 1 | 92×206 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 2 | 80×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 2 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 100×193 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 2 | 84×92 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 2 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 2 | 640×480 | 53 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 640×480 | 44 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 1 | 640×480 | 139 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 1 | 96×118 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 2 | 52×64 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 1 | 140×135 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 2 | 72×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 2 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 1 | 68×163 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 2 | 64×120 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 2 | 640×480 | 35 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 1 | 92×159 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 2 | 64×120 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 1 | 640×480 | 16 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 1 | 640×480 | 31 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 2 | 120×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 2 | 640×480 | 38 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 2 | 640×480 | 59 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 2 | 640×480 | 43 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 1 | 96×140 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 2 | 108×134 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 1 | 120×151 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 2 | 60×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 2 | 640×480 | 22 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 1 | 192×257 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 1 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 2 | 640×480 | 109 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 2 | 48×43 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 1 | 84×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 2 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 2 | 52×66 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 2 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 2 | 52×66 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 2 | 640×480 | 103 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 2 | 36×50 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 1 | 44×126 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 1 | 192×257 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 1 | 64×98 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 86 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 87 | 1 | 640×480 | 38 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 88 | 1 | 640×480 | 170 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 89 | 0 | 640×480 | 93 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 90 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 91 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 92 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 93 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 94 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 95 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 96 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 97 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 98 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 99 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 100 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 101 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 102 | 3 | 640×480 | 145 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 103 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 104 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 105 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 106 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 107 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 108 | 3 | 640×480 | 89 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 109 | 3 | 640×480 | 180 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 110 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 111 | 1 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 112 | 1 | 640×480 | 38 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 113 | 1 | 640×480 | 11 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 114 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 115 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 116 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 117 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 118 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 119 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 120 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 121 | 2 | 56×66 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 122 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 123 | 2 | 72×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 124 | 1 | 640×480 | 97 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 125 | 1 | 56×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 126 | 1 | 640×480 | 97 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 127 | 1 | 56×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 128 | 2 | 32×59 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 129 | 2 | 24×59 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 130 | 2 | 40×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 131 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 132 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 133 | 2 | 52×100 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 134 | 1 | 640×480 | 35 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 135 | 1 | 640×480 | 35 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 136 | 1 | 640×480 | 59 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 137 | 1 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 138 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 139 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 140 | 0 | 424×402 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 141 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 142 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 143 | 2 | 160×80 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 144 | 2 | 20×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 145 | 0 | 76×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 146 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 147 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 148 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 149 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 150 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 151 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 152 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 153 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 154 | 3 | 72×49 | 1 | 65 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 155 | 3 | 40×78 | 2 | 55 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 156 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 06

Background: `backgrounds_classic/module06_background.png` (640×480); remaster `backgrounds_remaster/module06_background.webp`; 388 manifest overlay files; 192 scene entries.

Outgoing scene links: 11, 14, 56, 66.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 284×241 | 192 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 280×327 | 48 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 208×210 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 200×180 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 240×136 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 216×125 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 640×480 | 92 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 640×480 | 77 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 640×480 | 81 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 640×480 | 97 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 640×480 | 30 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 432×269 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 172×145 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 192×135 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 160×142 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 172×126 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 184×145 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 180×132 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 640×480 | 28 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 60×95 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 640×480 | 28 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 60×95 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 640×480 | 28 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 60×95 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 640×480 | 28 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 60×95 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 640×480 | 53 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 640×480 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 640×480 | 49 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 640×480 | 22 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 1 | 640×480 | 16 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 640×480 | 30 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 136×141 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 252×108 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 136×158 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 272×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 640×480 | 13 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 640×480 | 11 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 1 | 124×159 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 2 | 100×90 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 2 | 640×480 | 44 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 1 | 112×157 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 2 | 100×91 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 1 | 640×480 | 47 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 1 | 112×156 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 2 | 100×92 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 2 | 640×480 | 34 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 1 | 124×144 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 2 | 104×87 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 2 | 640×480 | 33 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 1 | 140×168 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 2 | 120×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 1 | 72×180 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 2 | 112×125 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 1 | 68×191 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 2 | 112×125 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 1 | 140×174 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 2 | 120×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 1 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 2 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 2 | 640×480 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 2 | 640×480 | 47 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 2 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 2 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 2 | 640×480 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 2 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 2 | 100×103 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 2 | 640×480 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 3 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 1 | 640×480 | 125 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 1 | 640×480 | 96 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 0 | 116×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 2 | 116×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 1 | 640×480 | 123 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 1 | 640×480 | 84 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 1 | 640×480 | 43 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 2 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 1 | 640×480 | 13 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 86 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 87 | 1 | 16×15 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 88 | 1 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 89 | 1 | 640×480 | 11 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 90 | 1 | 640×480 | 69 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 91 | 1 | 640×480 | 18 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 92 | 1 | 640×480 | 93 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 93 | 1 | 640×480 | 15 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 94 | 1 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 95 | 2 | 640×480 | 45 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 96 | 0 | 492×374 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 97 | 1 | 640×480 | 38 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 98 | 1 | 640×480 | 38 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 99 | 2 | 160×80 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 100 | 1 | 640×480 | 100 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 101 | 2 | 48×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 102 | 1 | 640×480 | 105 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 103 | 2 | 92×99 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 104 | 2 | 640×480 | 62 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 105 | 2 | 68×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 106 | 1 | 68×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 107 | 1 | 48×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 108 | 0 | 76×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 109 | 0 | 76×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 110 | 0 | 76×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 111 | 0 | 76×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 112 | 1 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 113 | 1 | 640×480 | 25 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 114 | 1 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 115 | 0 | 132×135 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 116 | 0 | 88×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 117 | 0 | 172×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 118 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 119 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 120 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 121 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 122 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 123 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 124 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 125 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 126 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 127 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 128 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 129 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 130 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 131 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 132 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 133 | 3 | 0×0 | 145 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 134 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 135 | 3 | 640×480 | 89 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 136 | 3 | 640×480 | 180 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 137 | 3 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 138 | 1 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 139 | 1 | 640×480 | 11 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 140 | 1 | 64×98 | 1 | 11 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 141 | 1 | 640×480 | 142 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 142 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 143 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 144 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 145 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 146 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 147 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 148 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 149 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 150 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 151 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 152 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 153 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 154 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 155 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 156 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 157 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 158 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 159 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 160 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 161 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 162 | 0 | 392×234 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 163 | 2 | 640×480 | 10 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 164 | 2 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 165 | 2 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 166 | 2 | 640×480 | 49 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 167 | 2 | 640×480 | 18 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 168 | 3 | 640×480 | 37 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 169 | 1 | 232×89 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 170 | 1 | 224×180 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 171 | 2 | 192×65 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 172 | 2 | 204×146 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 173 | 2 | 20×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 174 | 2 | 40×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 175 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 176 | 2 | 44×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 177 | 2 | 52×100 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 178 | 2 | 20×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 179 | 2 | 20×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 180 | 0 | 180×104 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 181 | 0 | 96×148 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 182 | 1 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 183 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 184 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 185 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 186 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 187 | 3 | 72×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 188 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 189 | 3 | 72×49 | 1 | 66 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 190 | 3 | 40×78 | 2 | 56 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 191 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 07

Background: `backgrounds_classic/module07_background.png` (640×480); remaster `backgrounds_remaster/module07_background.webp`; 111 manifest overlay files; 70 scene entries.

Outgoing scene links: 12, 14, 57.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 364×38 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 56×54 | 1 | 12 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 2 | 56×65 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 2 | 48×64 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 348×171 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 88×89 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 460×269 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 2 | 516×109 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 524×242 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 2 | 80×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 416×96 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 160×45 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 180×88 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 2 | 64×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 276×154 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 2 | 64×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 268×274 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 2 | 88×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 1 | 300×107 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 2 | 64×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 1 | 372×164 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 2 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 176×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 2 | 76×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 1 | 216×125 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 2 | 72×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 1 | 288×161 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 2 | 64×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 3 | 76×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 3 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 3 | 640×480 | 114 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 1 | 56×64 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 3 | 40×78 | 2 | 57 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 08

Background: `backgrounds_classic/module08_background.png` (640×480); remaster `backgrounds_remaster/module08_background.webp`; 93 manifest overlay files; 60 scene entries.

Outgoing scene links: 12, 14, 58.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 364×38 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 56×53 | 1 | 12 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 2 | 56×65 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 2 | 48×64 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 372×216 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 192×160 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 224×194 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 48×76 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 2 | 516×109 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 268×274 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 88×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 300×107 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 64×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 388×144 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 2 | 176×130 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 76×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 2 | 212×130 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 72×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 292×170 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 64×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 276×154 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 64×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 188×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 2 | 64×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 2 | 300×251 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 2 | 80×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 32×25 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 3 | 76×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 36×12 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 3 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 3 | 640×480 | 114 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 1 | 56×64 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 3 | 40×78 | 2 | 58 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 09

Background: `backgrounds_classic/module09_background.png` (640×480); remaster `backgrounds_remaster/module09_background.webp`; 107 manifest overlay files; 61 scene entries.

Outgoing scene links: 12, 14, 59.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 364×38 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 56×54 | 1 | 12 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 32×71 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 2 | 56×65 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 2 | 48×64 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 412×130 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 320×139 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 244×58 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 460×91 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 2 | 516×109 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 200×117 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 72×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 96×105 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 64×109 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 164×114 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 76×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 280×149 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 64×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 196×109 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 20×16 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 268×274 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 88×62 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 300×107 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 2 | 64×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 336×162 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 2 | 80×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 276×154 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 2 | 64×46 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 180×85 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 2 | 64×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 292×248 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 2 | 80×39 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 3 | 76×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 3 | 640×480 | 58 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 3 | 640×480 | 114 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 1 | 56×64 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 3 | 40×78 | 2 | 59 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 3 | 76×72 | 1 | 14 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 10

Background: `backgrounds_classic/module10_background.png` (640×480); remaster `backgrounds_remaster/module10_background.webp`; 17 manifest overlay files; 44 scene entries.

Outgoing scene links: 1, 2, 3, 11, 13.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 44×25 | 1 | 1 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 120×81 | 1 | 2 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 134×208 | 1 | 3 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 72×51 | 1 | 11 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 96×115 | 1 | 11 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 62×97 | 1 | 11 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 2 | 640×480 | 76 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 640×480 | 34 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 640×480 | 278 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 3 | 640×480 | 72 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 3 | 640×480 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 3 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 3 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 3 | 640×480 | 75 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 3 | 640×480 | 76 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 3 | 640×480 | 116 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 3 | 640×480 | 82 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 3 | 640×480 | 76 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 3 | 640×480 | 35 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 3 | 640×480 | 31 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 1 | 640×480 | 44 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 640×480 | 34 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 640×480 | 23 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 3 | 640×480 | 53 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 3 | 640×480 | 59 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 640×480 | 43 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 3 | 640×480 | 36 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 3 | 232×170 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 3 | 232×170 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 3 | 232×170 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 3 | 232×170 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 2 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 196×152 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 424×191 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 268×301 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 188×157 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 304×204 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 1 | 76×158 | 1 | 13 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 11

Background: `backgrounds_classic/module11_background.png` (640×480); remaster `backgrounds_remaster/module11_background.webp`; 22 manifest overlay files; 17 scene entries.

Outgoing scene links: 4, 5, 6, 55.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 216×187 | 2 | 4 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 208×185 | 2 | 5 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 212×185 | 2 | 6 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 220×185 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 224×196 | 2 | 4 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 224×218 | 2 | 5 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 224×344 | 2 | 6 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 224×192 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 284×249 | 2 | 4 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 280×252 | 2 | 5 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 284×330 | 2 | 6 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 276×254 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 3 | 640×480 | 300 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 3 | 640×480 | 88 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 3 | 640×480 | 155 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 3 | 640×480 | 123 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 3 | 24×96 | 1 | 55 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 12

Background: `backgrounds_classic/module12_background.png` (640×480); remaster `backgrounds_remaster/module12_background.webp`; 9 manifest overlay files; 23 scene entries.

Outgoing scene links: 7, 8, 9, 67.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 240×159 | 1 | 7 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 176×175 | 1 | 8 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 208×107 | 1 | 9 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 3 | 640×480 | 144 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 3 | 640×480 | 108 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 3 | 640×480 | 106 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 2 | 136×61 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 640×480 | 141 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 640×480 | 7 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 3 | 44×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 3 | 72×49 | 1 | 67 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 640×480 | 47 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 3 | 288×194 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 3 | 88×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 13

Background: `backgrounds_classic/module13_background.png` (640×480); remaster `backgrounds_remaster/module13_background.webp`; 50 manifest overlay files; 39 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 92×88 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 96×92 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 104×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 116×88 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 104×88 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 168×79 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 168×73 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 172×76 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 164×71 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 164×74 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 172×74 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 148×77 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 152×153 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 536×92 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 264×57 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 260×51 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 84×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 84×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 240×85 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 3 | 640×480 | 11 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 84×97 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 14

Background: `backgrounds_classic/module14_background.png` (640×480); remaster `backgrounds_remaster/module14_background.webp`; 64 manifest overlay files; 65 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 148×140 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 144×124 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 148×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 148×140 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 144×137 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 164×138 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 144×148 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 148×118 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 148×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 148×152 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 152×135 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 144×147 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 144×115 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 148×144 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 48×57 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 2 | 640×480 | 42 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 1 | 76×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 2 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 1 | 640×480 | 140 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 3 | 640×480 | 19 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 0 | 62×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 2 | 68×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 15

Background: `backgrounds_classic/module15_background.png` (640×480); remaster `backgrounds_remaster/module15_background.webp`; 2 manifest overlay files; 5 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 640×480 | 71 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 640×480 | 60 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 2 | 84×99 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 16

Background: `backgrounds_classic/module16_background.png` (640×480); remaster `backgrounds_remaster/module16_background.webp`; 50 manifest overlay files; 59 scene entries.

Outgoing scene links: 4, 5, 6.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 1 | 64×106 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 1 | 420×336 | 2 | 4 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 1 | 344×374 | 2 | 5 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 1 | 424×343 | 2 | 6 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 1 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 1 | 640×480 | 55 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 1 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 640×480 | 18 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 640×480 | 18 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 640×480 | 18 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 640×480 | 25 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 640×480 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 640×480 | 26 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 1 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 3 | 640×480 | 82 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 56×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 2 | 640×480 | 130 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 640×480 | 36 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 640×480 | 124 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 640×480 | 40 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 640×480 | 82 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 84×70 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 72×58 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 136×83 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 640×480 | 13 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 152×72 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 68×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 72×40 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 48×36 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 44×44 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 56×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 140×107 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 96×108 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 104×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 108×67 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 128×65 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 144×69 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 0 | 136×78 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 0 | 136×52 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 136×74 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 132×49 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 96×64 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 92×77 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 72×31 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 120×93 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 88×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 114×84 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 56×48 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 96×54 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 1 | 136×120 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 51

Background: `backgrounds_classic/module51_background.png` (640×480); remaster `backgrounds_remaster/module51_background.webp`; 24 manifest overlay files; 26 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 184×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 192×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 188×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 164×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 260×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 292×30 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 272×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 236×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 640×480 | 17 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 52

Background: `backgrounds_classic/module52_background.png` (640×480); remaster `backgrounds_remaster/module52_background.webp`; 44 manifest overlay files; 46 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 144×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 148×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 116×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 140×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 160×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 184×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 2 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 224×162 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 2 | 224×162 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 204×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 2 | 208×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 164×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 196×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 228×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 260×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 2 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 2 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 60×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 1 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 1 | 640×480 | 42 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 1 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 1 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 53

Background: `backgrounds_classic/module53_background.png` (640×480); remaster `backgrounds_remaster/module53_background.webp`; 44 manifest overlay files; 46 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 164×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 124×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 172×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 152×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 204×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 136×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 164×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 184×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 232×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 180×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 248×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 224×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 1 | 288×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 196×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 236×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 256×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 0 | 640×480 | 27 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 0 | 640×480 | 10 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 54

Background: `backgrounds_classic/module54_background.png` (640×480); remaster `backgrounds_remaster/module54_background.webp`; 24 manifest overlay files; 26 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 160×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 112×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 164×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 188×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 228×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 160×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 236×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 260×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 0×0 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 640×480 | 50 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 55

Background: `backgrounds_classic/module55_background.png` (640×480); remaster `backgrounds_remaster/module55_background.webp`; 64 manifest overlay files; 66 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 156×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 188×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 160×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 168×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 188×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 144×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 140×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 144×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 224×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 180×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 1 | 224×162 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 1 | 224×162 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 228×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 1 | 268×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 1 | 232×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 1 | 244×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 1 | 272×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 1 | 208×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 204×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 1 | 208×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 1 | 324×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 1 | 256×27 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 1 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 1 | 8×8 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 0 | 0×0 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 0 | 640×480 | 50 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 56

Background: `backgrounds_classic/module56_background.png` (640×480); remaster `backgrounds_remaster/module56_background.webp`; 84 manifest overlay files; 86 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 160×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 188×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 156×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 148×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 152×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 192×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 180×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 144×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 152×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 196×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 0 | 152×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 0 | 200×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 152×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 0 | 200×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 0 | 200×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 0 | 172×20 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 44 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 45 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 46 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 47 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 48 | 1 | 228×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 49 | 1 | 268×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 50 | 1 | 220×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 51 | 1 | 208×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 52 | 1 | 220×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 53 | 1 | 272×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 54 | 1 | 256×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 55 | 1 | 204×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 56 | 1 | 216×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 57 | 1 | 280×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 58 | 1 | 216×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 59 | 1 | 288×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 60 | 1 | 216×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 61 | 1 | 284×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 62 | 1 | 284×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 63 | 1 | 252×25 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 64 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 65 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 66 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 67 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 68 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 69 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 70 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 71 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 72 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 73 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 74 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 75 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 76 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 77 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 78 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 79 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 80 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 81 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 82 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 83 | 0 | 0×0 | 70 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 84 | 0 | 640×480 | 50 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 85 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 57

Background: `backgrounds_classic/module57_background.png` (640×480); remaster `backgrounds_remaster/module57_background.webp`; 24 manifest overlay files; 26 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 142×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 168×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 136×24 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 160×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 204×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 236×32 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 192×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 228×34 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 58

Background: `backgrounds_classic/module58_background.png` (640×480); remaster `backgrounds_remaster/module58_background.webp`; 24 manifest overlay files; 26 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 142×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 168×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 136×24 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 160×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 204×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 236×32 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 192×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 228×34 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 59

Background: `backgrounds_classic/module59_background.png` (640×480); remaster `backgrounds_remaster/module59_background.webp`; 24 manifest overlay files; 26 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 156×113 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 142×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 168×23 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 136×24 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 160×21 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 1 | 232×170 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 1 | 204×33 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 1 | 236×32 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 1 | 192×28 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 1 | 228×34 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 0 | 56×53 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 0 | 40×47 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 0 | 640×480 | 20 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 0 | 640×480 | 12 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 0 | 640×480 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 61

Background: `backgrounds_classic/module61_background.png` (640×480); remaster `backgrounds_remaster/module61_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 1.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 82×83 | 1 | 1 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 62

Background: `backgrounds_classic/module62_background.png` (640×480); remaster `backgrounds_remaster/module62_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 2.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 60×75 | 1 | 2 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 63

Background: `backgrounds_classic/module63_background.png` (640×480); remaster `backgrounds_remaster/module63_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 3.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 60×87 | 1 | 3 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 64

Background: `backgrounds_classic/module64_background.png` (640×480); remaster `backgrounds_remaster/module64_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 4.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 70×81 | 1 | 4 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 65

Background: `backgrounds_classic/module65_background.png` (640×480); remaster `backgrounds_remaster/module65_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 5.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 42×90 | 1 | 5 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 66

Background: `backgrounds_classic/module66_background.png` (640×480); remaster `backgrounds_remaster/module66_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 6.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 60×85 | 1 | 6 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 67

Background: `backgrounds_classic/module67_background.png` (640×480); remaster `backgrounds_remaster/module67_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 12.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 84×80 | 1 | 12 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 68

Background: `backgrounds_classic/module68_background.png` (640×480); remaster `backgrounds_remaster/module68_background.webp`; 3 manifest overlay files; 5 scene entries.

Outgoing scene links: 10.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 0 | 48×80 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 92×60 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 108×114 | 1 | 10 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 71

Background: `backgrounds_classic/module71_background.png` (640×480); remaster `backgrounds_remaster/module71_background.webp`; 6 manifest overlay files; 29 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 2 | 640×480 | 5 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 2 | 640×480 | 5 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 2 | 640×480 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 2 | 640×480 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 2 | 640×480 | 92 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 2 | 40×133 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 2 | 72×159 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 44×138 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 640×480 | 35 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 2 | 640×480 | 15 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 640×480 | 21 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 640×480 | 14 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 2 | 640×480 | 3 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 0 | 40×78 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 81

Background: `backgrounds_classic/module81_background.png` (640×480); remaster `backgrounds_remaster/module81_background.webp`; 5 manifest overlay files; 19 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 2 | 640×480 | 5 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 2 | 640×480 | 5 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 2 | 640×480 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 2 | 640×480 | 24 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 2 | 640×480 | 91 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 2 | 24×41 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 172×56 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

### Module 91

Background: `backgrounds_classic/module91_background.png` (640×480); remaster `backgrounds_remaster/module91_background.webp`; 5 manifest overlay files; 44 scene entries.

Outgoing scene links: none in scene metadata.

| Entry | Kind | Sprite dimensions | Frames | Nav module | Screen anchor / placement |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 1 | 0 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 2 | 0 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 3 | 0 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 4 | 0 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 5 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 6 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 7 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 8 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 9 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 10 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 11 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 12 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 13 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 14 | 0 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 15 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 16 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 17 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 18 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 19 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 20 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 21 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 22 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 23 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 24 | 2 | 640×480 | 4 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 25 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 26 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 27 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 28 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 29 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 30 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 31 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 32 | 2 | 640×480 | 9 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 33 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 34 | 2 | 640×480 | 8 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 35 | 2 | 640×480 | 93 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 36 | 0 | 0×0 | 0 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 37 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 38 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 39 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 40 | 2 | 640×480 | 2 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 41 | 2 | 200×189 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 42 | 2 | 52×158 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |
| 43 | 2 | 52×165 | 1 | 0 | **Unresolved** — source `cx/cy` are not screen coordinates; refshot composition not implemented |

