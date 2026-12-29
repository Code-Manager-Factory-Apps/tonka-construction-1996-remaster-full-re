/**
 * Authentic 1996 Tonka Construction CD-ROM audio mapping.
 *
 * Maps every game module (01-16, 51-59, 61-68, 71/81/91, plus title) to its
 * real extracted AMBNT<module>.WAV loop, and maps UI/action sound cues to
 * bundled snds/*.WAV files when present or deterministic real CD SFX1-7.WAV /
 * LOAD.WAV fallbacks. Never synthesizes or invents audio.
 */

export type SoundCue =
  | 'click'
  | 'btnClick1'
  | 'btnClick2'
  | 'btnClick3'
  | 'pageOpen'
  | 'pageTurn'
  | 'horn'
  | 'wrench'
  | 'wrench2'
  | 'crane'
  | 'crane1'
  | 'crane2'
  | 'boulderThud'
  | 'thudStone'
  | 'thudMetal'
  | 'cement'
  | 'timeclock'
  | 'victory'
  | 'blade'
  | 'driveOn'
  | 'driveOff'
  | 'helicopter'
  | 'latch'
  | 'lever'
  | 'splash'
  | 'spray'
  | 'truckPart'
  | 'wait'
  | 'wrongPart'
  | 'cellphone'
  | 'load';

export interface SoundCueEntry {
  /** Original 1996 CD snds/ filename when extracted from the full CD. */
  sndsFile?: string;
  /** Deterministic real 1996 CD WAV fallback bundled in audio/. */
  fallbackFile: string;
  /** Default relative playback gain (0..1). */
  volume: number;
}

/**
 * Exact set of real 1996 CD WAV files bundled in public/assets/audio/.
 * Checking against this set prevents 404 requests for optional snds/*.WAV files.
 */
export const BUNDLED_AUDIO_FILES: ReadonlySet<string> = new Set([
  'AMBNT1.WAV',
  'AMBNT2.WAV',
  'AMBNT3.WAV',
  'AMBNT4.WAV',
  'AMBNT5.WAV',
  'AMBNT6.WAV',
  'AMBNT7.WAV',
  'AMBNT8.WAV',
  'AMBNT9.WAV',
  'AMBNT10.WAV',
  'AMBNT11.WAV',
  'AMBNT12.WAV',
  'AMBNT13.WAV',
  'AMBNT14.WAV',
  'AMBNT51.WAV',
  'AMBNT52.WAV',
  'AMBNT53.WAV',
  'AMBNT54.WAV',
  'AMBNT55.WAV',
  'AMBNT56.WAV',
  'AMBNT57.WAV',
  'AMBNT58.WAV',
  'AMBNT59.WAV',
  'AMBNT61.WAV',
  'AMBNT62.WAV',
  'AMBNT63.WAV',
  'AMBNT64.WAV',
  'AMBNT65.WAV',
  'AMBNT66.WAV',
  'AMBNT68.WAV',
  'LOAD.WAV',
  'SFX1.WAV',
  'SFX2.WAV',
  'SFX3.WAV',
  'SFX4.WAV',
  'SFX5.WAV',
  'SFX6.WAV',
  'SFX7.WAV',
]);

/**
 * Per-module ambient WAV loop table for all 36 modules + title.
 * Modules without a dedicated AMBNT file on the CD reuse their nearest hub
 * ambient (15 -> AMBNT13, 16 -> AMBNT11, 67 -> AMBNT12, 71/81/91 -> AMBNT7/8/9).
 */
