import {
  HELP_BOARD_PLACEMENTS,
  HELP_PANEL_RECTS,
  helpBackgroundPath,
  overlayPath,
} from '../data/placements_help_certs';

export interface HelpBoardSceneOptions {
  moduleId: number;
  /** The module to return to; retained exactly as supplied by the caller. */
  callerModuleId: number;
  onNavigate: (moduleId: number) => void;
  pixelMode?: 'classic' | 'remaster';
  imageForPath?: (path: string) => HTMLImageElement;
}

/** Original yellow hazard board with its four animated CD-ROM instruction panels. */
export class HelpBoardScene {
  private readonly images = new Map<string, HTMLImageElement>();
  private readonly imageForPath: (path: string) => HTMLImageElement;
  private readonly layout;
  private readonly bg: HTMLImageElement;

  constructor(private readonly options: HelpBoardSceneOptions) {
    this.layout = HELP_BOARD_PLACEMENTS[options.moduleId];
    if (!this.layout) throw new Error(`Unknown help board module ${options.moduleId}`);
    this.imageForPath = options.imageForPath ?? ((path) => {
      let image = this.images.get(path);
      if (!image) {
        image = new Image();
        image.src = path;
        this.images.set(path, image);
      }
      return image;
    });
    const mode = options.pixelMode ?? 'classic';
    this.bg = this.imageForPath(helpBackgroundPath(options.moduleId, mode));
  }

  render(ctx: CanvasRenderingContext2D, timeSec = 0): void {
    ctx.save();
    ctx.clearRect(0, 0, 640, 480);
    if (this.bg.complete && this.bg.naturalWidth) ctx.drawImage(this.bg, 0, 0, 640, 480);
    const frame = Math.floor(timeSec * 2) % 2;
    this.layout.panelOverlays.forEach((overlay, i) => {
      const box = HELP_PANEL_RECTS[i];
      const art = this.imageForPath(overlayPath(this.options.moduleId, overlay, frame));
      if (art.complete && art.naturalWidth) ctx.drawImage(art, box.x, box.y, box.w, box.h);
      const caption = this.imageForPath(overlayPath(this.options.moduleId, this.layout.captionOverlays[i]));
      if (caption.complete && caption.naturalWidth) {
        const w = Math.min(caption.naturalWidth, 206);
        const h = caption.naturalHeight * w / caption.naturalWidth;
        ctx.drawImage(caption, box.x + (box.w - w) / 2, box.y + box.h + 4, w, h);
      }
    });
    this.drawReturn(ctx);
    ctx.restore();
  }

  handlePointerDown(x: number, y: number): boolean {
    if (x <= 68 && y <= 76) {
      this.options.onNavigate(this.options.callerModuleId);
      return true;
    }
    return false;
  }

  /** Compatibility alias for scene managers that dispatch click events. */
  onPointerDown(x: number, y: number): boolean { return this.handlePointerDown(x, y); }

  private drawReturn(ctx: CanvasRenderingContext2D): void {
    const icon = this.imageForPath(overlayPath(this.options.moduleId, 20));
    if (icon.complete && icon.naturalWidth) {
      ctx.drawImage(icon, 22, 18, 38, 36);
      return;
    }
    ctx.fillStyle = '#ffd000';
    ctx.strokeStyle = '#151515';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 10); ctx.lineTo(62, 32); ctx.lineTo(40, 54); ctx.lineTo(18, 32); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.font = 'bold 24px serif'; ctx.textAlign = 'center'; ctx.fillText('↩', 40, 40);
  }
}
