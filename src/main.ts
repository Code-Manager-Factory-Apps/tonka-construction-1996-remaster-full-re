import { invoke } from '@tauri-apps/api/core';

const isTauri = (): boolean =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

async function toggleFullscreen(): Promise<void> {
  if (isTauri()) {
    await invoke<boolean>('toggle_fullscreen');
    return;
  }

  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else {
    await document.documentElement.requestFullscreen();
  }
}

window.addEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'F11') {
    event.preventDefault();
    void toggleFullscreen();
  }
});
