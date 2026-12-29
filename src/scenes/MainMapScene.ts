import { asset, background, hit, HUB_PLACEMENTS, sprite } from '../data/placements_hubs.js';
export class MainMapScene {
  constructor(private readonly navigate: (module: number) => void) {}
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, 10);
    // The background is the original mural. The time clock is a separate overlay.
    sprite(ctx, asset(10, 43), 14, 345);
  }
  pointerDown(x: number, y: number): void { for (const p of HUB_PLACEMENTS[10]) if (hit(x, y, p)) { this.navigate(p.nav!); return; } }
}
