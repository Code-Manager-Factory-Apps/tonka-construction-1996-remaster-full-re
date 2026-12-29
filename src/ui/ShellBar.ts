/**
 * Thin, period-correct 1996 shell bar around the 640x480 game canvas.
 * Built exclusively with safe DOM APIs (zero innerHTML, zero external requests).
 */

import { gameStore } from '../state/gameStore';
import type { AppSaveState } from '../state/saveSchema';

export interface ShellBarCallbacks {
  onOpenTimeCard: () => void;
  onToggleSound: () => void;
  onTogglePixelMode: () => void;
  onToggleFullscreen: () => void;
  onOpenAbout: () => void;
}

export class ShellBar {
  public readonly element: HTMLElement;

  private readonly playerBadgeBtn: HTMLButtonElement;
  private readonly playerNameSpan: HTMLSpanElement;
  private readonly playerStampsSpan: HTMLSpanElement;
  private readonly soundBtn: HTMLButtonElement;
  private readonly pixelBtn: HTMLButtonElement;
  private readonly fullscreenBtn: HTMLButtonElement;
  private readonly aboutBtn: HTMLButtonElement;

  private unsubscribeStore: (() => void) | null = null;
  private readonly onFullscreenChange = (): void => {
    this.syncFullscreenLabel();
  };

  constructor(callbacks: ShellBarCallbacks) {
    const header = document.createElement('header');
    header.className = 'tonka-shell-bar';
    header.setAttribute('role', 'toolbar');
    header.setAttribute('aria-label', 'Tonka Construction Controls');

    const leftGroup = document.createElement('div');
    leftGroup.className = 'tonka-shell-group';

    const brandPlate = document.createElement('div');
    brandPlate.className = 'tonka-brand-plate';
    const brandName = document.createElement('span');
    brandName.textContent = 'Tonka';
    const brandSub = document.createElement('span');
    brandSub.className = 'tonka-brand-sub';
    brandSub.textContent = 'CONSTRUCTION 96';
    brandPlate.append(brandName, brandSub);

    this.playerBadgeBtn = document.createElement('button');
    this.playerBadgeBtn.type = 'button';
    this.playerBadgeBtn.className = 'tonka-player-badge';
    this.playerBadgeBtn.title = 'Open Time Card (Module 13)';
    this.playerBadgeBtn.setAttribute('data-testid', 'shell-player-card');
    this.playerNameSpan = document.createElement('span');
    this.playerStampsSpan = document.createElement('span');
    this.playerStampsSpan.className = 'tonka-player-stamps';
    this.playerBadgeBtn.append(this.playerNameSpan, this.playerStampsSpan);
    this.playerBadgeBtn.addEventListener('click', callbacks.onOpenTimeCard);

    leftGroup.append(brandPlate, this.playerBadgeBtn);

    const rightGroup = document.createElement('div');
    rightGroup.className = 'tonka-shell-group';

    this.soundBtn = document.createElement('button');
    this.soundBtn.type = 'button';
    this.soundBtn.className = 'tonka-btn';
    this.soundBtn.setAttribute('data-testid', 'shell-sound-toggle');
    this.soundBtn.addEventListener('click', callbacks.onToggleSound);

    this.pixelBtn = document.createElement('button');
    this.pixelBtn.type = 'button';
    this.pixelBtn.className = 'tonka-btn';
    this.pixelBtn.setAttribute('data-testid', 'shell-pixel-toggle');
    this.pixelBtn.addEventListener('click', callbacks.onTogglePixelMode);

    this.fullscreenBtn = document.createElement('button');
    this.fullscreenBtn.type = 'button';
    this.fullscreenBtn.className = 'tonka-btn';
    this.fullscreenBtn.setAttribute('data-testid', 'shell-fullscreen-toggle');
    this.fullscreenBtn.addEventListener('click', callbacks.onToggleFullscreen);

    this.aboutBtn = document.createElement('button');
    this.aboutBtn.type = 'button';
    this.aboutBtn.className = 'tonka-btn';
    this.aboutBtn.textContent = 'About & Credits';
    this.aboutBtn.setAttribute('data-testid', 'shell-about-btn');
    this.aboutBtn.addEventListener('click', callbacks.onOpenAbout);

    rightGroup.append(
      this.soundBtn,
      this.pixelBtn,
      this.fullscreenBtn,
      this.aboutBtn
    );

    header.append(leftGroup, rightGroup);
    this.element = header;

    this.syncFromState(gameStore.getState());
    this.syncFullscreenLabel();

    this.unsubscribeStore = gameStore.subscribe((state) => {
      this.syncFromState(state);
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('fullscreenchange', this.onFullscreenChange);
    }
  }

  public syncFromState(state: AppSaveState): void {
    const activeCard = state.cards[state.activeSlot];
    const stampCount = activeCard.stampedSites.length;

    this.playerNameSpan.textContent = activeCard.name;
    this.playerStampsSpan.textContent = `${stampCount}/9 STAMPS`;
    this.playerBadgeBtn.setAttribute(
      'aria-label',
      `Player Card ${activeCard.name}, ${stampCount} of 9 stamps. Click to open Time Card.`
    );

    const muted = state.muted;
    this.soundBtn.textContent = muted ? 'Sound: MUTED' : 'Sound: ON';
    this.soundBtn.setAttribute('aria-pressed', String(!muted));
    this.soundBtn.classList.toggle('tonka-btn-active', !muted);

    const isClassic = state.pixelMode === 'classic';
    this.pixelBtn.textContent = isClassic
      ? 'Art: Classic 1996 Pixels'
      : 'Art: Remastered';
    this.pixelBtn.setAttribute('aria-pressed', String(isClassic));
    this.pixelBtn.classList.toggle('tonka-btn-active', isClassic);
  }

  public syncFullscreenLabel(explicitFullscreen?: boolean): void {
    const isFs =
      explicitFullscreen ??
      (typeof document !== 'undefined' && Boolean(document.fullscreenElement));
    this.fullscreenBtn.textContent = isFs
      ? 'Exit Fullscreen (F11)'
      : 'Fullscreen (F11)';
    this.fullscreenBtn.setAttribute('aria-pressed', String(isFs));
  }

  public destroy(): void {
    this.unsubscribeStore?.();
    this.unsubscribeStore = null;
    if (typeof document !== 'undefined') {
      document.removeEventListener('fullscreenchange', this.onFullscreenChange);
    }
  }
}
