/** Refshot-sized placements for the 1996 help boards and award screens. */
export interface HelpBoardPlacement {
  moduleId: number;
  /** The four animated overlays, in top-left, top-right, bottom-left, bottom-right order. */
  panelOverlays: readonly [number, number, number, number];
  /** Printed caption overlays, ordered to match the four panels. */
  captionOverlays: readonly [number, number, number, number];
}

export interface CertificatePlacement {
  moduleId: 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68;
  title: string;
  /** Center of the unprinted name area in the certificate art. */
  nameX: number;
  nameY: number;
  maxNameWidth: number;
  /** Center of the small date line directly below the name. */
  dateX: number;
  dateY: number;
  printX: number;
  printY: number;
  printW: number;
  printH: number;
  continueModuleId: number;
}

const board = (
  moduleId: number,
  panelOverlays: [number, number, number, number],
  captionOverlays: [number, number, number, number]
): HelpBoardPlacement => ({ moduleId, panelOverlays, captionOverlays });

export const HELP_BOARD_PLACEMENTS: Readonly<Record<number, HelpBoardPlacement>> = {
  51: board(51, [8, 9, 10, 11], [4, 5, 6, 7]),
  52: board(52, [16, 17, 18, 19], [8, 9, 10, 11]),
  53: board(53, [16, 17, 18, 19], [8, 9, 10, 11]),
  54: board(54, [8, 9, 10, 11], [4, 5, 6, 7]),
  55: board(55, [24, 25, 26, 27], [12, 13, 14, 15]),
  56: board(56, [32, 33, 34, 35], [16, 17, 18, 19]),
  57: board(57, [8, 9, 10, 11], [4, 5, 6, 7]),
  58: board(58, [8, 9, 10, 11], [4, 5, 6, 7]),
  59: board(59, [8, 9, 10, 11], [4, 5, 6, 7]),
};

export const HELP_PANEL_RECTS = [
  { x: 128, y: 100, w: 156, h: 115 },
  { x: 350, y: 100, w: 158, h: 115 },
  { x: 128, y: 264, w: 158, h: 115 },
  { x: 350, y: 264, w: 158, h: 115 },
] as const;

export const CERTIFICATE_PLACEMENTS: Readonly<Record<number, CertificatePlacement>> = {
  61: { moduleId: 61, title: 'Quarry Master', nameX: 320, nameY: 385, maxNameWidth: 350, dateX: 320, dateY: 409, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 1 },
  62: { moduleId: 62, title: 'Mount Tonka Rescue Team', nameX: 432, nameY: 112, maxNameWidth: 310, dateX: 432, dateY: 135, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 2 },
  63: { moduleId: 63, title: 'Master Road Builder', nameX: 320, nameY: 224, maxNameWidth: 350, dateX: 320, dateY: 249, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 3 },
  64: { moduleId: 64, title: 'TonkaCity Park Dedication', nameX: 320, nameY: 211, maxNameWidth: 360, dateX: 320, dateY: 234, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 4 },
  65: { moduleId: 65, title: 'Master Stonemason', nameX: 320, nameY: 57, maxNameWidth: 320, dateX: 320, dateY: 80, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 5 },
  66: { moduleId: 66, title: 'Construction Engineer', nameX: 335, nameY: 211, maxNameWidth: 390, dateX: 335, dateY: 237, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 6 },
  67: { moduleId: 67, title: 'Master Tonka Mechanic', nameX: 320, nameY: 184, maxNameWidth: 300, dateX: 320, dateY: 207, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 12 },
  68: { moduleId: 68, title: 'Master Builder', nameX: 320, nameY: 266, maxNameWidth: 310, dateX: 320, dateY: 292, printX: 430, printY: 404, printW: 82, printH: 53, continueModuleId: 10 },
};

export function helpBackgroundPath(moduleId: number, pixelMode: 'classic' | 'remaster'): string {
  return `assets/backgrounds_${pixelMode}/module${String(moduleId).padStart(2, '0')}_background.${pixelMode === 'classic' ? 'png' : 'webp'}`;
}

export function overlayPath(moduleId: number, overlayIndex: number, frame?: number): string {
  const mod = `module${String(moduleId).padStart(2, '0')}`;
  const idx = String(overlayIndex).padStart(3, '0');
  return frame === undefined
    ? `assets/overlays/${mod}/overlay_${idx}.png`
    : `assets/overlays/${mod}/overlay_${idx}_frame${String(frame).padStart(3, '0')}.png`;
}
