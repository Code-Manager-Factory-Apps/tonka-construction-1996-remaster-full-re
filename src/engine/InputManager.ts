import type { CursorKind, Hotspot, Point } from './types';
export interface InputManagerOptions { canvas: HTMLCanvasElement; toLogical: (clientX: number, clientY: number) => Point | null; getHotspots: () => readonly Hotspot[]; cursors?: Partial<Record<CursorKind, string>> }
const DEFAULT_CURSORS: Record<CursorKind, string> = { default: 'default', pointer: 'pointer', glove: 'grab', wrench: 'pointer' };
export class InputManager {
  private readonly canvas: HTMLCanvasElement; private readonly toLogical: InputManagerOptions['toLogical']; private readonly getHotspots: InputManagerOptions['getHotspots'];
  private readonly cursors: Record<CursorKind, string>; private active?: Hotspot; private pointer?: Point;
  constructor(options: InputManagerOptions) {
    this.canvas = options.canvas; this.toLogical = options.toLogical; this.getHotspots = options.getHotspots; this.cursors = { ...DEFAULT_CURSORS, ...options.cursors };
    this.canvas.addEventListener('pointermove', this.onMove); this.canvas.addEventListener('pointerdown', this.onDown); this.canvas.addEventListener('pointerleave', this.onLeave); this.canvas.addEventListener('pointercancel', this.onLeave);
  }
  get logicalPointer(): Point | undefined { return this.pointer; }
  get hoveredHotspot(): Hotspot | undefined { return this.active; }
  hitTest(point: Point): Hotspot | undefined { return [...this.getHotspots()].reverse().find(h => h.enabled !== false && point.x >= h.x && point.y >= h.y && point.x <= h.x + h.width && point.y <= h.y + h.height); }
  destroy(): void { this.canvas.removeEventListener('pointermove', this.onMove); this.canvas.removeEventListener('pointerdown', this.onDown); this.canvas.removeEventListener('pointerleave', this.onLeave); this.canvas.removeEventListener('pointercancel', this.onLeave); this.setActive(undefined); }
  private readonly onMove = (e: PointerEvent): void => { const p = this.toLogical(e.clientX, e.clientY); this.pointer = p ?? undefined; this.setActive(p ? this.hitTest(p) : undefined); };
  private readonly onDown = (e: PointerEvent): void => { const p = this.toLogical(e.clientX, e.clientY); if (!p) return; this.pointer = p; const h = this.hitTest(p); this.setActive(h); if (h?.onClick) { e.preventDefault(); h.onClick(p, e.pointerType === 'touch' ? 'touch' : 'mouse'); } };
  private readonly onLeave = (): void => { this.pointer = undefined; this.setActive(undefined); };
  private setActive(next?: Hotspot): void { if (next === this.active) return; this.active?.onHover?.(false); this.active = next; next?.onHover?.(true); this.canvas.style.cursor = this.cursors[next?.cursor ?? 'default']; }
}
