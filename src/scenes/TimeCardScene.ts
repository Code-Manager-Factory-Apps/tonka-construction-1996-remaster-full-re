import { asset, background, frameAsset, sprite, TIME_CARD_STAMP_CELLS } from '../data/placements_hubs.js';
type Card = { name: string; stamps: boolean[] };
const KEY = 'tonka96.timeCards';
const blank = (): Card => ({ name: '', stamps: Array(9).fill(false) });
function readCards(): Card[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (Array.isArray(v) && v.length === 4) return v; } catch { /* start with clean cards */ }
  return [blank(), blank(), blank(), blank()];
}
export class TimeCardScene {
  private cards = readCards(); private selected = 0;
  constructor(private readonly navigate: (module: number) => void) {}
  private save(): void { localStorage.setItem(KEY, JSON.stringify(this.cards)); }
  render(ctx: CanvasRenderingContext2D): void {
    background(ctx, 13);
    sprite(ctx, asset(15, 0), 0, 0, 640, 480);
    sprite(ctx, asset(15, 4), 88, 354);
    const card = this.cards[this.selected];
    ctx.save(); ctx.fillStyle = '#17120c'; ctx.font = '20px Arial, sans-serif'; ctx.textBaseline = 'middle';
    ctx.fillText(card.name || ' ', 145, 78); ctx.restore();
    card.stamps.forEach((done, i) => { if (done) sprite(ctx, frameAsset(13, 6 + Math.min(i, 6), 0), TIME_CARD_STAMP_CELLS[i].x, TIME_CARD_STAMP_CELLS[i].y, TIME_CARD_STAMP_CELLS[i].w, TIME_CARD_STAMP_CELLS[i].h); });
    ctx.save(); ctx.font = 'bold 14px Arial'; ctx.fillStyle = '#7b220e';
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i === this.selected ? '#fff2a3' : '#f5d774'; ctx.fillRect(8 + i * 58, 454, 52, 20); ctx.fillStyle = '#57200d'; ctx.fillText(String(i + 1), 31 + i * 58, 469); }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#9b2b13'; ctx.font = 'bold 12px Georgia, serif'; ctx.fillText('NEW TIME CARD', 505, 465); ctx.restore();
  }
  pointerDown(x: number, y: number): void {
    if (y > 449 && x < 244) { this.selected = Math.max(0, Math.min(3, Math.floor(x / 58))); return; }
    if (x >= 121 && x <= 389 && y >= 57 && y <= 96) { this.editing = true; return; }
    if (x >= 82 && x <= 174 && y >= 352 && y <= 452) { this.navigate(10); return; }
    if (x >= 494 && y >= 448) { this.cards[this.selected] = blank(); this.save(); return; }
    this.editing = false;
  }
  private editing = false;
  keyDown(key: string): void {
    if (!this.editing) return;
    if (key === 'Backspace') this.cards[this.selected].name = this.cards[this.selected].name.slice(0, -1);
    else if (key.length === 1 && /[a-z0-9 ]/i.test(key) && this.cards[this.selected].name.length < 16) this.cards[this.selected].name += key.toUpperCase();
    else return;
    this.save();
  }
  stamp(site: number): void { if (site >= 1 && site <= 9) { this.cards[this.selected].stamps[site - 1] = true; this.save(); } }
}
