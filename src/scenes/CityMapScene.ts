import { asset, background, frameAsset, hit, HUB_PLACEMENTS, sprite } from '../data/placements_hubs.js';
export class CityMapScene {
  readonly module: number;
  constructor(private readonly navigate: (module: number) => void, module: 11 | 16 = 11) { this.module = module; }
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, this.module);
    const routes = HUB_PLACEMENTS[this.module];
    const overlays = this.module === 11 ? [0, 1, 2] : [2, 3, 4];
    routes.slice(0, 3).forEach((p, i) => sprite(ctx, this.module === 11 ? frameAsset(11, overlays[i], 0) : asset(16, overlays[i]), p.x, p.y, p.w, p.h));
  }
  pointerDown(x: number, y: number): void { for (const p of HUB_PLACEMENTS[this.module]) if (hit(x, y, p)) { this.navigate(p.nav!); return; } }
}
