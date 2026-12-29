/**
 * Universal 4-Tier StorageAdapter Contract (Code Manager Meta-Factory)
 * Design Rule: UI components NEVER import SQLite, Yjs, PocketBase, or Supabase directly.
 * All reads/writes go strictly through StorageAdapter<T> so any app can scale from
 * Tier 1 (Solo) -> Tier 2 (Flatmates P2P) -> Tier 3 (Family PocketBase) -> Tier 4 (Cloud 1M+)
 * by swapping a single adapter factory call.
 */

export interface StoredRecord<T = Record<string, unknown>> {
  id: string;
  updatedAt: string;
  data: T;
}

export interface PortableBundle<T = Record<string, unknown>> {
  schemaVersion: number;
  appId: string;
  exportedAt: string;
  records: StoredRecord<T>[];
}

export type ChangeListener<T> = (records: StoredRecord<T>[]) => void;

export interface StorageAdapter<T = Record<string, unknown>> {
  readonly tier: 1 | 2 | 3 | 4;
  list(): Promise<StoredRecord<T>[]>;
  get(id: string): Promise<StoredRecord<T> | null>;
  upsert(id: string, data: T): Promise<StoredRecord<T>>;
  remove(id: string): Promise<boolean>;
  subscribe(listener: ChangeListener<T>): () => void;
  exportBundle(): Promise<PortableBundle<T>>;
  importBundle(bundle: PortableBundle<T>, mode?: "merge" | "replace"): Promise<number>;
}