export const MODULE_AMBIENT_MAP: Readonly<Record<string, string>> = {
  title: 'AMBNT10.WAV',
  '00': 'AMBNT10.WAV',
  '01': 'AMBNT1.WAV',
  '02': 'AMBNT2.WAV',
  '03': 'AMBNT3.WAV',
  '04': 'AMBNT4.WAV',
  '05': 'AMBNT5.WAV',
  '06': 'AMBNT6.WAV',
  '07': 'AMBNT7.WAV',
  '08': 'AMBNT8.WAV',
  '09': 'AMBNT9.WAV',
  '10': 'AMBNT10.WAV',
  '11': 'AMBNT11.WAV',
  '12': 'AMBNT12.WAV',
  '13': 'AMBNT13.WAV',
  '14': 'AMBNT14.WAV',
  '15': 'AMBNT13.WAV',
  '16': 'AMBNT11.WAV',
  '51': 'AMBNT51.WAV',
  '52': 'AMBNT52.WAV',
  '53': 'AMBNT53.WAV',
  '54': 'AMBNT54.WAV',
  '55': 'AMBNT55.WAV',
  '56': 'AMBNT56.WAV',
  '57': 'AMBNT57.WAV',
  '58': 'AMBNT58.WAV',
  '59': 'AMBNT59.WAV',
  '61': 'AMBNT61.WAV',
  '62': 'AMBNT62.WAV',
  '63': 'AMBNT63.WAV',
  '64': 'AMBNT64.WAV',
  '65': 'AMBNT65.WAV',
  '66': 'AMBNT66.WAV',
  '67': 'AMBNT12.WAV',
  '68': 'AMBNT68.WAV',
  '71': 'AMBNT7.WAV',
  '81': 'AMBNT8.WAV',
  '91': 'AMBNT9.WAV',
};

/**
 * UI and gameplay action cues mapped to snds/*.WAV (if bundled) and
 * deterministic real 1996 CD SFX1-7.WAV / LOAD.WAV fallbacks.
 */
export const SOUND_CUE_MAP: Readonly<Record<SoundCue, SoundCueEntry>> = {
  click: { sndsFile: 'snds/BTNCLIK1.WAV', fallbackFile: 'SFX1.WAV', volume: 0.75 },
  btnClick1: { sndsFile: 'snds/BTNCLIK1.WAV', fallbackFile: 'SFX1.WAV', volume: 0.75 },
  btnClick2: { sndsFile: 'snds/BTNCLIK2.WAV', fallbackFile: 'SFX2.WAV', volume: 0.75 },
  btnClick3: { sndsFile: 'snds/BTNCLIK3.WAV', fallbackFile: 'SFX3.WAV', volume: 0.75 },
  pageOpen: { sndsFile: 'snds/PAGEOPEN.WAV', fallbackFile: 'LOAD.WAV', volume: 0.8 },
  pageTurn: { sndsFile: 'snds/PAGETURN.WAV', fallbackFile: 'SFX1.WAV', volume: 0.8 },
  horn: { sndsFile: 'snds/HORN.WAV', fallbackFile: 'SFX4.WAV', volume: 0.85 },
  wrench: { sndsFile: 'snds/WRENCH.WAV', fallbackFile: 'SFX2.WAV', volume: 0.85 },
  wrench2: { sndsFile: 'snds/WRENCH2.WAV', fallbackFile: 'SFX3.WAV', volume: 0.85 },
  crane: { sndsFile: 'snds/CRANE1.WAV', fallbackFile: 'SFX5.WAV', volume: 0.85 },
  crane1: { sndsFile: 'snds/CRANE1.WAV', fallbackFile: 'SFX5.WAV', volume: 0.85 },
  crane2: { sndsFile: 'snds/CRANE2.WAV', fallbackFile: 'SFX6.WAV', volume: 0.85 },
  boulderThud: { sndsFile: 'snds/THUDSTON.WAV', fallbackFile: 'SFX5.WAV', volume: 0.9 },
  thudStone: { sndsFile: 'snds/THUDSTON.WAV', fallbackFile: 'SFX5.WAV', volume: 0.9 },
  thudMetal: { sndsFile: 'snds/THUDMTL.WAV', fallbackFile: 'SFX5.WAV', volume: 0.9 },
  cement: { sndsFile: 'snds/CEMENT.WAV', fallbackFile: 'SFX6.WAV', volume: 0.85 },
  timeclock: { sndsFile: 'snds/TIMECLOK.WAV', fallbackFile: 'SFX3.WAV', volume: 0.85 },
  victory: { fallbackFile: 'SFX7.WAV', volume: 0.9 },
  blade: { sndsFile: 'snds/BLADE.WAV', fallbackFile: 'SFX5.WAV', volume: 0.85 },
  driveOn: { sndsFile: 'snds/DRIVEON1.WAV', fallbackFile: 'SFX4.WAV', volume: 0.85 },
  driveOff: { sndsFile: 'snds/DRVOFF1.WAV', fallbackFile: 'SFX4.WAV', volume: 0.85 },
  helicopter: { sndsFile: 'snds/HLICPTR.WAV', fallbackFile: 'SFX7.WAV', volume: 0.85 },
  latch: { sndsFile: 'snds/LATCH.WAV', fallbackFile: 'SFX2.WAV', volume: 0.8 },
  lever: { sndsFile: 'snds/LEVER.WAV', fallbackFile: 'SFX2.WAV', volume: 0.8 },
  splash: { sndsFile: 'snds/SPLASH.WAV', fallbackFile: 'SFX6.WAV', volume: 0.85 },
  spray: { sndsFile: 'snds/SPRAY.WAV', fallbackFile: 'SFX6.WAV', volume: 0.85 },
  truckPart: { sndsFile: 'snds/TRKPART.WAV', fallbackFile: 'SFX3.WAV', volume: 0.85 },
  wait: { sndsFile: 'snds/WAITSND.WAV', fallbackFile: 'LOAD.WAV', volume: 0.75 },
  wrongPart: { sndsFile: 'snds/WRNGPART.WAV', fallbackFile: 'SFX1.WAV', volume: 0.8 },
  cellphone: { sndsFile: 'snds/CELLPHON.WAV', fallbackFile: 'SFX3.WAV', volume: 0.85 },
  load: { fallbackFile: 'LOAD.WAV', volume: 0.8 },
};

