/**
 * City construction site sprite maps. Coordinates are screen-space anchors
 * reconstructed from the extracted 640x480 CD scenes and their POS tables.
 * Click targets use the original overlay art; frames always come from the
 * extracted animation sequence for that overlay index.
 */
export interface CityPlacement {
  id: string;
  overlay: number;
  x: number;
  y: number;
  w: number;
  h: number;
  frames?: number;
  task?: number;
  sfx?: string;
  /** Draw before task sprites so the foreground piece can overlap them. */
  foreground?: boolean;
}

export interface CitySiteConfig {
  moduleId: 4 | 5 | 6;
  title: string;
  helpModuleId: 54 | 55 | 56;
  certModuleId: 64 | 65 | 66;
  infoModuleId: 14;
  backModuleId: 11;
  ambient: string;
  infoOverlay: number;
  placements: CityPlacement[];
  cues: string[];
}

const park: CitySiteConfig = {
  moduleId: 4,
  title: 'Park',
  helpModuleId: 54,
  certModuleId: 64,
  infoModuleId: 14,
  backModuleId: 11,
  ambient: 'AMBNT4',
  infoOverlay: 78,
  cues: ['Lay the stone path.', 'Set out a park bench.', 'Plant a tree.'],
  placements: [
    { id: 'walk-stone-1', overlay: 31, x: 316, y: 300, w: 84, h: 62, task: 0, sfx: 'THUDSTON' },
    { id: 'park-work-truck', overlay: 3, x: 102, y: 310, w: 216, h: 125, frames: 12, task: 0, sfx: 'THUDSTON' },
    { id: 'park-bench', overlay: 24, x: 394, y: 330, w: 52, h: 43, task: 1, sfx: 'THUDSTON' },
    { id: 'park-tree', overlay: 29, x: 485, y: 228, w: 138, h: 141, task: 2, sfx: 'SPLASH' },
    { id: 'park-shrub', overlay: 51, x: 478, y: 352, w: 84, h: 62 },
    { id: 'park-fountain', overlay: 28, x: 438, y: 202, w: 104, h: 133 },
    { id: 'park-helper', overlay: 54, x: 554, y: 334, w: 52, h: 100 },
    { id: 'park-return-sign', overlay: 68, x: 18, y: 14, w: 64, h: 98 },
  ],
};

const castle: CitySiteConfig = {
  moduleId: 5,
  title: 'Castle',
  helpModuleId: 55,
  certModuleId: 65,
  infoModuleId: 14,
  backModuleId: 11,
  ambient: 'AMBNT5',
  infoOverlay: 156,
  cues: ['Move the stone blocks.', 'Hoist the castle wall.', 'Finish the castle tower.'],
  placements: [
    { id: 'castle-blocks-a', overlay: 125, x: 105, y: 340, w: 56, h: 49, task: 0, sfx: 'THUDSTON' },
    { id: 'castle-mixer', overlay: 2, x: 56, y: 208, w: 200, h: 180, frames: 24, task: 0, sfx: 'CRANE1' },
    { id: 'castle-blocks-b', overlay: 127, x: 165, y: 344, w: 56, h: 49, task: 0, sfx: 'THUDSTON' },
    { id: 'castle-wall-left', overlay: 64, x: 250, y: 246, w: 96, h: 140, task: 1, sfx: 'CRANE1' },
    { id: 'castle-wall-right', overlay: 66, x: 342, y: 234, w: 120, h: 151, task: 1, sfx: 'CRANE2' },
    { id: 'castle-tower', overlay: 140, x: 208, y: 50, w: 424, h: 402, task: 2, sfx: 'THUDSTON' },
    { id: 'castle-arch', overlay: 60, x: 302, y: 333, w: 126, h: 68 },
    { id: 'castle-crane-hook', overlay: 144, x: 158, y: 190, w: 36, h: 52 },
    { id: 'castle-return-sign', overlay: 82, x: 18, y: 14, w: 64, h: 98 },
  ],
};

const hiRise: CitySiteConfig = {
  moduleId: 6,
  title: 'Hi-Rise',
  helpModuleId: 56,
  certModuleId: 66,
  infoModuleId: 14,
  backModuleId: 11,
  ambient: 'AMBNT6',
  infoOverlay: 191,
  cues: ['Pick up a girder.', 'Lift the floor with the crane.', 'Raise the hi-rise.'],
  placements: [
    { id: 'hirise-girders-a', overlay: 64, x: 82, y: 352, w: 100, h: 103, task: 0, sfx: 'THUDMTL' },
    { id: 'hirise-crane-truck', overlay: 4, x: 68, y: 280, w: 240, h: 136, frames: 12, task: 0, sfx: 'CRANE2' },
    { id: 'hirise-girders-b', overlay: 67, x: 166, y: 350, w: 100, h: 103, task: 0, sfx: 'THUDMTL' },
    { id: 'hirise-crane', overlay: 52, x: 280, y: 80, w: 124, h: 144, task: 1, sfx: 'CRANE1' },
    { id: 'hirise-floor', overlay: 170, x: 310, y: 292, w: 224, h: 180, task: 1, sfx: 'CRANE2' },
    { id: 'hirise-building', overlay: 162, x: 248, y: 166, w: 392, h: 234, task: 2, sfx: 'THUDMTL' },
    { id: 'hirise-column', overlay: 20, x: 236, y: 287, w: 60, h: 95 },
    { id: 'hirise-return-sign', overlay: 140, x: 18, y: 14, w: 64, h: 98 },
  ],
};

export const CITY_SITE_CONFIGS: Readonly<Record<4 | 5 | 6, CitySiteConfig>> = {
  4: park,
  5: castle,
  6: hiRise,
};

export function cityOverlayPath(moduleId: number, overlay: number, frame?: number): string {
  const module = String(moduleId).padStart(2, '0');
  const index = String(overlay).padStart(3, '0');
  const suffix = frame === undefined ? '' : `_frame${String(frame).padStart(3, '0')}`;
  return `assets/overlays/module${module}/overlay_${index}${suffix}.png`;
}
