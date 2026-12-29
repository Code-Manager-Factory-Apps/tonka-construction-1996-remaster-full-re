import { CHROMA_KEY, LOGICAL_HEIGHT, LOGICAL_WIDTH, type SceneDescription, type SpritePlacement } from './types';
import { SpriteAnimator } from './SpriteAnimator';
import { isChromaKeyColor } from './types';

export interface CanvasRendererOptions { canvas: HTMLCanvasElement; letterboxColor?: string; maxDpr?: number; animator?: SpriteAnimator }
export class CanvasRenderer {
  readonly canvas: HTMLCanvasElement;
  readonly context: CanvasRenderingContext2D;
  readonly animator: SpriteAnimator;
  private readonly letterboxColor: string;
  private readonly maxDpr: number;
  private scene?: SceneDescription;
  private previous?: SceneDescription;
  private transitionStart = 0;
  private transitionDuration = 120;
  private scale = 1;
  private offsetX = 0;
  private offsetY = 0;
  private observer?: ResizeObserver;
  private raf = 0;
  private lastFrame = 0;
  private running = false;
  private callback?: (time: number, delta: number) => void;
  constructor(options: CanvasRendererOptions) {
    this.canvas = options.canvas;
    const ctx = this.canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) throw new Error('Canvas 2D context is unavailable');
    this.context = ctx; this.animator = options.animator ?? new SpriteAnimator();
    this.letterboxColor = options.letterboxColor ?? CHROMA_KEY; this.maxDpr = options.maxDpr ?? 2;
    this.canvas.style.touchAction = 'none'; this.canvas.style.display = 'block'; this.canvas.style.imageRendering = 'pixelated';
    this.resize();
    if (typeof ResizeObserver !== 'undefined') { this.observer = new ResizeObserver(() => this.resize()); this.observer.observe(this.canvas); }
    else if (typeof window !== 'undefined') window.addEventListener('resize', this.resize);
  }
  get cameraX(): number { return this.scene?.cameraX ?? 0; }
  get logicalScale(): number { return this.scale; }
  setScene(scene: SceneDescription, now = performance.now(), transitionMs = 120): void {
    this.previous = this.scene; this.scene = scene; this.transitionStart = now;
    this.transitionDuration = Math.max(0, Math.min(149, transitionMs));
    if (!this.previous || !this.transitionDuration) this.previous = undefined;
    this.render(now);
  }
  updateScene(scene: Partial<SceneDescription>): void { if (this.scene) this.scene = { ...this.scene, ...scene }; }
  setFrameCallback(callback?: (time: number, delta: number) => void): void { this.callback = callback; }
  render(now = performance.now()): void {
    const ctx = this.context, dpr = Math.min(this.maxDpr, window.devicePixelRatio || 1);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = this.letterboxColor; ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, this.offsetX * dpr, this.offsetY * dpr);
    ctx.imageSmoothingEnabled = false;
    if (this.previous && now - this.transitionStart < this.transitionDuration) {
      this.drawScene(this.previous, now); ctx.save(); ctx.globalAlpha = Math.max(0, (now - this.transitionStart) / this.transitionDuration);
      this.drawScene(this.scene, now); ctx.restore();
    } else { this.previous = undefined; this.drawScene(this.scene, now); }
  }
  start(): void { if (this.running) return; this.running = true; this.lastFrame = performance.now(); this.raf = requestAnimationFrame(this.tick); }
  stop(): void { this.running = false; cancelAnimationFrame(this.raf); }
  destroy(): void { this.stop(); this.observer?.disconnect(); if (!this.observer && typeof window !== 'undefined') window.removeEventListener('resize', this.resize); }
  toLogical(clientX: number, clientY: number): { x: number; y: number } | null {
    const rect = this.canvas.getBoundingClientRect();
    const x = (clientX - rect.left - this.offsetX) / this.scale, y = (clientY - rect.top - this.offsetY) / this.scale;
    return x < 0 || y < 0 || x >= LOGICAL_WIDTH || y >= LOGICAL_HEIGHT ? null : { x, y };
  }
  private readonly resize = (): void => {
    const rect = this.canvas.getBoundingClientRect(), w = rect.width || this.canvas.clientWidth || LOGICAL_WIDTH, h = rect.height || this.canvas.clientHeight || LOGICAL_HEIGHT;
    const dpr = Math.min(this.maxDpr, window.devicePixelRatio || 1);
    this.canvas.width = Math.max(1, Math.round(w * dpr)); this.canvas.height = Math.max(1, Math.round(h * dpr));
    const fit = Math.min(w / LOGICAL_WIDTH, h / LOGICAL_HEIGHT);
    this.scale = fit >= 1 ? Math.floor(fit) : fit;
    this.offsetX = Math.floor((w - LOGICAL_WIDTH * this.scale) / 2); this.offsetY = Math.floor((h - LOGICAL_HEIGHT * this.scale) / 2); this.render();
  };
  private readonly tick = (now: number): void => {
    if (!this.running) return; const delta = Math.min(100, now - this.lastFrame); this.lastFrame = now;
    this.callback?.(now, delta); this.render(now); this.raf = requestAnimationFrame(this.tick);
  };
  private drawScene(scene: SceneDescription | undefined, now: number): void {
    if (!scene) return; const ctx = this.context, cameraX = scene.cameraX ?? 0;
    if (scene.background) {
      const source = scene.background as HTMLImageElement;
      ctx.drawImage(scene.background, -cameraX, 0, scene.backgroundWidth ?? source.naturalWidth ?? LOGICAL_WIDTH, scene.backgroundHeight ?? source.naturalHeight ?? LOGICAL_HEIGHT);
    }
    const sprites = [...(scene.sprites ?? [])].sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0));
    for (const raw of sprites) {
      const sprite: SpritePlacement = this.animator.withBob(raw, now); ctx.save(); ctx.globalAlpha = sprite.alpha ?? 1;
      if (sprite.chromaKey) this.drawKeyedSprite(sprite, cameraX);
      else ctx.drawImage(sprite.image, sprite.x - cameraX, sprite.y, sprite.width, sprite.height);
      ctx.restore();
    }
  }
  private drawKeyedSprite(sprite: SpritePlacement, cameraX: number): void {
    const scratch = document.createElement('canvas'); scratch.width = Math.max(1, Math.round(sprite.width)); scratch.height = Math.max(1, Math.round(sprite.height));
    const sctx = scratch.getContext('2d'); if (!sctx) return; sctx.imageSmoothingEnabled = false;
    sctx.drawImage(sprite.image, 0, 0, scratch.width, scratch.height);
    const pixels = sctx.getImageData(0, 0, scratch.width, scratch.height), d = pixels.data;
    for (let i = 0; i < d.length; i += 4) if (isChromaKeyColor(d[i], d[i + 1], d[i + 2])) d[i + 3] = 0;
    sctx.putImageData(pixels, 0, 0); this.context.drawImage(scratch, sprite.x - cameraX, sprite.y, sprite.width, sprite.height);
  }
}
