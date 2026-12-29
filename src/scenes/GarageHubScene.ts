import { asset, background, hit, HUB_PLACEMENTS, sprite } from '../data/placements_hubs.js';
export class GarageHubScene {
  constructor(private readonly navigate: (module: number) => void) {}
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, 12);
    const route = HUB_PLACEMENTS[12];
    [0, 1, 2].forEach((index, i) => sprite(ctx, asset(12, index), route[i].x, route[i].y));
    sprite(ctx, asset(12, 18), 537, 20);
  }
  pointerDown(x: number, y: number): void { for (const p of HUB_PLACEMENTS[12]) if (hit(x, y, p)) { this.navigate(p.nav!); return; } }
}