/** Normalize module IDs such as 1, '1', '01', or 'module01' into '01'. */
export function normalizeModuleId(moduleId: string | number): string {
  const raw = String(moduleId).trim().toLowerCase();
  if (raw === 'title') {
    return 'title';
  }
  const stripped = raw.replace(/^module/, '');
  if (/^\d+$/.test(stripped)) {
    return stripped.padStart(2, '0');
  }
  return raw;
}

/** Return the bundled WAV filename for a module's ambient loop, or null if unknown. */
export function getAmbientFileForModule(moduleId: string | number): string | null {
  const key = normalizeModuleId(moduleId);
  return MODULE_AMBIENT_MAP[key] ?? null;
}

/**
 * Resolve a sound cue to a relative asset URL (e.g. `assets/audio/SFX1.WAV`).
 * Uses snds/*.WAV only when present in the bundled file set to avoid 404s.
 */
export function resolveCuePath(
  cue: SoundCue,
  audioBaseUrl = 'assets/audio/',
  bundledFiles: ReadonlySet<string> = BUNDLED_AUDIO_FILES,
): { url: string; volume: number } {
  const entry = SOUND_CUE_MAP[cue];
  const base = audioBaseUrl.endsWith('/') ? audioBaseUrl : `${audioBaseUrl}/`;
  const file =
    entry.sndsFile && bundledFiles.has(entry.sndsFile)
      ? entry.sndsFile
      : entry.fallbackFile;
  return {
    url: `${base}${file}`,
    volume: entry.volume,
  };
}

/** Resolve a module ID to its relative ambient WAV URL, or null if none. */
export function resolveAmbientPath(
  moduleId: string | number,
  audioBaseUrl = 'assets/audio/',
): string | null {
  const file = getAmbientFileForModule(moduleId);
  if (!file) {
    return null;
  }
  const base = audioBaseUrl.endsWith('/') ? audioBaseUrl : `${audioBaseUrl}/`;
  return `${base}${file}`;
}
