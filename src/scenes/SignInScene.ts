import { background, hit, HUB_PLACEMENTS } from '../data/placements_hubs.js';
export class SignInScene {
  constructor(private readonly navigate: (module: number) => void) {}
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, 15);
    // The trailer, pickup and punch clock are painted into the original background.
  }
  pointerDown(x: number, y: number): void {
    for (const r of HUB_PLACEMENTS[15]) if (hit(x, y, r)) { this.navigate(r.nav!); return; }
    this.navigate(13);
  }
}
