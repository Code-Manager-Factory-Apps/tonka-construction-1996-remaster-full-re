/**
 * Refshot-verified sprite placements, contour configs, and interactive
 * task definitions for the 3 wide panning sites:
 * - Module 01: Quarry (1280x480) -> Cert 61, Help 51, Info 14, Back 10
 * - Module 02: Avalanche (1920x480) -> Cert 62, Help 52, Info 14, Back 10
 * - Module 03: Desert (1908x480) -> Cert 63, Help 53, Info 14, Back 10
 */

import type { HelperIconType, ToolId } from '../scenes/SiteHud';

export interface WideSpritePlacement {
  id: string;
  overlayIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  frames: number;
  /** Optional task step ID unlocked/completed when clicked */
  taskStepId?: string;
  /** Optional preferred tool (kid-proof: still works with any tool, gives bonus cue) */
  preferredTool?: ToolId;
  /** WAV name in assets/audio/ (without .WAV) */
  sfx?: string;
  /** Whether sprite disappears or stays in final frame after interaction */
  hideOnComplete?: boolean;
  /** Z-order layer: 'prop' | 'interactive' | 'foreground' */
  layer?: 'prop' | 'interactive' | 'foreground';
  label: string;
}

export interface WideTaskStep {
  id: string;
  cue: string;
  icon: HelperIconType;
  targetX: number;
}

export interface WideVehicleConfig {
  overlayIndex: number;
  width: number;
  height: number;
  frames: number;
  startX: number;
  speedPxPerSec: number;
}

export interface WideSiteConfig {
  moduleId: 1 | 2 | 3;
  name: string;
  bgWidth: number;
  bgHeight: number;
  bgRemasterPath: string;
  bgClassicPath: string;
  ambientAudio: string;
  contUpPath: string;
  contDnPath: string;
  helpModuleId: 51 | 52 | 53;
  infoModuleId: 14;
  certModuleId: 61 | 62 | 63;
  backModuleId: 10;
  infoOverlayIndex: number;
  vehicle: WideVehicleConfig;
  initialCameraX: number;
  tasks: WideTaskStep[];
  placements: WideSpritePlacement[];
}

export interface ContourData {
  up: number[];
  dn: number[];
}

export function sampleContourMidY(
  contour: ContourData | null,
  x: number,
  fallbackY = 300
): { y: number; minY: number; maxY: number } {
  if (!contour || contour.up.length === 0 || contour.dn.length === 0) {
    return { y: fallbackY, minY: fallbackY - 40, maxY: fallbackY + 40 };
  }
  const idx = Math.max(0, Math.min(contour.up.length - 1, Math.round(x)));
  const minY = contour.up[idx] ?? fallbackY - 40;
  const maxY = contour.dn[idx] ?? fallbackY + 40;
  const clampedMin = Math.min(minY, maxY);
  const clampedMax = Math.max(minY, maxY);
  return {
    y: Math.round((clampedMin + clampedMax) * 0.5),
    minY: clampedMin,
    maxY: clampedMax,
  };
}

export function directionFrame12(dx: number, dy: number): number {
  // 12-frame directional sprite sheet: 0 = up, 3 = right, 6 = down, 9 = left
  const angleRad = Math.atan2(dy, dx);
  const deg = ((angleRad * 180) / Math.PI + 90 + 360) % 360;
  return Math.round(deg / 30) % 12;
}

export function overlayAssetPath(
  moduleId: number,
  overlayIndex: number,
  frame?: number
): string {
  const mod = `module${String(moduleId).padStart(2, '0')}`;
  const idx = String(overlayIndex).padStart(3, '0');
  if (frame !== undefined) {
    const frm = String(frame).padStart(3, '0');
    return `assets/overlays/${mod}/overlay_${idx}_frame${frm}.png`;
  }
  return `assets/overlays/${mod}/overlay_${idx}.png`;
}

