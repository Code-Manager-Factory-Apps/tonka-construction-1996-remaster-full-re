/**
 * Tonka Construction — 1996 Remaster
 * Application bootstrap: mounts the period-correct shell chrome, letterboxed
 * 640x480 Canvas 2D stage, offline AudioManager, Storage-backed GameStore,
 * and boots directly into the 1996 Title lockup (Module 0).
 *
 * Zero raw innerHTML, zero eval, zero external network requests.
 */

import './ui/shell.css';
import { AudioManager } from './audio/AudioManager';
import type { SoundCue } from './audio/soundMap';
import { setWindowTitle, toggleFullscreen } from './platform/tauriBridge';
import {
  createSceneForModule,
  getModuleDescriptor,
  type GameScene,
  type SceneContext,
} from './scenes/registry';
import { gameStore } from './state/gameStore';
import type { CertId, ModuleId, SiteId } from './state/saveSchema';
import { AboutModal } from './ui/AboutModal';
import { ShellBar } from './ui/ShellBar';

const LOGICAL_WIDTH = 640;
const LOGICAL_HEIGHT = 480;
const CROSSFADE_MS = 120;

const SITE_TO_CERT: Readonly<Record<number, CertId>> = {
  1: 61,
  2: 62,
  3: 63,
  4: 64,
  5: 65,
  6: 66,
  7: 67,
  8: 67,
  9: 67,
};

function toLogicalCoords(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number
): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const x = ((clientX - rect.left) / rect.width) * LOGICAL_WIDTH;
  const y = ((clientY - rect.top) / rect.height) * LOGICAL_HEIGHT;
  return {
    x: Math.max(0, Math.min(LOGICAL_WIDTH, x)),
    y: Math.max(0, Math.min(LOGICAL_HEIGHT, y)),
  };
}

class TonkaApp {
  private readonly root: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx2d: CanvasRenderingContext2D;
  private readonly offscreenCanvas: HTMLCanvasElement;
  private readonly offscreenCtx: CanvasRenderingContext2D | null;
  private readonly audio: AudioManager;
  private readonly shellBar: ShellBar;
  private readonly aboutModal: AboutModal;

  private currentScene: GameScene | null = null;
  private currentModuleId: ModuleId = 0;
  private readonly historyStack: ModuleId[] = [];
  private navToken = 0;
  private fadeProgress = 1;
  private lastFrameTime = 0;
  private rafId = 0;

  constructor(root: HTMLElement) {
    this.root = root;
    this.root.replaceChildren();

    const state = gameStore.getState();
    this.audio = new AudioManager({
      audioBaseUrl: 'assets/audio/',
      crossfadeMs: 180,
      initialMuted: state.muted,
    });

    this.aboutModal = new AboutModal();

    this.shellBar = new ShellBar({
      onOpenTimeCard: () => {
        void this.audio.playSfx('btnClick1');
        void this.navigateTo(13);
      },
      onToggleSound: () => {
        const nextMuted = !gameStore.getState().muted;
        this.audio.setMuted(nextMuted, true);
        void gameStore.setMuted(nextMuted);
        if (!nextMuted) {
          void this.audio.playSfx('btnClick2');
        }
      },
      onTogglePixelMode: () => {
        void this.audio.playSfx('btnClick2');
        void gameStore.togglePixelMode();
      },
      onToggleFullscreen: () => {
        void this.audio.playSfx('btnClick1');
        void this.handleFullscreenToggle();
      },
      onOpenAbout: () => {
        void this.audio.playSfx('pageOpen');
        this.aboutModal.open();
      },
    });

    const stageWrap = document.createElement('div');
    stageWrap.className = 'tonka-stage-wrap';

    const bezel = document.createElement('div');
    bezel.className = 'tonka-canvas-bezel';

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'tonka-canvas';
    this.canvas.width = LOGICAL_WIDTH;
    this.canvas.height = LOGICAL_HEIGHT;
    this.canvas.setAttribute('aria-label', 'Tonka Construction 640x480 Game Canvas');
    this.canvas.setAttribute('data-testid', 'tonka-canvas');

    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable');
    }
    this.ctx2d = ctx;

    this.offscreenCanvas = document.createElement('canvas');
    this.offscreenCanvas.width = LOGICAL_WIDTH;
    this.offscreenCanvas.height = LOGICAL_HEIGHT;
    this.offscreenCtx = this.offscreenCanvas.getContext('2d');

    bezel.append(this.canvas);
    stageWrap.append(bezel);

    this.root.append(this.shellBar.element, stageWrap, this.aboutModal.element);

    this.syncPixelMode(state.pixelMode);
    gameStore.subscribe((next) => {
      this.syncPixelMode(next.pixelMode);
      if (this.audio.isMuted() !== next.muted) {
        this.audio.setMuted(next.muted, false);
      }
    });

