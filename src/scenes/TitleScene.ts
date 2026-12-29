import { titleGround } from '../data/placements_hubs.js';

/** Original 1996 title lockup, rendered at the game's 640x480 logical size. */
export class TitleScene {
  constructor(private readonly navigate: (module: number) => void) {}
  render(ctx: CanvasRenderingContext2D): void {
    titleGround(ctx);
    ctx.save();
    // Broad yellow construction plate and black keyline behind the wordmark.
    ctx.fillStyle = '#000'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(117, 194); ctx.lineTo(528, 194); ctx.lineTo(596, 228); ctx.lineTo(560, 278); ctx.lineTo(81, 278); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd300'; ctx.beginPath(); ctx.moveTo(126, 201); ctx.lineTo(519, 201); ctx.lineTo(582, 226); ctx.lineTo(552, 269); ctx.lineTo(91, 269); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = '#050505'; ctx.fillStyle = '#c90030';
    ctx.beginPath(); ctx.roundRect(112, 137, 430, 131, 18); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.roundRect(121, 146, 412, 113, 12); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 82px Georgia, serif'; ctx.fillText('Tonka', 326, 202);
    ctx.font = '900 66px Arial Black, Impact, sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = '#000';
    ctx.strokeText('CONSTRUCTION', 320, 307); ctx.fillStyle = '#fff'; ctx.fillText('CONSTRUCTION', 320, 307);
    ctx.restore();
  }
  pointerDown(_x: number, _y: number): void { this.navigate(15); }
}
