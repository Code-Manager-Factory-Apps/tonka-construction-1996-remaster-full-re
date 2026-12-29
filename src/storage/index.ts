/**
 * Multi-Stage StorageAdapter Factory
 * Automatically selects TauriLocalAdapter when running inside Tauri v2,
 * or LocalShareAdapter (localStorage) when running in standalone browser mode.
 */
import { isTauriRuntime } from "../platform/tauriBridge";
import { LocalShareAdapter } from "./tier1-local";
import { TauriLocalAdapter } from "./tier1-tauri";
import type { StorageAdapter } from "./types";

export type { ChangeListener, PortableBundle, StorageAdapter, StoredRecord } from "./types";
export { LocalShareAdapter } from "./tier1-local";
export { TauriLocalAdapter } from "./tier1-tauri";

export type AdapterOptions =
  | { tier: 1; appId: string; runtime?: "auto" | "web" | "tauri" }
  | { tier: 2 | 3 | 4; appId: string };

export function createStorageAdapter<T = Record<string, unknown>>(
  opts: AdapterOptions
): StorageAdapter<T> {
  if (opts.tier === 1) {
    const useTauri =
      opts.runtime === "tauri" || (opts.runtime !== "web" && isTauriRuntime());
    return useTauri
      ? new TauriLocalAdapter<T>(opts.appId)
      : new LocalShareAdapter<T>(opts.appId);
  }
  throw new Error(
    `Storage tier ${opts.tier} is not enabled in this offline-first build; use tier 1.`
  );
}
