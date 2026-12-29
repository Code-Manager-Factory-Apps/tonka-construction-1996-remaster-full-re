/**
 * Tier 1 (Native Desktop): Tauri v2 app_local_data_dir() JSON Adapter
 * Routes reads/writes through Rust `load_save_store` and `write_save_store` commands,
 * strictly guarded behind `isTauriRuntime()` so standalone web builds never invoke Tauri.
 */
import { isTauriRuntime, loadSaveStore, writeSaveStore } from "../platform/tauriBridge";
import type { ChangeListener, PortableBundle, StorageAdapter, StoredRecord } from "./types";

export class TauriLocalAdapter<T = Record<string, unknown>> implements StorageAdapter<T> {
  readonly tier = 1 as const;
  private readonly key: string;
  private readonly appId: string;
  private readonly listeners = new Set<ChangeListener<T>>();
  private cache: Record<string, StoredRecord<T>> | null = null;
  private loadPromise: Promise<Record<string, StoredRecord<T>>> | null = null;

  constructor(appId: string) {
    this.appId = appId;
    this.key = `cmf_t1_${appId}_v1`;
  }

  private async ensureLoaded(): Promise<Record<string, StoredRecord<T>>> {
    if (this.cache !== null) return this.cache;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = (async () => {
      if (!isTauriRuntime()) {
        this.cache = {};
        return this.cache;
      }
      try {
        const raw = await loadSaveStore(this.key);
        if (raw && raw.trim().length > 0) {
          const parsed = JSON.parse(raw) as Record<string, StoredRecord<T>>;
          this.cache = parsed && typeof parsed === "object" ? parsed : {};
        } else {
          this.cache = {};
        }
      } catch {
        this.cache = {};
      } finally {
        this.loadPromise = null;
      }
      return this.cache;
    })();

    return this.loadPromise;
  }

  private sortRecords(map: Record<string, StoredRecord<T>>): StoredRecord<T>[] {
    return Object.values(map).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  private async persistAndNotify(map: Record<string, StoredRecord<T>>): Promise<void> {
    this.cache = map;
    if (isTauriRuntime()) {
      await writeSaveStore(this.key, JSON.stringify(map));
    }
    const sorted = this.sortRecords(map);
    for (const fn of this.listeners) fn(sorted);
  }

  async list(): Promise<StoredRecord<T>[]> {
    const map = await this.ensureLoaded();
    return this.sortRecords(map);
  }

  async get(id: string): Promise<StoredRecord<T> | null> {
    const map = await this.ensureLoaded();
    return map[id] ?? null;
  }

  async upsert(id: string, data: T): Promise<StoredRecord<T>> {
    const map = { ...(await this.ensureLoaded()) };
    const rec: StoredRecord<T> = { id, updatedAt: new Date().toISOString(), data };
    map[id] = rec;
    await this.persistAndNotify(map);
    return rec;
  }

  async remove(id: string): Promise<boolean> {
    const map = { ...(await this.ensureLoaded()) };
    if (!(id in map)) return false;
    delete map[id];
    await this.persistAndNotify(map);
    return true;
  }

  subscribe(listener: ChangeListener<T>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  async exportBundle(): Promise<PortableBundle<T>> {
    return {
      schemaVersion: 1,
      appId: this.appId,
      exportedAt: new Date().toISOString(),
      records: await this.list(),
    };
  }

  async importBundle(bundle: PortableBundle<T>, mode: "merge" | "replace" = "merge"): Promise<number> {
    if (!bundle || bundle.schemaVersion !== 1 || !Array.isArray(bundle.records)) {
      throw new Error("Invalid portable bundle");
    }
    const map: Record<string, StoredRecord<T>> =
      mode === "replace" ? {} : { ...(await this.ensureLoaded()) };
    let count = 0;
    for (const rec of bundle.records) {
      if (!rec || typeof rec.id !== "string") continue;
      const prev = map[rec.id];
      if (!prev || rec.updatedAt >= prev.updatedAt) {
        map[rec.id] = rec;
        count += 1;
      }
    }
    await this.persistAndNotify(map);
    return count;
  }
}