export const QUARRY_SITE_CONFIG: WideSiteConfig = {
  moduleId: 1,
  name: 'Quarry',
  bgWidth: 1280,
  bgHeight: 480,
  bgRemasterPath: 'assets/backgrounds_remaster/module01_background.webp',
  bgClassicPath: 'assets/backgrounds_classic/module01_background.png',
  ambientAudio: 'AMBNT1',
  contUpPath: 'assets/data/animations/contup01.json',
  contDnPath: 'assets/data/animations/contdn01.json',
  helpModuleId: 51,
  infoModuleId: 14,
  certModuleId: 61,
  backModuleId: 10,
  infoOverlayIndex: 98,
  vehicle: {
    overlayIndex: 3, // 136x120 f=12 directional loader/dozer
    width: 136,
    height: 120,
    frames: 12,
    startX: 680,
    speedPxPerSec: 185,
  },
  initialCameraX: 320,
  tasks: [
    {
      id: 'blast_wall',
      cue: 'Click the rock wall to blast boulders!',
      icon: 'boulder',
      targetX: 1050,
    },
    {
      id: 'clear_piles',
      cue: 'Scoop up the quarry rock piles!',
      icon: 'boulder',
      targetX: 620,
    },
    {
      id: 'haul_boulders',
      cue: 'Drive boulders left to the crusher!',
      icon: 'crusher',
      targetX: 200,
    },
    {
      id: 'crush_rocks',
      cue: 'Click the rock crusher to crush the load!',
      icon: 'crusher',
      targetX: 140,
    },
  ],
  placements: [
    // Props matching refshots s9.png & s10.png
    {
      id: 'quarry_tonka_sign',
      overlayIndex: 51,
      x: 990,
      y: 162,
      width: 100,
      height: 80,
      frames: 1,
      layer: 'prop',
      label: 'Tonka Fence Sign',
    },
    {
      id: 'quarry_cone_1',
      overlayIndex: 68,
      x: 868,
      y: 124,
      width: 20,
      height: 27,
      frames: 1,
      layer: 'prop',
      label: 'Safety Cone',
    },
    {
      id: 'quarry_barrier',
      overlayIndex: 32,
      x: 954,
      y: 122,
      width: 56,
      height: 74,
      frames: 1,
      layer: 'prop',
      label: 'Safety Barrier',
    },
    {
      id: 'quarry_sign_rocks',
      overlayIndex: 75,
      x: 996,
      y: 20,
      width: 56,
      height: 74,
      frames: 1,
      layer: 'prop',
      label: 'Falling Rocks Sign',
    },
    // Interactive Step 1: Rock wall blast zone
    {
      id: 'quarry_rock_wall',
      overlayIndex: 11,
      x: 1010,
      y: 205,
      width: 200,
      height: 180,
      frames: 5,
      taskStepId: 'blast_wall',
      preferredTool: 'shovel',
      sfx: 'SFX3',
      layer: 'interactive',
      label: 'Quarry Rock Wall',
    },
    // Interactive Step 2: Rock piles (refshot s9.png)
    {
      id: 'quarry_pile_brown',
      overlayIndex: 4,
      x: 340,
      y: 350,
      width: 220,
      height: 112,
      frames: 3,
      taskStepId: 'clear_piles',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Brown Rock Pile',
    },
    {
      id: 'quarry_pile_grey',
      overlayIndex: 5,
      x: 520,
      y: 220,
      width: 144,
      height: 86,
      frames: 3,
      taskStepId: 'clear_piles',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Grey Gravel Pile',
    },
    {
      id: 'quarry_pile_red',
      overlayIndex: 6,
      x: 735,
      y: 205,
      width: 164,
      height: 82,
      frames: 3,
      taskStepId: 'clear_piles',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Red Ore Pile',
    },
    // Interactive Step 3: Loose boulder near center-left
    {
      id: 'quarry_boulder_haul',
      overlayIndex: 37,
      x: 310,
      y: 230,
      width: 200,
      height: 180,
      frames: 4,
      taskStepId: 'haul_boulders',
      preferredTool: 'cone',
      sfx: 'SFX4',
      layer: 'interactive',
      label: 'Quarry Boulders',
    },
    // Interactive Step 4: Rock Crusher Hopper (left side of 1280px bg)
    {
      id: 'quarry_crusher_hopper',
      overlayIndex: 16,
      x: 74,
      y: 215,
      width: 144,
      height: 89,
      frames: 1,
      taskStepId: 'crush_rocks',
      preferredTool: 'wrench',
      sfx: 'LOAD',
      layer: 'interactive',
      label: 'Rock Crusher Hopper',
    },
  ],
};

