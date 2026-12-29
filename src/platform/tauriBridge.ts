/**
 * Unified Native / Web Runtime Bridge
 * All Tauri v2 IPC calls are strictly guarded behind `"__TAURI_INTERNALS__" in window`
 * so standalone web builds execute zero Tauri calls and never throw runtime errors.
 */

interface TauriInternals {
  invoke?: <T = unknown>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
}

function getTauriInternals(): TauriInternals | null {
  if (!isTauriRuntime()) return null;
  const win = window as unknown as { __TAURI_INTERNALS__?: TauriInternals };
  return win.__TAURI_INTERNALS__ ?? null;
}

/**
 * Returns true only when running inside a Tauri v2 native webview.
 */
export function isTauriRuntime(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

/**
 * Safe Tauri IPC wrapper. Returns null immediately in standalone browser mode.
 */
export async function invokeTauri<T = unknown>(
  cmd: string,
  args?: Record<string, unknown>
): Promise<T | null> {
  const internals = getTauriInternals();
  if (!internals?.invoke) return null;
  return internals.invoke<T>(cmd, args);
}

/**
 * Reads a persisted JSON string from Tauri's app_local_data_dir() via `load_save_store`.
 * Returns null in browser mode or if the store does not yet exist.
 */
export async function loadSaveStore(key: string): Promise<string | null> {
  if (!isTauriRuntime()) return null;
  const res = await invokeTauri<unknown>("load_save_store", { key });
  if (res === null || res === undefined) return null;
  return typeof res === "string" ? res : JSON.stringify(res);
}

/**
 * Writes a persisted JSON string to Tauri's app_local_data_dir() via `write_save_store`.
 * Returns false in browser mode.
 */
export async function writeSaveStore(key: string, data: string): Promise<boolean> {
  if (!isTauriRuntime()) return false;
  await invokeTauri<void>("write_save_store", { key, data });
  return true;
}

/**
 * Returns whether the app window / document is currently fullscreen.
 */
export async function isFullscreen(): Promise<boolean> {
  if (typeof document !== "undefined" && document.fullscreenElement) {
    return true;
  }
  if (isTauriRuntime()) {
    try {
      const nativeFs = await invokeTauri<boolean>("plugin:window|is_fullscreen", {
        label: "main",
      });
      if (typeof nativeFs === "boolean") return nativeFs;
    } catch {
      // Fallback below
    }
  }
  return false;
}

/**
 * Toggles fullscreen mode:
 * - Tauri v2: invokes Rust `toggle_fullscreen` command
 * - Web: uses standard Web Fullscreen API (`requestFullscreen` / `exitFullscreen`)
 */
export async function toggleFullscreen(): Promise<boolean> {
  if (isTauriRuntime()) {
    try {
      const result = await invokeTauri<boolean | void>("toggle_fullscreen");
      if (typeof result === "boolean") return result;
      return isFullscreen();
    } catch {
      // Fall through to Web Fullscreen API if command is unavailable
    }
  }

  if (typeof document === "undefined") return false;
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return false;
    }
    if (document.documentElement?.requestFullscreen) {
      await document.documentElement.requestFullscreen();
      return true;
    }
  } catch {
    // Fullscreen can be blocked if not triggered by a user gesture
  }
  return Boolean(document.fullscreenElement);
}

/**
 * Synchronizes the window title across both native Tauri window and browser document.
 */
export async function setWindowTitle(title: string): Promise<void> {
  if (typeof document !== "undefined") {
    document.title = title;
  }
  if (isTauriRuntime()) {
    try {
      await invokeTauri<void>("plugin:window|set_title", {
        label: "main",
        value: title,
      });
    } catch {
      // Ignore if window plugin permission is restricted
    }
  }
}
