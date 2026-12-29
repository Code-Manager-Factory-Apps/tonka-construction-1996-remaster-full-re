/**
 * Offline Web Audio API engine for Tonka Construction 1996 Remaster.
 *
 * - Unlocks AudioContext lazily on the first pointer/key gesture with zero
 *   browser console warnings.
 * - Loops per-module AMBNT<module>.WAV files seamlessly and crossfades on
 *   module transitions.
 * - Plays real 1996 CD SFX WAVs on hotspot/tool clicks.
 * - Honors persistent mute state immediately via a master GainNode.
 * - Never makes external network requests or synthesizes oscillator audio.
 */

import {
  resolveAmbientPath,
  resolveCuePath,
  type SoundCue,
} from './soundMap';

const MUTE_STORAGE_KEY = 'tonka96_muted';

export interface AudioManagerOptions {
  /** Base URL for bundled WAV files (default: 'assets/audio/'). */
  audioBaseUrl?: string;
  /** Ambient crossfade duration in milliseconds (default: 200). */
  crossfadeMs?: number;
  /** Ambient bed volume relative to master (default: 0.45). */
  ambientVolume?: number;
  /** Master volume when unmuted (default: 1.0). */
  masterVolume?: number;
  /** Optional initial mute override; otherwise read from localStorage. */
  initialMuted?: boolean;
}

interface ActiveAmbient {
  url: string;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

type MuteListener = (muted: boolean) => void;

export class AudioManager {
  private readonly audioBaseUrl: string;
  private readonly crossfadeMs: number;
  private readonly ambientVolume: number;
  private readonly masterVolume: number;

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private unlocked = false;
  private muted: boolean;

  private readonly bufferCache = new Map<string, AudioBuffer>();
  private readonly pendingLoads = new Map<string, Promise<AudioBuffer | null>>();
  private readonly muteListeners = new Set<MuteListener>();

  private currentAmbient: ActiveAmbient | null = null;
  private pendingModuleId: string | number | null = null;
  private transitionToken = 0;
  private listenersInstalled = false;

  private readonly handleGesture = (): void => {
    void this.unlock();
  };

  constructor(options: AudioManagerOptions = {}) {
    const base = options.audioBaseUrl ?? 'assets/audio/';
    this.audioBaseUrl = base.endsWith('/') ? base : `${base}/`;
    this.crossfadeMs = Math.max(0, options.crossfadeMs ?? 200);
    this.ambientVolume = clamp01(options.ambientVolume ?? 0.45);
    this.masterVolume = clamp01(options.masterVolume ?? 1.0);
    this.muted = options.initialMuted ?? readPersistedMute();

    this.installUnlockListeners();
  }

  /** Attach one-time gesture listeners so AudioContext unlocks without warnings. */
  installUnlockListeners(): void {
    if (this.listenersInstalled || typeof window === 'undefined') {
      return;
    }
    this.listenersInstalled = true;
    const opts: AddEventListenerOptions = { capture: true, passive: true };
    window.addEventListener('pointerdown', this.handleGesture, opts);
    window.addEventListener('mousedown', this.handleGesture, opts);
    window.addEventListener('touchstart', this.handleGesture, opts);
    window.addEventListener('keydown', this.handleGesture, opts);
  }

  private removeUnlockListeners(): void {
    if (!this.listenersInstalled || typeof window === 'undefined') {
      return;
    }
    this.listenersInstalled = false;
    const opts: EventListenerOptions = { capture: true };
    window.removeEventListener('pointerdown', this.handleGesture, opts);
    window.removeEventListener('mousedown', this.handleGesture, opts);
    window.removeEventListener('touchstart', this.handleGesture, opts);
    window.removeEventListener('keydown', this.handleGesture, opts);
  }

  /**
   * Unlock and resume the Web Audio API context on a user gesture.
   * Safe to call repeatedly.
   */
  async unlock(): Promise<boolean> {
    if (this.unlocked && this.ctx?.state === 'running') {
      return true;
    }

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      return false;
    }

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(
        this.muted ? 0 : this.masterVolume,
        this.ctx.currentTime,
      );
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }

    this.unlocked = this.ctx.state === 'running';
    if (this.unlocked) {
      this.removeUnlockListeners();
      if (this.pendingModuleId !== null) {
        const moduleId = this.pendingModuleId;
        this.pendingModuleId = null;
        void this.setModuleAmbient(moduleId);
      }
    }

    return this.unlocked;
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  isMuted(): boolean {
    return this.muted;
  }

