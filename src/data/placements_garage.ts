/**
 * Refshot-verified sprite placement tables for:
 * - Garage bays: 07 (Monster Truck), 08 (Dozer), 09 (Grader)
 * - Interior/road drive screens: 71 (Monster), 81 (Dozer), 91 (Grader)
 *
 * Coordinates are in 640x480 logical screen space, reconstructed by
 * compositing against refshots/s5.png, s6.png, s7.png and the original
 * 1996 module backgrounds (NEVER using raw module JSON cx,cy values).
 */

import type { ModuleId, SiteId } from '../state/saveSchema';

export type GarageBayModuleId = 7 | 8 | 9;
export type DriveModuleId = 71 | 81 | 91;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface OverlayPlacement {
  /** Overlay index in public/assets/overlays/moduleXX/. */
  index: number;
  /** Top-left X in 640x480 logical space. */
  x: number;
  /** Top-left Y in 640x480 logical space. */
  y: number;
  /** Width in pixels. */
  w: number;
  /** Height in pixels. */
  h: number;
  /** Number of animation/color frames (1 = single static PNG). */
  frames: number;
  /** Optional navigation target module when clicked. */
  navModule?: ModuleId;
  /** Human-readable role for debugging & SPEC.md. */
  label: string;
}

export interface RepairPartPlacement {
  /** Unique part key within the bay. */
  id: 'tires' | 'rollbar' | 'bullbar' | 'tracks' | 'blade' | 'cab';
  /** Human-readable label. */
  label: string;
  /** Overlay index for the full installed part on the vehicle. */
  installedOverlay: OverlayPlacement;
  /** Overlay index for the miniature part icon sitting in the wooden tray. */
  trayIconOverlay: OverlayPlacement;
  /** Target drop/click hotspot on the vehicle chassis. */
  targetRect: Rect;
}

export interface BoltPlacement {
  id: string;
  overlay: OverlayPlacement;
}

export interface GarageBayConfig {
  moduleId: GarageBayModuleId;
  siteId: SiteId;
  vehicleName: string;
  helpModuleId: 57 | 58 | 59;
  infoModuleId: 14;
  garageHubModuleId: 12;
  driveModuleId: DriveModuleId;
  /** Yellow U-turn diamond arrow returning to Garage Hub 12. */
  backArrow: OverlayPlacement;
  /** Cellphone button -> Help 57/58/59. */
  helpButton: OverlayPlacement;
  /** Clipboard button -> Vehicle Info 14. */
  infoButton: OverlayPlacement;
  /** Tonka key button -> Drive screen 71/81/91 (unlocked after repairs). */
  driveKeyButton: OverlayPlacement;
  /** Wooden parts tray at bottom-left (assembly phase). */
  partsTray: OverlayPlacement;
  /** Paint manifold pipe bar at bottom-left (paint/drive phase). */
  paintManifold: OverlayPlacement;
  /** 6 paint canisters (red, orange, yellow, green, blue, purple). */
  paintCanisters: readonly OverlayPlacement[];
  /** Soap bucket (reset paint / wash). */
  soapBucket: OverlayPlacement;
  /** Spray paint cursor overlay. */
  sprayCursor: OverlayPlacement;
  /** Pneumatic wrench cursor overlay. */
  wrenchCursor: OverlayPlacement;
  /** Static chassis/base overlays always drawn under paintable layers. */
  baseLayers: readonly OverlayPlacement[];
  /** Paintable body/rim layers (8 frames: 0=yellow, 1=red, 2=orange, 3=green/alt, ...). */
  paintableLayers: readonly OverlayPlacement[];
  /** Interactive repair parts that must be installed from the tray. */
  repairParts: readonly RepairPartPlacement[];
  /** Bolts that must be tightened with the wrench to complete the bay. */
  bolts: readonly BoltPlacement[];
}

const SHARED_PAINT_MANIFOLD: OverlayPlacement = {
  index: 0,
  x: 0,
  y: 442,
  w: 364,
  h: 38,
  frames: 1,
  label: 'Paint manifold pipe bar',
};

const SHARED_PAINT_CANISTERS: readonly OverlayPlacement[] = [
  { index: 2, x: 61, y: 371, w: 32, h: 71, frames: 1, label: 'Red paint canister' },
  { index: 3, x: 115, y: 371, w: 32, h: 71, frames: 1, label: 'Orange paint canister' },
  { index: 4, x: 167, y: 371, w: 32, h: 71, frames: 1, label: 'Yellow paint canister' },
  { index: 5, x: 221, y: 371, w: 32, h: 71, frames: 1, label: 'Green paint canister' },
  { index: 6, x: 274, y: 371, w: 32, h: 71, frames: 1, label: 'Blue paint canister' },
  { index: 7, x: 328, y: 371, w: 32, h: 71, frames: 1, label: 'Purple paint canister' },
];

