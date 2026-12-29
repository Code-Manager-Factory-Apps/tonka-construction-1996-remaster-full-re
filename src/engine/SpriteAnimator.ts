import type { SpritePlacement } from './types';
export interface AnimationSequence { frames: Array<CanvasImageSource | number>; frameDurationMs?: number; loop?: boolean; pingPong?: boolean }
interface Playback { sequence: AnimationSequence; startedAt: number; frame: number; stopped: boolean }
export class SpriteAnimator {
  private readonly tracks = new Map<string, Playback>();
  play(id: string, sequence: AnimationSequence, now = performance.now()): void {
    if (!sequence.frames.length) { this.stop(id); return; }
    this.tracks.set(id, { sequence, startedAt: now, frame: 0, stopped: false });
  }
  stop(id: string): void { this.tracks.delete(id); }
  stopAll(): void { this.tracks.clear(); }
  frameIndex(id: string, now = performance.now()): number | undefined {
    const t = this.tracks.get(id); if (!t) return undefined;
    const duration = Math.max(1, t.sequence.frameDurationMs ?? 90), length = t.sequence.frames.length;
    let index = Math.floor(Math.max(0, now - t.startedAt) / duration);
    if (t.sequence.pingPong && length > 1) { const cycle = length * 2 - 2; index %= cycle; if (index >= length) index = cycle - index; }
    else if (t.sequence.loop !== false) index %= length;
    else index = Math.min(length - 1, index);
    t.frame = index;
    if (t.sequence.loop === false && now - t.startedAt >= duration * length) t.stopped = true;
    return index;
  }
  frame(id: string, now = performance.now()): CanvasImageSource | number | undefined {
    const t = this.tracks.get(id), index = this.frameIndex(id, now); return t && index !== undefined ? t.sequence.frames[index] : undefined;
  }
  bobOffset(timeMs: number, amplitude = 2, periodMs = 1200): number {
    return Math.sin((timeMs / Math.max(1, periodMs)) * Math.PI * 2) * amplitude;
  }
  withBob(sprite: SpritePlacement, timeMs: number): SpritePlacement {
    return sprite.bob ? { ...sprite, y: sprite.y + this.bobOffset(timeMs, sprite.bobAmplitude ?? 1.5, sprite.bobPeriodMs ?? 1400) } : sprite;
  }
}
