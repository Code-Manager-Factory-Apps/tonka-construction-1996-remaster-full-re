import {
  CERTIFICATE_PLACEMENTS,
  helpBackgroundPath,
  overlayPath,
  type CertificatePlacement,
} from '../data/placements_help_certs';
import { gameStore, type GameStore } from '../state/gameStore';

export interface CertificateSceneOptions {
  moduleId: number;
  playerName?: string;
  date?: Date;
  store?: GameStore;
  onNavigate: (moduleId: number) => void;
  pixelMode?: 'classic' | 'remaster';
  imageForPath?: (path: string) => HTMLImageElement;
}

/** Original full-screen award illustration with a small Times-style signature. */
export class CertificateScene {
  private readonly images = new Map<string, HTMLImageElement>();
  private readonly imageForPath: (path: string) => HTMLImageElement;
  private readonly placement: CertificatePlacement;
  private readonly background: HTMLImageElement;
  private readonly store: GameStore;
  private readonly name: string;
  private readonly date: string;
  private awarded = false;

  constructor(private readonly options: CertificateSceneOptions) {
    const placement = CERTIFICATE_PLACEMENTS[options.moduleId];
    if (!placement) throw new Error(`Unknown certificate module ${options.moduleId}`);
    this.placement = placement;
    this.store = options.store ?? gameStore;
    this.name = (options.playerName ?? this.store.getActiveCard().name).trim().slice(0, 16);
    this.date = (options.date ?? new Date()).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
    this.imageForPath = options.imageForPath ?? ((path) => {
      let image = this.images.get(path);
      if (!image) {
        image = new Image(); image.src = path; this.images.set(path, image);
      }
      return image;
    });
    this.background = this.imageForPath(helpBackgroundPath(options.moduleId, options.pixelMode ?? 'classic'));
    void this.recordAward();
  }

  private async recordAward(): Promise<void> {
    if (this.options.moduleId === 68 && !this.store.isMasterBuilderUnlocked()) return;
    await this.store.awardCertificate(this.options.moduleId as 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68);
    if (this.options.moduleId >= 61 && this.options.moduleId <= 66) {
      await this.store.stampSite((this.options.moduleId - 60) as 1 | 2 | 3 | 4 | 5 | 6);
    }
    this.awarded = true;
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.clearRect(0, 0, 640, 480);
    if (this.background.complete && this.background.naturalWidth) ctx.drawImage(this.background, 0, 0, 640, 480);

    // Keep the 1996 printed lettering untouched; use the open plaque area only.
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#34200f';
    ctx.strokeStyle = '#f6dfb0';
    ctx.lineWidth = 0.7;
    ctx.font = 'bold 22px "Times New Roman", Times, serif';
    const fit = this.fitText(ctx, this.name || 'BUILDER', this.placement.maxNameWidth);
    ctx.font = `bold ${fit}px "Times New Roman", Times, serif`;
    ctx.strokeText(this.name || 'BUILDER', this.placement.nameX, this.placement.nameY, this.placement.maxNameWidth);
    ctx.fillText(this.name || 'BUILDER', this.placement.nameX, this.placement.nameY, this.placement.maxNameWidth);
    ctx.font = 'italic 13px "Times New Roman", Times, serif';
    ctx.strokeText(this.date, this.placement.dateX, this.placement.dateY, this.placement.maxNameWidth);
    ctx.fillText(this.date, this.placement.dateX, this.placement.dateY, this.placement.maxNameWidth);

    // The original PRINT plate doubles as the click-to-continue control.
    const printPlate = this.imageForPath(overlayPath(this.options.moduleId, 1));
    if (printPlate.complete && printPlate.naturalWidth) {
      ctx.drawImage(printPlate, this.placement.printX, this.placement.printY,
        this.placement.printW, this.placement.printH);
    }
    ctx.restore();
  }

  handlePointerDown(x: number, y: number): boolean {
    if (x >= this.placement.printX && y >= this.placement.printY) {
      if (this.options.moduleId === 68 && !this.awarded) return true;
      this.options.onNavigate(this.placement.continueModuleId);
      return true;
    }
    return false;
  }

  onPointerDown(x: number, y: number): boolean { return this.handlePointerDown(x, y); }

  private fitText(ctx: CanvasRenderingContext2D, text: string, width: number): number {
    for (let size = 22; size >= 13; size--) {
      ctx.font = `bold ${size}px "Times New Roman", Times, serif`;
      if (ctx.measureText(text).width <= width) return size;
    }
    return 13;
  }
}
