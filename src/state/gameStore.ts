/**
 * Reactive GameStore backed by StorageAdapter<AppSaveState>
 * Manages 4 named player time cards, site stamps (1-9), certificates (61-68),
 * Master Builder (68) unlock detection, audio mute, Classic 1996 pixels toggle,
 * New Time Card reset, and portable JSON export/import.
 */
import { createStorageAdapter, type PortableBundle, type StorageAdapter } from "../storage";
import {
  createDefaultSaveState,
  createDefaultTimeCard,
  isMasterBuilderUnlocked as checkMasterBuilderUnlocked,
  normalizeSaveState,
  sanitizeCardName,
  type AppSaveState,
  type CertId,
  type ModuleId,
  type PixelMode,
  type SiteId,
  type SlotIndex,
  type TimeCardSlot,
} from "./saveSchema";

export const TONKA_APP_ID = "tonka-construction-1996";
export const SAVE_RECORD_ID = "time-cards-v1";

export type StoreListener = (state: AppSaveState) => void;

export class GameStore {
  private readonly adapter: StorageAdapter<AppSaveState>;
  private state: AppSaveState = createDefaultSaveState();
  private readonly listeners = new Set<StoreListener>();
  private initialized = false;

  constructor(adapter?: StorageAdapter<AppSaveState>) {
    this.adapter =
      adapter ?? createStorageAdapter<AppSaveState>({ tier: 1, appId: TONKA_APP_ID });
  }

  async init(): Promise<AppSaveState> {
    if (this.initialized) return this.state;
    const rec = await this.adapter.get(SAVE_RECORD_ID);
    this.state = rec ? normalizeSaveState(rec.data) : createDefaultSaveState();
    if (!rec) {
      await this.adapter.upsert(SAVE_RECORD_ID, this.state);
    }
    this.initialized = true;
    this.emit();
    return this.state;
  }

  getState(): AppSaveState {
    return this.state;
  }

  getActiveCard(): TimeCardSlot {
    return this.state.cards[this.state.activeSlot];
  }

  getCard(slotIndex: SlotIndex): TimeCardSlot {
    return this.state.cards[slotIndex];
  }

  subscribe(listener: StoreListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const fn of this.listeners) fn(this.state);
  }

  private async commit(next: AppSaveState): Promise<AppSaveState> {
    this.state = next;
    await this.adapter.upsert(SAVE_RECORD_ID, next);
    this.emit();
    return this.state;
  }

  private updateCard(
    slotIndex: SlotIndex,
    updater: (card: TimeCardSlot) => TimeCardSlot
  ): AppSaveState {
    const cards = [...this.state.cards] as [
      TimeCardSlot,
      TimeCardSlot,
      TimeCardSlot,
      TimeCardSlot,
    ];
    cards[slotIndex] = {
      ...updater(cards[slotIndex]),
      slotIndex,
      updatedAt: new Date().toISOString(),
    };
    return { ...this.state, cards };
  }

  async selectSlot(slotIndex: SlotIndex): Promise<AppSaveState> {
    if (this.state.activeSlot === slotIndex) return this.state;
    return this.commit({ ...this.state, activeSlot: slotIndex });
  }

  async renameCard(slotIndex: SlotIndex, name: string): Promise<AppSaveState> {
    const sanitized = sanitizeCardName(name, slotIndex);
    return this.commit(
      this.updateCard(slotIndex, (card) => ({ ...card, name: sanitized }))
    );
  }

  async resetCard(slotIndex: SlotIndex): Promise<AppSaveState> {
    return this.commit(
      this.updateCard(slotIndex, () => createDefaultTimeCard(slotIndex))
    );
  }

  async stampSite(siteId: SiteId, slotIndex = this.state.activeSlot): Promise<AppSaveState> {
    const card = this.state.cards[slotIndex];
    if (card.stampedSites.includes(siteId)) return this.state;
    const stampedSites = [...card.stampedSites, siteId].sort((a, b) => a - b);
    return this.commit(
      this.updateCard(slotIndex, (c) => ({ ...c, stampedSites }))
    );
  }

  async awardCertificate(
    certId: CertId,
    slotIndex = this.state.activeSlot
  ): Promise<AppSaveState> {
    const card = this.state.cards[slotIndex];
    if (card.earnedCerts.includes(certId)) return this.state;
    const earnedCerts = [...card.earnedCerts, certId].sort((a, b) => a - b);
    return this.commit(
      this.updateCard(slotIndex, (c) => ({ ...c, earnedCerts }))
    );
  }

  isMasterBuilderUnlocked(slotIndex = this.state.activeSlot): boolean {
    return checkMasterBuilderUnlocked(this.state.cards[slotIndex]);
  }

  async setLastModule(
    moduleId: ModuleId,
    slotIndex = this.state.activeSlot
  ): Promise<AppSaveState> {
    if (this.state.cards[slotIndex].lastModule === moduleId) return this.state;
    return this.commit(
      this.updateCard(slotIndex, (c) => ({ ...c, lastModule: moduleId }))
    );
  }

  async setMuted(muted: boolean): Promise<AppSaveState> {
    if (this.state.muted === muted) return this.state;
    return this.commit({ ...this.state, muted });
  }

  async toggleMuted(): Promise<AppSaveState> {
    return this.setMuted(!this.state.muted);
  }

  async setPixelMode(pixelMode: PixelMode): Promise<AppSaveState> {
    if (this.state.pixelMode === pixelMode) return this.state;
    return this.commit({ ...this.state, pixelMode });
  }

  async togglePixelMode(): Promise<AppSaveState> {
    return this.setPixelMode(this.state.pixelMode === "remaster" ? "classic" : "remaster");
  }

  async exportSaveJson(): Promise<string> {
    const bundle = await this.adapter.exportBundle();
    return JSON.stringify(bundle, null, 2);
  }

  async importSaveJson(
    jsonText: string,
    mode: "merge" | "replace" = "replace"
  ): Promise<AppSaveState> {
    const parsed = JSON.parse(jsonText) as PortableBundle<AppSaveState>;
    if (!parsed || parsed.schemaVersion !== 1 || !Array.isArray(parsed.records)) {
      throw new Error("Invalid Tonka save bundle");
    }
    const normalizedBundle: PortableBundle<AppSaveState> = {
      ...parsed,
      records: parsed.records.map((rec) => ({
        ...rec,
        data: normalizeSaveState(rec.data),
      })),
    };
    await this.adapter.importBundle(normalizedBundle, mode);
    const rec = await this.adapter.get(SAVE_RECORD_ID);
    this.state = rec ? normalizeSaveState(rec.data) : createDefaultSaveState();
    this.initialized = true;
    this.emit();
    return this.state;
  }
}

export const gameStore = new GameStore();
