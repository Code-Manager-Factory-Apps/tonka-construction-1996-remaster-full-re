import type { ContourData, PathData, Point } from './types';
export class CameraController {
  private x = 0; private targetX = 0; private maxX = 0; private speed = 520;
  private contour: number[] = []; private waypoints: Point[] = []; private segment = 0; private progress = 0;
  constructor(sceneWidth = 640) { this.setSceneSize(sceneWidth); }
  get cameraX(): number { return this.x; }
  get cameraY(): number { return this.contourY(this.x); }
  setSceneSize(width: number): void { this.maxX = Math.max(0, width - 640); this.x = Math.min(this.x, this.maxX); this.targetX = Math.min(this.targetX, this.maxX); }
  setSpeed(pixelsPerSecond: number): void { this.speed = Math.max(1, pixelsPerSecond); }
  setContour(data?: ContourData | number[]): void {
    const raw = Array.isArray(data) ? data : ((data?.frames ?? data?.points ?? []) as Array<Point | number[]>);
    this.contour = raw.map(v => typeof v === 'number' ? v : Array.isArray(v) ? Number(v[1] ?? 0) : Number(v.y ?? 0));
  }
  setPath(data?: PathData | Point[]): void {
    const pts: Point[] = Array.isArray(data) ? data : (data?.segments ?? []).flat();
    this.waypoints = pts.map(p => Array.isArray(p) ? { x: Number(p[0]), y: Number(p[1]) } : { x: Number(p.x), y: Number(p.y) }).filter(p => Number.isFinite(p.x) && Number.isFinite(p.y)); this.segment = 0; this.progress = 0;
  }
  moveTo(x: number): void { this.targetX = Math.max(0, Math.min(this.maxX, x)); }
  panBy(delta: number): void { this.moveTo(this.targetX + delta); }
  panLeft(): void { this.panBy(-640); }
  panRight(): void { this.panBy(640); }
  update(deltaMs: number): number { const step = this.speed * Math.max(0, deltaMs) / 1000, remaining = this.targetX - this.x; this.x = Math.abs(remaining) <= step ? this.targetX : this.x + Math.sign(remaining) * step; return this.x; }
  contourY(worldX: number): number {
    if (!this.contour.length) return 0; const p = Math.max(0, Math.min(this.contour.length - 1, worldX)), i = Math.floor(p), f = p - i;
    return this.contour[i] + ((this.contour[Math.min(i + 1, this.contour.length - 1)] ?? this.contour[i]) - this.contour[i]) * f;
  }
  currentWaypoint(): Point | undefined { return this.waypoints[this.segment]; }
  advanceWaypoint(distance: number): Point | undefined {
    if (this.waypoints.length < 2) return this.waypoints[0]; let left = Math.max(0, distance);
    while (left > 0 && this.segment < this.waypoints.length - 1) {
      const a = this.waypoints[this.segment], b = this.waypoints[this.segment + 1], len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const take = Math.min(left, len - this.progress); this.progress += take; left -= take; if (this.progress >= len) { this.segment++; this.progress = 0; }
    }
    const a = this.waypoints[this.segment], b = this.waypoints[Math.min(this.segment + 1, this.waypoints.length - 1)];
    if (!b) return a; const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, t = this.progress / len; return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }
}