    this.installInputListeners();
  }

  private syncPixelMode(mode: 'classic' | 'remaster'): void {
    this.canvas.setAttribute('data-pixel-mode', mode);
    this.ctx2d.imageSmoothingEnabled = mode !== 'classic';
  }

  private async handleFullscreenToggle(): Promise<void> {
    const isFs = await toggleFullscreen();
    this.shellBar.syncFullscreenLabel(isFs);
  }

  private createSceneContext(): SceneContext {
    return {
      navigateTo: (moduleId: number) => {
        void this.navigateTo(moduleId as ModuleId);
      },
      goBack: () => {
        this.goBack();
      },
      playSfx: (name: string) => {
        void this.audio.playSfx(name as SoundCue);
      },
      playAmbient: (name: string) => {
        if (!name) return;
        const match = /^AMBNT(\d+)\.WAV$/i.exec(name.trim());
        if (match) {
          void this.audio.setModuleAmbient(Number(match[1]));
        }
      },
      stampSite: (siteId: number) => {
        if (siteId >= 1 && siteId <= 9) {
          void gameStore.stampSite(siteId as SiteId);
        }
      },
      completeSite: (siteId: number) => {
        if (siteId >= 1 && siteId <= 9) {
          void gameStore.stampSite(siteId as SiteId);
          const certId = SITE_TO_CERT[siteId];
          if (certId) {
            void gameStore.awardCertificate(certId);
          }
        }
      },
      isClassicMode: () => gameStore.getState().pixelMode === 'classic',
      getPlayerName: () => gameStore.getActiveCard().name,
      setCursor: (cursor: string) => {
        this.canvas.style.cursor = cursor;
      },
    };
  }

  public async navigateTo(moduleId: ModuleId, pushHistory = true): Promise<void> {
    const desc = getModuleDescriptor(moduleId);
    if (!desc) return;

    const token = ++this.navToken;

    if (pushHistory && this.currentScene && this.currentModuleId !== moduleId) {
      this.historyStack.push(this.currentModuleId);
      if (this.historyStack.length > 32) {
        this.historyStack.shift();
      }
    }

    // Snapshot outgoing frame for <150ms crossfade
    if (this.currentScene && this.offscreenCtx) {
      this.offscreenCtx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.offscreenCtx.drawImage(this.canvas, 0, 0);
      this.fadeProgress = 0;
    }

    const prevScene = this.currentScene;
    const nextScene = await createSceneForModule(moduleId);
    if (token !== this.navToken) return;

    prevScene?.exit?.();
    prevScene?.onExit?.();

    this.currentScene = nextScene;
    this.currentModuleId = moduleId;

    const sceneCtx = this.createSceneContext();
    nextScene.enter?.(sceneCtx);
    nextScene.onEnter?.(sceneCtx);

    if (moduleId !== 0) {
      void gameStore.setLastModule(moduleId);
    }

    if (desc.ambientAudio) {
      void this.audio.setModuleAmbient(moduleId);
    } else {
      this.audio.stopAmbient();
    }
  }

  private goBack(): void {
    const prev = this.historyStack.pop();
    if (prev !== undefined) {
      void this.navigateTo(prev, false);
      return;
    }
    const desc = getModuleDescriptor(this.currentModuleId);
    const fallback = desc?.navModules[0] ?? 10;
    void this.navigateTo(fallback, false);
  }

  private installInputListeners(): void {
    this.canvas.addEventListener('pointermove', (event) => {
      const { x, y } = toLogicalCoords(this.canvas, event.clientX, event.clientY);
      this.currentScene?.handlePointerMove?.(x, y);
    });

    this.canvas.addEventListener('pointerdown', (event) => {
      const { x, y } = toLogicalCoords(this.canvas, event.clientX, event.clientY);
      this.currentScene?.handlePointerDown?.(x, y);
    });

    const releasePointer = (event: PointerEvent) => {
      const { x, y } = toLogicalCoords(this.canvas, event.clientX, event.clientY);
      this.currentScene?.handlePointerUp?.(x, y);
    };
    this.canvas.addEventListener('pointerup', releasePointer);
    this.canvas.addEventListener('pointercancel', releasePointer);

    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'F11') {
        event.preventDefault();
        void this.handleFullscreenToggle();
        return;
      }
      if (this.aboutModal.isOpen()) return;
      this.currentScene?.handleKeyDown?.(event.key);
    });

    window.addEventListener('keyup', (event: KeyboardEvent) => {
      if (this.aboutModal.isOpen()) return;
      this.currentScene?.handleKeyUp?.(event.key);
    });
  }

  public start(): void {
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;

      this.currentScene?.update(dt);

      this.ctx2d.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.currentScene?.render(this.ctx2d);

      if (this.fadeProgress < 1 && this.offscreenCtx) {
        this.fadeProgress = Math.min(1, this.fadeProgress + (dt * 1000) / CROSSFADE_MS);
        this.ctx2d.save();
        this.ctx2d.globalAlpha = 1 - this.fadeProgress;
        this.ctx2d.drawImage(this.offscreenCanvas, 0, 0);
        this.ctx2d.restore();
      }

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public destroy(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    this.shellBar.destroy();
    this.aboutModal.destroy();
  }
}

async function bootstrap(): Promise<void> {
  await setWindowTitle('Tonka Construction — 1996 Remaster');
  await gameStore.init();

  const root =
    document.getElementById('game') ??
    (() => {
      const el = document.createElement('main');
      el.id = 'game';
      document.body.appendChild(el);
      return el;
    })();

  const app = new TonkaApp(root);
  await app.navigateTo(0, false);
  app.start();
}

void bootstrap();