  /** Immediately mute or unmute all audio and persist preference. */
  setMuted(muted: boolean, persist = true): void {
    this.muted = muted;
    if (persist) {
      writePersistedMute(muted);
    }
    if (this.ctx && this.masterGain) {
      const target = muted ? 0 : this.masterVolume;
      this.masterGain.gain.setValueAtTime(target, this.ctx.currentTime);
    }
    for (const listener of this.muteListeners) {
      listener(muted);
    }
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  onMuteChange(listener: MuteListener): () => void {
    this.muteListeners.add(listener);
    return () => {
      this.muteListeners.delete(listener);
    };
  }

  /**
   * Switch to the module's authentic AMBNT<module>.WAV loop with a smooth
   * crossfade. If the new module shares the same WAV as the active loop, the
   * existing loop continues uninterrupted.
   */
  async setModuleAmbient(moduleId: string | number): Promise<void> {
    const url = resolveAmbientPath(moduleId, this.audioBaseUrl);
    if (!url) {
      this.pendingModuleId = null;
      this.stopAmbient();
      return;
    }

    if (!this.unlocked || !this.ctx || !this.masterGain) {
      this.pendingModuleId = moduleId;
      return;
    }

    if (this.currentAmbient?.url === url) {
      return;
    }

    const token = ++this.transitionToken;
    const buffer = await this.loadBuffer(url);
    if (!buffer || token !== this.transitionToken || !this.ctx || !this.masterGain) {
      return;
    }

    const now = this.ctx.currentTime;
    const fadeSeconds = this.crossfadeMs / 1000;

    if (this.currentAmbient) {
      this.fadeOutAndStop(this.currentAmbient, now, fadeSeconds);
      this.currentAmbient = null;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gain = this.ctx.createGain();
    if (fadeSeconds > 0) {
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(this.ambientVolume, now + fadeSeconds);
    } else {
      gain.gain.setValueAtTime(this.ambientVolume, now);
    }

    source.connect(gain);
    gain.connect(this.masterGain);
    source.start(now);

    this.currentAmbient = { url, source, gain };
  }

  /** Fade out and stop any currently playing ambient loop. */
  stopAmbient(fadeMs = this.crossfadeMs): void {
    ++this.transitionToken;
    if (!this.currentAmbient || !this.ctx) {
      this.currentAmbient = null;
      return;
    }
    this.fadeOutAndStop(this.currentAmbient, this.ctx.currentTime, Math.max(0, fadeMs) / 1000);
    this.currentAmbient = null;
  }

  /** Play a real 1996 CD sound cue (click, horn, wrench, crane, etc.). */
  async playSfx(cue: SoundCue, volumeScale = 1): Promise<void> {
    if (this.muted || !this.unlocked || !this.ctx || !this.masterGain) {
      return;
    }

    const { url, volume } = resolveCuePath(cue, this.audioBaseUrl);
    const buffer = await this.loadBuffer(url);
    if (!buffer || this.muted || !this.ctx || !this.masterGain) {
      return;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(
      clamp01(volume * volumeScale),
      this.ctx.currentTime,
    );

    source.connect(gain);
    gain.connect(this.masterGain);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
    };
    source.start(this.ctx.currentTime);
  }

  /** Preload a list of relative audio URLs into the decoded buffer cache. */
  async preload(urls: readonly string[]): Promise<void> {
    if (!this.ctx) {
      return;
    }
    await Promise.all(urls.map((url) => this.loadBuffer(url)));
  }

  /** Clean up listeners, active nodes, and AudioContext. */
  dispose(): void {
    this.removeUnlockListeners();
    this.stopAmbient(0);
    this.bufferCache.clear();
    this.pendingLoads.clear();
    this.muteListeners.clear();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
    this.unlocked = false;
  }

  private fadeOutAndStop(
    track: ActiveAmbient,
    startTime: number,
    fadeSeconds: number,
  ): void {
    const { source, gain } = track;
    try {
      gain.gain.cancelScheduledValues(startTime);
      gain.gain.setValueAtTime(gain.gain.value, startTime);
      if (fadeSeconds > 0) {
        gain.gain.linearRampToValueAtTime(0, startTime + fadeSeconds);
        source.stop(startTime + fadeSeconds + 0.02);
      } else {
        gain.gain.setValueAtTime(0, startTime);
        source.stop(startTime);
      }
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
      };
    } catch {
      source.disconnect();
      gain.disconnect();
    }
  }

  private loadBuffer(url: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(url);
    if (cached) {
      return Promise.resolve(cached);
    }

    const inflight = this.pendingLoads.get(url);
    if (inflight) {
      return inflight;
    }

    const promise = this.fetchAndDecode(url).finally(() => {
      this.pendingLoads.delete(url);
    });
    this.pendingLoads.set(url, promise);
    return promise;
  }

  private async fetchAndDecode(url: string): Promise<AudioBuffer | null> {
    if (!this.ctx) {
      return null;
    }
    try {
      const response = await fetch(url);
      if (!response.ok) {
        return null;
      }
      const arrayBuffer = await response.arrayBuffer();
      if (!this.ctx) {
        return null;
      }
      const decoded = await this.ctx.decodeAudioData(arrayBuffer);
      this.bufferCache.set(url, decoded);
      return decoded;
    } catch {
      return null;
    }
  }
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as typeof window & {
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function readPersistedMute(): boolean {
  try {
    if (typeof localStorage === 'undefined') {
      return false;
    }
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writePersistedMute(muted: boolean): void {
  try {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}