const SHARED_SPRAY_CURSOR: OverlayPlacement = {
  index: 8,
  x: 0,
  y: 0,
  w: 56,
  h: 65,
  frames: 2,
  label: 'Spray paint can cursor',
};

const SHARED_WRENCH_CURSOR: OverlayPlacement = {
  index: 9,
  x: 0,
  y: 0,
  w: 48,
  h: 64,
  frames: 2,
  label: 'Pneumatic impact wrench cursor',
};

export const GARAGE_BAY_CONFIGS: Readonly<Record<GarageBayModuleId, GarageBayConfig>> = {
  7: {
    moduleId: 7,
    siteId: 7,
    vehicleName: 'Monster Truck',
    helpModuleId: 57,
    infoModuleId: 14,
    garageHubModuleId: 12,
    driveModuleId: 71,
    backArrow: { index: 1, x: 571, y: 79, w: 56, h: 54, frames: 1, navModule: 12, label: 'Back to Garage 12' },
    helpButton: { index: 68, x: 598, y: 402, w: 40, h: 78, frames: 2, navModule: 57, label: 'Help 57 cellphone' },
    infoButton: { index: 69, x: 520, y: 407, w: 76, h: 72, frames: 1, navModule: 14, label: 'Vehicle Info 14 clipboard' },
    driveKeyButton: { index: 48, x: 435, y: 407, w: 76, h: 72, frames: 1, navModule: 71, label: 'Tonka Key -> Drive 71' },
    partsTray: { index: 13, x: 0, y: 371, w: 516, h: 109, frames: 1, label: 'Wooden parts tray' },
    paintManifold: SHARED_PAINT_MANIFOLD,
    paintCanisters: SHARED_PAINT_CANISTERS,
    soapBucket: { index: 67, x: 0, y: 378, w: 56, h: 64, frames: 1, label: 'Soap bucket' },
    sprayCursor: SHARED_SPRAY_CURSOR,
    wrenchCursor: SHARED_WRENCH_CURSOR,
    baseLayers: [
      { index: 12, x: 112, y: 1, w: 460, h: 269, frames: 1, label: 'Monster Truck chassis on lift' },
    ],
    paintableLayers: [
      { index: 10, x: 135, y: 12, w: 348, h: 171, frames: 8, label: 'Monster Truck cab & hood' },
      { index: 11, x: 467, y: 84, w: 88, h: 89, frames: 8, label: 'Monster Truck rear bed' },
      { index: 16, x: 175, y: 210, w: 416, h: 96, frames: 8, label: 'Monster Truck wheel rims' },
    ],
    repairParts: [
      {
        id: 'tires',
        label: 'Monster Tires',
        installedOverlay: { index: 14, x: 73, y: 133, w: 524, h: 242, frames: 8, label: 'Monster Truck giant tires' },
        trayIconOverlay: { index: 15, x: 20, y: 380, w: 80, h: 39, frames: 1, label: 'Monster tires tray icon' },
        targetRect: { x: 80, y: 150, w: 490, h: 210 },
      },
      {
        id: 'rollbar',
        label: 'Roll Bar',
        installedOverlay: { index: 18, x: 342, y: 34, w: 180, h: 88, frames: 8, label: 'Monster Truck roll bar' },
        trayIconOverlay: { index: 19, x: 120, y: 385, w: 64, h: 36, frames: 1, label: 'Roll bar tray icon' },
        targetRect: { x: 340, y: 30, w: 185, h: 95 },
      },
      {
        id: 'bullbar',
        label: 'Front Grille Guard',
        installedOverlay: { index: 20, x: 100, y: 35, w: 276, h: 154, frames: 8, label: 'Monster Truck bullbar' },
        trayIconOverlay: { index: 21, x: 36, y: 423, w: 64, h: 46, frames: 1, label: 'Bullbar tray icon' },
        targetRect: { x: 100, y: 35, w: 276, h: 154 },
      },
    ],
    bolts: [
      { id: 'front-hub-1', overlay: { index: 22, x: 426, y: 230, w: 20, h: 16, frames: 2, label: 'Front hub bolt 1' } },
      { id: 'front-hub-2', overlay: { index: 23, x: 444, y: 244, w: 20, h: 16, frames: 2, label: 'Front hub bolt 2' } },
      { id: 'front-hub-3', overlay: { index: 24, x: 442, y: 266, w: 20, h: 16, frames: 2, label: 'Front hub bolt 3' } },
      { id: 'front-hub-4', overlay: { index: 25, x: 422, y: 276, w: 20, h: 16, frames: 2, label: 'Front hub bolt 4' } },
      { id: 'rear-hub-1', overlay: { index: 26, x: 560, y: 222, w: 20, h: 16, frames: 2, label: 'Rear hub bolt 1' } },
      { id: 'rear-hub-2', overlay: { index: 27, x: 572, y: 242, w: 20, h: 16, frames: 2, label: 'Rear hub bolt 2' } },
      { id: 'rear-hub-3', overlay: { index: 28, x: 562, y: 262, w: 20, h: 16, frames: 2, label: 'Rear hub bolt 3' } },
      { id: 'bullbar-1', overlay: { index: 29, x: 176, y: 158, w: 20, h: 16, frames: 2, label: 'Bullbar bolt 1' } },
      { id: 'bullbar-2', overlay: { index: 30, x: 252, y: 158, w: 20, h: 16, frames: 2, label: 'Bullbar bolt 2' } },
    ],
  },

  8: {
    moduleId: 8,
    siteId: 8,
    vehicleName: 'Dozer',
    helpModuleId: 58,
    infoModuleId: 14,
    garageHubModuleId: 12,
    driveModuleId: 81,
    backArrow: { index: 1, x: 561, y: 85, w: 56, h: 53, frames: 1, navModule: 12, label: 'Back to Garage 12' },
    helpButton: { index: 58, x: 598, y: 402, w: 40, h: 78, frames: 2, navModule: 58, label: 'Help 58 cellphone' },
    infoButton: { index: 59, x: 520, y: 407, w: 76, h: 72, frames: 1, navModule: 14, label: 'Vehicle Info 14 clipboard' },
    driveKeyButton: { index: 38, x: 435, y: 407, w: 76, h: 72, frames: 1, navModule: 81, label: 'Tonka Key -> Drive 81' },
    partsTray: { index: 14, x: 0, y: 371, w: 516, h: 109, frames: 1, label: 'Wooden parts tray' },
    paintManifold: SHARED_PAINT_MANIFOLD,
    paintCanisters: SHARED_PAINT_CANISTERS,
    soapBucket: { index: 57, x: 0, y: 378, w: 56, h: 64, frames: 1, label: 'Soap bucket' },
    sprayCursor: SHARED_SPRAY_CURSOR,
    wrenchCursor: SHARED_WRENCH_CURSOR,
    baseLayers: [
      { index: 11, x: 320, y: 108, w: 192, h: 160, frames: 8, label: 'Dozer engine & radiator grille' },
    ],
    paintableLayers: [
      { index: 10, x: 170, y: 95, w: 372, h: 216, frames: 8, label: 'Dozer main body & sprockets' },
      { index: 12, x: 272, y: 62, w: 224, h: 194, frames: 8, label: 'Dozer ROPS roll cage' },
    ],
    repairParts: [
      {
        id: 'tracks',
        label: 'Caterpillar Tracks',
        installedOverlay: { index: 19, x: 152, y: 202, w: 388, h: 144, frames: 8, label: 'Dozer crawler tracks' },
        trayIconOverlay: { index: 20, x: 24, y: 388, w: 80, h: 36, frames: 1, label: 'Tracks tray icon' },
        targetRect: { x: 152, y: 202, w: 388, h: 144 },
      },
      {
        id: 'blade',
        label: 'Dozer Blade',
        installedOverlay: { index: 15, x: 58, y: 92, w: 268, h: 274, frames: 8, label: 'Dozer front blade' },
        trayIconOverlay: { index: 16, x: 132, y: 380, w: 88, h: 62, frames: 1, label: 'Dozer blade tray icon' },
        targetRect: { x: 58, y: 92, w: 268, h: 274 },
      },
      {
        id: 'cab',
        label: 'Fender Trim',
        installedOverlay: { index: 17, x: 185, y: 185, w: 300, h: 107, frames: 8, label: 'Dozer side fender trim' },
        trayIconOverlay: { index: 18, x: 250, y: 396, w: 64, h: 27, frames: 1, label: 'Fender trim tray icon' },
        targetRect: { x: 185, y: 185, w: 300, h: 107 },
      },
    ],
    bolts: [
      { id: 'blade-pivot-1', overlay: { index: 33, x: 208, y: 235, w: 32, h: 25, frames: 2, label: 'Blade pivot bolt' } },
      { id: 'track-bolt-1', overlay: { index: 34, x: 272, y: 296, w: 20, h: 16, frames: 2, label: 'Track roller bolt 1' } },
      { id: 'track-bolt-2', overlay: { index: 35, x: 342, y: 296, w: 20, h: 16, frames: 2, label: 'Track roller bolt 2' } },
      { id: 'track-bolt-3', overlay: { index: 36, x: 412, y: 274, w: 20, h: 16, frames: 2, label: 'Sprocket hub bolt' } },
      { id: 'rops-bolt-1', overlay: { index: 37, x: 312, y: 168, w: 20, h: 16, frames: 2, label: 'ROPS mount bolt' } },
    ],
  },

  9: {
    moduleId: 9,
    siteId: 9,
    vehicleName: 'Grader',
    helpModuleId: 59,
    infoModuleId: 14,
    garageHubModuleId: 12,
    driveModuleId: 91,
    backArrow: { index: 1, x: 543, y: 124, w: 56, h: 54, frames: 1, navModule: 12, label: 'Back to Garage 12' },
    helpButton: { index: 59, x: 598, y: 402, w: 40, h: 78, frames: 2, navModule: 59, label: 'Help 59 cellphone' },
    infoButton: { index: 60, x: 520, y: 407, w: 76, h: 72, frames: 1, navModule: 14, label: 'Vehicle Info 14 clipboard' },
    driveKeyButton: { index: 40, x: 435, y: 407, w: 76, h: 72, frames: 1, navModule: 91, label: 'Tonka Key -> Drive 91' },
    partsTray: { index: 14, x: 0, y: 371, w: 516, h: 109, frames: 1, label: 'Wooden parts tray' },
    paintManifold: SHARED_PAINT_MANIFOLD,
    paintCanisters: SHARED_PAINT_CANISTERS,
    soapBucket: { index: 58, x: 0, y: 378, w: 56, h: 64, frames: 1, label: 'Soap bucket' },
    sprayCursor: SHARED_SPRAY_CURSOR,
    wrenchCursor: SHARED_WRENCH_CURSOR,
    baseLayers: [
      { index: 13, x: 120, y: 125, w: 460, h: 91, frames: 1, label: 'Grader hydraulic lines' },
    ],
    paintableLayers: [
      { index: 10, x: 115, y: 128, w: 412, h: 130, frames: 8, label: 'Grader main gooseneck frame' },
      { index: 12, x: 118, y: 225, w: 244, h: 58, frames: 8, label: 'Grader front wheel rims' },
    ],
    repairParts: [
      {
        id: 'tires',
        label: 'Grader Tires',
        installedOverlay: { index: 11, x: 110, y: 185, w: 320, h: 139, frames: 8, label: 'Grader heavy tires' },
        trayIconOverlay: { index: 22, x: 26, y: 386, w: 64, h: 40, frames: 1, label: 'Grader tires tray icon' },
        targetRect: { x: 110, y: 185, w: 320, h: 139 },
      },
      {
        id: 'cab',
        label: 'Operator Cab',
        installedOverlay: { index: 15, x: 332, y: 74, w: 200, h: 117, frames: 8, label: 'Grader operator cab' },
        trayIconOverlay: { index: 16, x: 126, y: 384, w: 72, h: 49, frames: 1, label: 'Cab tray icon' },
        targetRect: { x: 332, y: 74, w: 200, h: 117 },
      },
      {
        id: 'blade',
        label: 'Moldboard Blade',
        installedOverlay: { index: 19, x: 178, y: 175, w: 164, h: 114, frames: 8, label: 'Grader moldboard blade' },
        trayIconOverlay: { index: 20, x: 230, y: 380, w: 76, h: 61, frames: 1, label: 'Grader blade tray icon' },
        targetRect: { x: 178, y: 175, w: 164, h: 114 },
      },
    ],
    bolts: [
      { id: 'front-axle-bolt', overlay: { index: 24, x: 162, y: 244, w: 20, h: 16, frames: 2, label: 'Front wheel hub bolt' } },
      { id: 'blade-mount-bolt', overlay: { index: 25, x: 242, y: 210, w: 20, h: 16, frames: 2, label: 'Moldboard pivot bolt' } },
      { id: 'rear-tandem-1', overlay: { index: 26, x: 292, y: 246, w: 20, h: 16, frames: 2, label: 'Rear tandem bolt 1' } },
      { id: 'rear-tandem-2', overlay: { index: 27, x: 392, y: 246, w: 20, h: 16, frames: 2, label: 'Rear tandem bolt 2' } },
    ],
  },
};