export const AVALANCHE_SITE_CONFIG: WideSiteConfig = {
  moduleId: 2,
  name: 'Avalanche',
  bgWidth: 1920,
  bgHeight: 480,
  bgRemasterPath: 'assets/backgrounds_remaster/module02_background.webp',
  bgClassicPath: 'assets/backgrounds_classic/module02_background.png',
  ambientAudio: 'AMBNT2',
  contUpPath: 'assets/data/animations/contup02.json',
  contDnPath: 'assets/data/animations/contdn02.json',
  helpModuleId: 52,
  infoModuleId: 14,
  certModuleId: 62,
  backModuleId: 10,
  infoOverlayIndex: 125,
  vehicle: {
    overlayIndex: 0, // 140x108 f=12 directional snowplow/dozer
    width: 140,
    height: 108,
    frames: 12,
    startX: 1480,
    speedPxPerSec: 210,
  },
  initialCameraX: 1280,
  tasks: [
    {
      id: 'drift_east',
      cue: 'Plow the east mountain pass snowdrift!',
      icon: 'snow',
      targetX: 1480,
    },
    {
      id: 'drift_center',
      cue: 'Clear the big avalanche snowdrift!',
      icon: 'snow',
      targetX: 980,
    },
    {
      id: 'drift_west',
      cue: 'Plow the west road snowbank!',
      icon: 'snow',
      targetX: 500,
    },
    {
      id: 'rescue_car',
      cue: 'Click the green car to rescue it!',
      icon: 'car',
      targetX: 185,
    },
  ],
  placements: [
    // Props along Mount Tonka road
    {
      id: 'avalanche_snowman',
      overlayIndex: 55,
      x: 1620,
      y: 280,
      width: 40,
      height: 37,
      frames: 1,
      layer: 'prop',
      label: 'Snowman',
    },
    {
      id: 'avalanche_igloo',
      overlayIndex: 88,
      x: 1710,
      y: 195,
      width: 84,
      height: 59,
      frames: 1,
      layer: 'prop',
      label: 'Igloo',
    },
    {
      id: 'avalanche_sign_slippery',
      overlayIndex: 85,
      x: 1245,
      y: 105,
      width: 56,
      height: 74,
      frames: 1,
      layer: 'prop',
      label: 'Slippery Road Sign',
    },
    {
      id: 'avalanche_sign_curve',
      overlayIndex: 86,
      x: 610,
      y: 128,
      width: 56,
      height: 74,
      frames: 1,
      layer: 'prop',
      label: 'Curve Sign',
    },
    // Interactive Step 1: East pass snowdrift
    {
      id: 'avalanche_drift_east',
      overlayIndex: 18,
      x: 1360,
      y: 235,
      width: 160,
      height: 115,
      frames: 2,
      taskStepId: 'drift_east',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'East Snowdrift',
    },
    // Interactive Step 2: Central avalanche snowdrift
    {
      id: 'avalanche_drift_center_1',
      overlayIndex: 19,
      x: 920,
      y: 165,
      width: 196,
      height: 107,
      frames: 3,
      taskStepId: 'drift_center',
      preferredTool: 'shovel',
      sfx: 'SFX3',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Center Avalanche Drift',
    },
    {
      id: 'avalanche_drift_center_2',
      overlayIndex: 20,
      x: 755,
      y: 185,
      width: 232,
      height: 116,
      frames: 2,
      taskStepId: 'drift_center',
      preferredTool: 'shovel',
      sfx: 'SFX3',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Bridge Snowbank',
    },
    // Interactive Step 3: West snowdrift
    {
      id: 'avalanche_drift_west',
      overlayIndex: 15,
      x: 420,
      y: 225,
      width: 116,
      height: 120,
      frames: 2,
      taskStepId: 'drift_west',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'West Snowbank',
    },
    // Interactive Step 4: Stranded green car (bottom-left of 1920px bg)
    {
      id: 'avalanche_stranded_car',
      overlayIndex: 42,
      x: 132,
      y: 368,
      width: 116,
      height: 80,
      frames: 1,
      taskStepId: 'rescue_car',
      preferredTool: 'flag',
      sfx: 'SFX5',
      layer: 'interactive',
      label: 'Stranded Green Car',
    },
  ],
};

