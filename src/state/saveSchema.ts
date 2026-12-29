/**
 * Time-Card Save Schema & Validation for Tonka Construction (1996 Remaster)
 */

export type ModuleId =
  | 0
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  | 10 | 11 | 12 | 13 | 14 | 15 | 16
  | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59
  | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68
  | 71 | 81 | 91;

export type SiteId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type CertId = 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68;
export type SlotIndex = 0 | 1 | 2 | 3;
export type PixelMode = "remaster" | "classic";

export const ALL_SITE_IDS: readonly SiteId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const PREREQUISITE_CERT_IDS: readonly CertId[] = [61, 62, 63, 64, 65, 66, 67];
export const ALL_CERT_IDS: readonly CertId[] = [61, 62, 63, 64, 65, 66, 67, 68];

const VALID_MODULE_IDS = new Set<number>([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  51, 52, 53, 54, 55, 56, 57, 58, 59,
  61, 62, 63, 64, 65, 66, 67, 68,
  71, 81, 91,
]);

export interface TimeCardSlot {
  slotIndex: SlotIndex;
  name: string;
  stampedSites: SiteId[];
  earnedCerts: CertId[];
  lastModule: ModuleId;
  updatedAt: string;
}

export interface AppSaveState {
  schemaVersion: 1;
  activeSlot: SlotIndex;
  cards: [TimeCardSlot, TimeCardSlot, TimeCardSlot, TimeCardSlot];
  muted: boolean;
  pixelMode: PixelMode;
}

export const MAX_CARD_NAME_LENGTH = 16;

export function defaultCardName(slotIndex: SlotIndex): string {
  return `BUILDER ${slotIndex + 1}`;
}

export function sanitizeCardName(name: unknown, slotIndex: SlotIndex): string {
  if (typeof name !== "string") return defaultCardName(slotIndex);
  const cleaned = name.replace(/\s+/g, " ").trim().slice(0, MAX_CARD_NAME_LENGTH);
  return cleaned.length > 0 ? cleaned : defaultCardName(slotIndex);
}

export function createDefaultTimeCard(slotIndex: SlotIndex): TimeCardSlot {
  return {
    slotIndex,
    name: defaultCardName(slotIndex),
    stampedSites: [],
    earnedCerts: [],
    lastModule: 10,
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultSaveState(): AppSaveState {
  return {
    schemaVersion: 1,
    activeSlot: 0,
    cards: [
      createDefaultTimeCard(0),
      createDefaultTimeCard(1),
      createDefaultTimeCard(2),
      createDefaultTimeCard(3),
    ],
    muted: false,
    pixelMode: "remaster",
  };
}

export function isMasterBuilderUnlocked(card: TimeCardSlot): boolean {
  if (card.earnedCerts.includes(68)) return true;
  return PREREQUISITE_CERT_IDS.every((cert) => card.earnedCerts.includes(cert));
}

function normalizeSiteList(raw: unknown): SiteId[] {
  if (!Array.isArray(raw)) return [];
  const set = new Set<SiteId>();
  for (const item of raw) {
    if (typeof item === "number" && Number.isInteger(item) && item >= 1 && item <= 9) {
      set.add(item as SiteId);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function normalizeCertList(raw: unknown): CertId[] {
  if (!Array.isArray(raw)) return [];
  const set = new Set<CertId>();
  for (const item of raw) {
    if (typeof item === "number" && Number.isInteger(item) && item >= 61 && item <= 68) {
      set.add(item as CertId);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function normalizeModuleId(raw: unknown, fallback: ModuleId = 10): ModuleId {
  if (typeof raw === "number" && VALID_MODULE_IDS.has(raw)) {
    return raw as ModuleId;
  }
  return fallback;
}

function normalizeSlotIndex(raw: unknown, fallback: SlotIndex = 0): SlotIndex {
  if (raw === 0 || raw === 1 || raw === 2 || raw === 3) return raw;
  return fallback;
}

export function normalizeTimeCard(raw: unknown, slotIndex: SlotIndex): TimeCardSlot {
  const base = createDefaultTimeCard(slotIndex);
  if (!raw || typeof raw !== "object") return base;
  const obj = raw as Record<string, unknown>;
  return {
    slotIndex,
    name: sanitizeCardName(obj.name, slotIndex),
    stampedSites: normalizeSiteList(obj.stampedSites),
    earnedCerts: normalizeCertList(obj.earnedCerts),
    lastModule: normalizeModuleId(obj.lastModule, 10),
    updatedAt: typeof obj.updatedAt === "string" && obj.updatedAt.length > 0
      ? obj.updatedAt
      : base.updatedAt,
  };
}

export function normalizeSaveState(raw: unknown): AppSaveState {
  const fallback = createDefaultSaveState();
  if (!raw || typeof raw !== "object") return fallback;
  const obj = raw as Record<string, unknown>;
  const rawCards = Array.isArray(obj.cards) ? obj.cards : [];
  const cards: [TimeCardSlot, TimeCardSlot, TimeCardSlot, TimeCardSlot] = [
    normalizeTimeCard(rawCards[0], 0),
    normalizeTimeCard(rawCards[1], 1),
    normalizeTimeCard(rawCards[2], 2),
    normalizeTimeCard(rawCards[3], 3),
  ];

  return {
    schemaVersion: 1,
    activeSlot: normalizeSlotIndex(obj.activeSlot, 0),
    cards,
    muted: typeof obj.muted === "boolean" ? obj.muted : false,
    pixelMode: obj.pixelMode === "classic" ? "classic" : "remaster",
  };
}