export interface DriveScreenConfig {
  moduleId: DriveModuleId;
  returnBayModuleId: GarageBayModuleId;
  vehicleName: string;
  /** Full-screen 640x480 dashboard/interior overlay (overlay_000_frame000/001). */
  dashboardOverlay: OverlayPlacement;
  /** Yellow U-turn diamond hotspot baked into the background. */
  backArrowRect: Rect;
  /** Steering wheel / controls hotspot for left/right steering. */
  steerLeftRect: Rect;
  steerRightRect: Rect;
  /** Forward drive / throttle pedal or lever hotspot. */
  driveForwardRect: Rect;
  /** Horn hotspot (steering wheel center or overhead horn pull). */
  hornRect: Rect;
  /** Optional vehicle-specific interactive overlays (e.g. steering wheel, horn pull, start/stop). */
  extraOverlays: readonly OverlayPlacement[];
  /** Cellphone help hotspot if present. */
  helpOverlay?: OverlayPlacement & { navModule: 57 | 58 | 59 };
  /** Yellow diamond steering arrow positions (classic 1996 diamond buttons). */
  diamondArrows: {
    left: Rect;
    forward: Rect;
    right: Rect;
  };
}

export const DRIVE_SCREEN_CONFIGS: Readonly<Record<DriveModuleId, DriveScreenConfig>> = {
  71: {
    moduleId: 71,
    returnBayModuleId: 7,
    vehicleName: 'Monster Truck',
    dashboardOverlay: { index: 0, x: 0, y: 0, w: 640, h: 480, frames: 2, label: 'Monster Truck cab interior' },
    backArrowRect: { x: 4, y: 73, w: 54, h: 54 },
    steerLeftRect: { x: 158, y: 150, w: 80, h: 145 },
    steerRightRect: { x: 242, y: 150, w: 80, h: 145 },
    driveForwardRect: { x: 245, y: 318, w: 50, h: 65 },
    hornRect: { x: 202, y: 198, w: 74, h: 44 },
    extraOverlays: [
      { index: 14, x: 203, y: 152, w: 72, h: 159, frames: 1, label: 'Steering wheel center' },
    ],
    diamondArrows: {
      left: { x: 82, y: 208, w: 48, h: 48 },
      forward: { x: 296, y: 90, w: 48, h: 48 },
      right: { x: 510, y: 208, w: 48, h: 48 },
    },
  },
  81: {
    moduleId: 81,
    returnBayModuleId: 8,
    vehicleName: 'Dozer',
    dashboardOverlay: { index: 0, x: 0, y: 0, w: 640, h: 480, frames: 2, label: 'Dozer cab interior' },
    backArrowRect: { x: 4, y: 73, w: 54, h: 54 },
    steerLeftRect: { x: 130, y: 280, w: 95, h: 110 },
    steerRightRect: { x: 415, y: 280, w: 95, h: 110 },
    driveForwardRect: { x: 255, y: 270, w: 130, h: 90 },
    hornRect: { x: 234, y: 60, w: 172, h: 56 },
    extraOverlays: [
      { index: 18, x: 234, y: 60, w: 172, h: 56, frames: 1, label: 'Overhead horn pull handle' },
      { index: 14, x: 308, y: 292, w: 24, h: 41, frames: 2, label: 'Ignition start/stop buttons' },
    ],
    diamondArrows: {
      left: { x: 82, y: 208, w: 48, h: 48 },
      forward: { x: 296, y: 90, w: 48, h: 48 },
      right: { x: 510, y: 208, w: 48, h: 48 },
    },
  },
  91: {
    moduleId: 91,
    returnBayModuleId: 9,
    vehicleName: 'Grader',
    dashboardOverlay: { index: 0, x: 0, y: 0, w: 640, h: 480, frames: 2, label: 'Grader cab interior' },
    backArrowRect: { x: 2, y: 296, w: 54, h: 54 },
    steerLeftRect: { x: 220, y: 205, w: 95, h: 185 },
    steerRightRect: { x: 325, y: 205, w: 95, h: 185 },
    driveForwardRect: { x: 270, y: 120, w: 100, h: 80 },
    hornRect: { x: 285, y: 265, w: 70, h: 60 },
    extraOverlays: [
      { index: 41, x: 220, y: 202, w: 200, h: 189, frames: 1, label: 'Grader steering wheel' },
    ],
    diamondArrows: {
      left: { x: 82, y: 208, w: 48, h: 48 },
      forward: { x: 296, y: 90, w: 48, h: 48 },
      right: { x: 510, y: 208, w: 48, h: 48 },
    },
  },
};