export const DESERT_SITE_CONFIG: WideSiteConfig = {
  moduleId: 3,
  name: 'Desert',
  bgWidth: 1908,
  bgHeight: 480,
  bgRemasterPath: 'assets/backgrounds_remaster/module03_background.webp',
  bgClassicPath: 'assets/backgrounds_classic/module03_background.png',
  ambientAudio: 'AMBNT3',
  contUpPath: 'assets/data/animations/contup03.json',
  contDnPath: 'assets/data/animations/contdn03.json',
  helpModuleId: 53,
  infoModuleId: 14,
  certModuleId: 63,
  backModuleId: 10,
  infoOverlayIndex: 279,
  vehicle: {
    overlayIndex: 2, // 140x110 f=12 directional motor grader
    width: 140,
    height: 110,
    frames: 12,
    startX: 280,
    speedPxPerSec: 210,
  },
  initialCameraX: 0,
  tasks: [
    {
      id: 'clear_rocks',
      cue: 'Clear the boulders blocking the desert road!',
      icon: 'boulder',
      targetX: 460,
    },
    {
      id: 'grade_road',
      cue: 'Grade the desert highway!',
      icon: 'grade',
      targetX: 820,
    },
    {
      id: 'pave_road',
      cue: 'Pave and roll the asphalt highway!',
      icon: 'pave',
      targetX: 1160,
    },
    {
      id: 'build_bridge',
      cue: 'Place the canyon bridge to finish the highway!',
      icon: 'bridge',
      targetX: 1510,
    },
  ],
  placements: [
    // Props matching refshots s12.png - s16.png
    {
      id: 'desert_trailer',
      overlayIndex: 16,
      x: 248,
      y: 310,
      width: 184,
      height: 167,
      frames: 1,
      layer: 'prop',
      label: 'Site Trailer',
    },
    {
      id: 'desert_sign_speed',
      overlayIndex: 257,
      x: 175,
      y: 165,
      width: 44,
      height: 81,
      frames: 1,
      layer: 'prop',
      label: 'Speed Limit 35',
    },
    {
      id: 'desert_sign_bridge',
      overlayIndex: 260,
      x: 1315,
      y: 155,
      width: 56,
      height: 74,
      frames: 1,
      layer: 'prop',
      label: 'Bridge Ahead Sign',
    },
    {
      id: 'desert_cactus_1',
      overlayIndex: 200,
      x: 412,
      y: 188,
      width: 44,
      height: 73,
      frames: 1,
      layer: 'prop',
      label: 'Saguaro Cactus',
    },
    // Interactive Step 1: Boulders on the west highway
    {
      id: 'desert_boulder_1',
      overlayIndex: 203,
      x: 445,
      y: 235,
      width: 68,
      height: 43,
      frames: 1,
      taskStepId: 'clear_rocks',
      preferredTool: 'shovel',
      sfx: 'SFX2',
      hideOnComplete: true,
      layer: 'interactive',
      label: 'Desert Boulder',
    },
    // Interactive Step 2: Grading patches along mid-highway
    {
      id: 'desert_grade_patch',
      overlayIndex: 26,
      x: 780,
      y: 230,
      width: 76,
      height: 75,
      frames: 1,
      taskStepId: 'grade_road',
      preferredTool: 'cone',
      sfx: 'SFX4',
      layer: 'interactive',
      label: 'Roadbed Section',
    },
    // Interactive Step 3: Asphalt paving section
    {
      id: 'desert_pave_patch',
      overlayIndex: 32,
      x: 1120,
      y: 232,
      width: 84,
      height: 69,
      frames: 1,
      taskStepId: 'pave_road',
      preferredTool: 'flag',
      sfx: 'SFX6',
      layer: 'interactive',
      label: 'Asphalt Highway Section',
    },
    // Interactive Step 4: Canyon Bridge (refshot s16.png)
    {
      id: 'desert_canyon_bridge',
      overlayIndex: 178,
      x: 1388,
      y: 226,
      width: 200,
      height: 121,
      frames: 1,
      taskStepId: 'build_bridge',
      preferredTool: 'wrench',
      sfx: 'LOAD',
      layer: 'interactive',
      label: 'Canyon Bridge',
    },
  ],
};
