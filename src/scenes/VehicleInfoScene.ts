import { asset, background, sprite } from '../data/placements_hubs.js';
const VEHICLES: Record<number, number> = { 1: 1, 2: 11, 3: 7, 4: 2, 5: 11, 6: 5, 7: 10, 8: 2, 9: 4 };
export class VehicleInfoScene {
  private page = 0;
  constructor(private readonly navigate: (module: number) => void, private readonly returnModule = 10) {}
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, 14);
    sprite(ctx, asset(14, 62), 153, 34, 334, 407);
    sprite(ctx, asset(14, VEHICLES[this.page + 1] ?? 1), 227, 92, 186, 168);
    sprite(ctx, asset(14, 63), 22, 407, 56, 55);
    sprite(ctx, asset(14, 64), 562, 407, 56, 55);
  }
  pointerDown(x: number, y: number): void {
    if (y > 392 && x < 92) { this.navigate(this.returnModule); return; }
    if (y > 392 && x > 548) this.page = (this.page + 1) % 9;
    else if (x > 145 && x < 500 && y > 35 && y < 440) this.navigate(this.returnModule);
  }
}
