/**
 * Master Scene Registry for Tonka Construction (1996 Remaster).
 * Registers all 36 original CD-ROM modules (01-16, 51-59, 61-68, 71, 81, 91)
 * plus the recreated 1996 Title screen (00).
 */

import type { ModuleId } from '../state/saveSchema';
import { QuarrySiteScene } from './QuarrySiteScene';
import { AvalancheSiteScene } from './AvalancheSiteScene';
import { DesertSiteScene } from './DesertSiteScene';

export type ModuleCategory =
  | 'title'
  | 'hub'
  | 'site'
  | 'garage'
  | 'drive'
  | 'help'
  | 'certificate'
  | 'info';

export interface ModuleDescriptor {
  readonly id: ModuleId;
  readonly code: string;
  readonly title: string;
  readonly category: ModuleCategory;
  readonly bgWidth: number;
  readonly bgHeight: number;
  readonly navModules: readonly ModuleId[];
  readonly ambientAudio: string | null;
}

export interface SceneContext {
  navigateTo(moduleId: number): void;
  goBack(): void;
  playSfx(name: string): void;
  playAmbient(name: string): void;
  stampSite(siteId: number): void;
  completeSite(siteId: number): void;
  isClassicMode(): boolean;
  getPlayerName(): string;
  setCursor(cursor: string): void;
}

export interface GameScene {
  readonly moduleId: number;
  enter?(ctx: SceneContext): void;
  onEnter?(ctx: SceneContext): void;
  exit?(): void;
  onExit?(): void;
  update(dt: number): void;
  render(ctx2d: CanvasRenderingContext2D): void;
  handlePointerMove?(x: number, y: number): void;
  handlePointerDown?(x: number, y: number): void;
  handlePointerUp?(x?: number, y?: number): void;
  handleKeyDown?(key: string): void;
  handleKeyUp?(key: string): void;
}

export const ALL_REGISTERED_MODULES: readonly ModuleDescriptor[] = [
  { id: 0, code: '00', title: 'Tonka Construction — Title', category: 'title', bgWidth: 640, bgHeight: 480, navModules: [15, 13, 10], ambientAudio: null },
  { id: 1, code: '01', title: 'Quarry Site', category: 'site', bgWidth: 1280, bgHeight: 480, navModules: [14, 51, 61, 10], ambientAudio: 'AMBNT1.WAV' },
  { id: 2, code: '02', title: 'Mount Tonka Avalanche', category: 'site', bgWidth: 1920, bgHeight: 480, navModules: [14, 52, 62, 10], ambientAudio: 'AMBNT2.WAV' },
  { id: 3, code: '03', title: 'Desert Highway', category: 'site', bgWidth: 1908, bgHeight: 480, navModules: [10, 14, 53, 63], ambientAudio: 'AMBNT3.WAV' },
  { id: 4, code: '04', title: 'TonkaCity Park', category: 'site', bgWidth: 640, bgHeight: 480, navModules: [14, 54, 64, 11], ambientAudio: 'AMBNT4.WAV' },
  { id: 5, code: '05', title: 'Castle Construction', category: 'site', bgWidth: 640, bgHeight: 480, navModules: [14, 55, 65, 11], ambientAudio: 'AMBNT5.WAV' },
  { id: 6, code: '06', title: 'Hi-Rise Tower', category: 'site', bgWidth: 640, bgHeight: 480, navModules: [11, 14, 56, 66], ambientAudio: 'AMBNT6.WAV' },
  { id: 7, code: '07', title: 'Monster Truck Bay', category: 'garage', bgWidth: 640, bgHeight: 480, navModules: [12, 14, 57, 71], ambientAudio: 'AMBNT7.WAV' },
  { id: 8, code: '08', title: 'Bulldozer Bay', category: 'garage', bgWidth: 640, bgHeight: 480, navModules: [12, 14, 58, 81], ambientAudio: 'AMBNT8.WAV' },
  { id: 9, code: '09', title: 'Road Grader Bay', category: 'garage', bgWidth: 640, bgHeight: 480, navModules: [12, 14, 59, 91], ambientAudio: 'AMBNT9.WAV' },
  { id: 10, code: '10', title: 'Main Construction Map', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [1, 2, 3, 11, 12, 13, 68], ambientAudio: 'AMBNT10.WAV' },
  { id: 11, code: '11', title: 'TonkaCity Map', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [4, 5, 6, 55, 10], ambientAudio: 'AMBNT11.WAV' },
  { id: 12, code: '12', title: 'Tonka Garage Hub', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [7, 8, 9, 67, 10], ambientAudio: 'AMBNT12.WAV' },
  { id: 13, code: '13', title: 'Player Time Card', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [10], ambientAudio: 'AMBNT13.WAV' },
  { id: 14, code: '14', title: 'Vehicle Information', category: 'info', bgWidth: 640, bgHeight: 480, navModules: [], ambientAudio: 'AMBNT14.WAV' },
  { id: 15, code: '15', title: 'Sign-In Trailer & Punch Clock', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [13, 10], ambientAudio: null },
  { id: 16, code: '16', title: 'TonkaCity Overview', category: 'hub', bgWidth: 640, bgHeight: 480, navModules: [4, 5, 6, 11], ambientAudio: null },
  { id: 51, code: '51', title: 'Help: Quarry', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [1], ambientAudio: 'AMBNT51.WAV' },
  { id: 52, code: '52', title: 'Help: Avalanche', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [2], ambientAudio: 'AMBNT52.WAV' },
  { id: 53, code: '53', title: 'Help: Desert Highway', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [3], ambientAudio: 'AMBNT53.WAV' },
  { id: 54, code: '54', title: 'Help: TonkaCity Park', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [4], ambientAudio: 'AMBNT54.WAV' },
  { id: 55, code: '55', title: 'Help: Castle', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [5], ambientAudio: 'AMBNT55.WAV' },
  { id: 56, code: '56', title: 'Help: Hi-Rise', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [6], ambientAudio: 'AMBNT56.WAV' },
  { id: 57, code: '57', title: 'Help: Monster Truck Bay', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [7], ambientAudio: 'AMBNT57.WAV' },
  { id: 58, code: '58', title: 'Help: Bulldozer Bay', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [8], ambientAudio: 'AMBNT58.WAV' },
  { id: 59, code: '59', title: 'Help: Road Grader Bay', category: 'help', bgWidth: 640, bgHeight: 480, navModules: [9], ambientAudio: 'AMBNT59.WAV' },
  { id: 61, code: '61', title: 'Certificate: Quarry Master', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [1], ambientAudio: 'AMBNT61.WAV' },
  { id: 62, code: '62', title: 'Certificate: Mount Tonka Rescue Team', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [2], ambientAudio: 'AMBNT62.WAV' },
  { id: 63, code: '63', title: 'Certificate: Master Road Builder', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [3], ambientAudio: 'AMBNT63.WAV' },
  { id: 64, code: '64', title: 'Certificate: TonkaCity Park Dedication', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [4], ambientAudio: 'AMBNT64.WAV' },
  { id: 65, code: '65', title: 'Certificate: Master Stonemason', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [5], ambientAudio: 'AMBNT65.WAV' },
  { id: 66, code: '66', title: 'Certificate: Construction Engineer', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [6], ambientAudio: 'AMBNT66.WAV' },
  { id: 67, code: '67', title: 'Certificate: Master Tonka Mechanic', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [12], ambientAudio: null },
  { id: 68, code: '68', title: 'Trophy: Master Builder Finale', category: 'certificate', bgWidth: 640, bgHeight: 480, navModules: [10], ambientAudio: 'AMBNT68.WAV' },
  { id: 71, code: '71', title: 'Drive: Monster Truck', category: 'drive', bgWidth: 640, bgHeight: 480, navModules: [7, 12], ambientAudio: null },
  { id: 81, code: '81', title: 'Drive: Bulldozer', category: 'drive', bgWidth: 640, bgHeight: 480, navModules: [8, 12], ambientAudio: null },
  { id: 91, code: '91', title: 'Drive: Road Grader', category: 'drive', bgWidth: 640, bgHeight: 480, navModules: [9, 12], ambientAudio: null },
];

export const MODULE_REGISTRY: ReadonlyMap<ModuleId, ModuleDescriptor> = new Map(
  ALL_REGISTERED_MODULES.map((entry) => [entry.id, entry])
);

export function getModuleDescriptor(moduleId: number): ModuleDescriptor | undefined {
  return MODULE_REGISTRY.get(moduleId as ModuleId);
}

type SceneConstructor = new (...args: unknown[]) => GameScene;

interface SceneGlobModule {
  default?: SceneConstructor;
  [key: string]: unknown;
}

const sceneGlobMap = (
  import.meta as unknown as {
    glob?: (pattern: string) => Record<string, () => Promise<SceneGlobModule>>;
  }
).glob?.('./*Scene.ts') ?? {};

const DYNAMIC_SCENE_MAPPING: Readonly<Record<number, { file: string; exportName: string; arg?: number }>> = {
  0: { file: './TitleScene.ts', exportName: 'TitleScene' },
  4: { file: './ParkSiteScene.ts', exportName: 'ParkSiteScene' },
  5: { file: './CastleSiteScene.ts', exportName: 'CastleSiteScene' },
  6: { file: './HiRiseSiteScene.ts', exportName: 'HiRiseSiteScene' },
  7: { file: './GarageBayScene.ts', exportName: 'GarageBayScene', arg: 7 },
  8: { file: './GarageBayScene.ts', exportName: 'GarageBayScene', arg: 8 },
  9: { file: './GarageBayScene.ts', exportName: 'GarageBayScene', arg: 9 },
  10: { file: './MainMapScene.ts', exportName: 'MainMapScene' },
  11: { file: './CityMapScene.ts', exportName: 'CityMapScene', arg: 11 },
  12: { file: './GarageHubScene.ts', exportName: 'GarageHubScene' },
  13: { file: './TimeCardScene.ts', exportName: 'TimeCardScene' },
  14: { file: './VehicleInfoScene.ts', exportName: 'VehicleInfoScene' },
  15: { file: './SignInScene.ts', exportName: 'SignInScene' },
  16: { file: './CityMapScene.ts', exportName: 'CityMapScene', arg: 16 },
  71: { file: './VehicleDriveScene.ts', exportName: 'VehicleDriveScene', arg: 71 },
  81: { file: './VehicleDriveScene.ts', exportName: 'VehicleDriveScene', arg: 81 },
  91: { file: './VehicleDriveScene.ts', exportName: 'VehicleDriveScene', arg: 91 },
};

async function tryLoadSiblingScene(moduleId: ModuleId): Promise<GameScene | null> {
  let target = DYNAMIC_SCENE_MAPPING[moduleId];
  if (!target) {
    if (moduleId >= 51 && moduleId <= 59) {
      target = { file: './HelpBoardScene.ts', exportName: 'HelpBoardScene', arg: moduleId };
    } else if (moduleId >= 61 && moduleId <= 68) {
      target = { file: './CertificateScene.ts', exportName: 'CertificateScene', arg: moduleId };
    }
  }
  if (!target) return null;

  const loader = sceneGlobMap[target.file];
  if (!loader) return null;

  try {
    const mod = await loader();
    const Ctor = (mod[target.exportName] ?? mod.default) as SceneConstructor | undefined;
    if (typeof Ctor !== 'function') return null;
    return target.arg !== undefined ? new Ctor(target.arg) : new Ctor();
  } catch {
    return null;
  }
}

/**
 * Recreated 1996 "Tonka CONSTRUCTION" Title Screen matching refshots/s1.png.
 * Used when booting into Module 0 (or if TitleScene.ts is not yet merged).
 */
class TitleLockupScene implements GameScene {
  public readonly moduleId = 0;
  private ctx: SceneContext | null = null;
  private timeSec = 0;
  private hoveredButton: 'start' | 'cards' | 'map' | null = null;

  private readonly startBtn = { x: 215, y: 318, w: 210, h: 52 };
  private readonly cardsBtn = { x: 148, y: 392, w: 162, h: 38 };
  private readonly mapBtn = { x: 330, y: 392, w: 162, h: 38 };

  public enter(ctx: SceneContext): void {
    this.ctx = ctx;
    this.timeSec = 0;
  }

  public exit(): void {
    this.ctx?.setCursor('default');
  }

  public update(dt: number): void {
    this.timeSec += Math.min(dt, 0.05);
  }

  private hit(x: number, y: number): 'start' | 'cards' | 'map' | null {
    const inRect = (r: { x: number; y: number; w: number; h: number }) =>
      x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
    if (inRect(this.startBtn)) return 'start';
    if (inRect(this.cardsBtn)) return 'cards';
    if (inRect(this.mapBtn)) return 'map';
    return null;
  }

  public handlePointerMove(x: number, y: number): void {
    this.hoveredButton = this.hit(x, y);
    this.ctx?.setCursor(this.hoveredButton ? 'pointer' : 'default');
  }

  public handlePointerDown(x: number, y: number): void {
    const target = this.hit(x, y);
    if (!target) return;
    this.ctx?.playSfx('btnClick1');
    if (target === 'start') {
      this.ctx?.navigateTo(15);
    } else if (target === 'cards') {
      this.ctx?.navigateTo(13);
    } else {
      this.ctx?.navigateTo(10);
    }
  }

  public handleKeyDown(key: string): void {
    if (key === 'Enter' || key === ' ') {
      this.ctx?.playSfx('btnClick1');
      this.ctx?.navigateTo(15);
    }
  }

  public render(ctx2d: CanvasRenderingContext2D): void {
    // 1996 construction sky & earth backdrop
    const sky = ctx2d.createLinearGradient(0, 0, 0, 320);
    sky.addColorStop(0, '#4f86c6');
    sky.addColorStop(1, '#b5d6f2');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, 640, 320);

    // Distant dirt & quarry berm silhouettes
    ctx2d.fillStyle = '#9c7848';
    ctx2d.beginPath();
    ctx2d.moveTo(0, 320);
    ctx2d.lineTo(0, 260);
    ctx2d.lineTo(140, 232);
    ctx2d.lineTo(295, 255);
    ctx2d.lineTo(480, 224);
    ctx2d.lineTo(640, 248);
    ctx2d.lineTo(640, 320);
    ctx2d.closePath();
    ctx2d.fill();

    // Foreground construction gravel & hazard stripe
    ctx2d.fillStyle = '#5a4a38';
    ctx2d.fillRect(0, 316, 640, 164);
    ctx2d.fillStyle = '#33302b';
    ctx2d.fillRect(0, 456, 640, 24);

    // Hazard stripe divider
    for (let sx = -20; sx < 660; sx += 32) {
      ctx2d.fillStyle = (Math.floor(sx / 32) % 2 === 0) ? '#f4c400' : '#1b1b1e';
      ctx2d.fillRect(sx, 312, 32, 8);
    }

    // Iconic 1996 Red Rounded Plate with Yellow Border ("Tonka")
    const plateX = 152;
    const plateY = 58;
    const plateW = 336;
    const plateH = 112;
    const radius = 24;

    ctx2d.save();
    // Drop shadow
    ctx2d.fillStyle = 'rgba(0,0,0,0.45)';
    this.roundRect(ctx2d, plateX + 5, plateY + 6, plateW, plateH, radius);
    ctx2d.fill();

    // Yellow outer border + red plate
    ctx2d.fillStyle = '#c91d1d';
    ctx2d.strokeStyle = '#f4c400';
    ctx2d.lineWidth = 7;
    this.roundRect(ctx2d, plateX, plateY, plateW, plateH, radius);
    ctx2d.fill();
    ctx2d.stroke();

    // White "Tonka" wordmark
    ctx2d.fillStyle = '#ffffff';
    ctx2d.font = '900 72px "Trebuchet MS", "Arial Rounded MT Bold", Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Tonka', 320, plateY + 58);
    ctx2d.restore();

    // Bold black slab "CONSTRUCTION" banner
    ctx2d.save();
    ctx2d.fillStyle = '#141416';
    ctx2d.fillRect(96, 184, 448, 62);
    ctx2d.strokeStyle = '#f4c400';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(96, 184, 448, 62);

    ctx2d.fillStyle = '#f4c400';
    ctx2d.font = '900 40px "Trebuchet MS", Impact, Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONSTRUCTION', 320, 217);
    ctx2d.restore();

    // 1996 Edition tag
    ctx2d.fillStyle = '#1f1b16';
    ctx2d.font = '700 14px "Times New Roman", Times, Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1996 CD-ROM REMASTER  •  CLICK START TO PUNCH IN', 320, 272);

    // Interactive beveled buttons
    const pulse = Math.sin(this.timeSec * 3) * 1.5;
    this.drawBevelButton(
      ctx2d,
      this.startBtn.x,
      this.startBtn.y + (this.hoveredButton === 'start' ? -1 : 0),
      this.startBtn.w,
      this.startBtn.h,
      '#f4c400',
      '#161616',
      'START GAME',
      22,
      this.hoveredButton === 'start'
    );

    if (this.hoveredButton === 'start') {
      ctx2d.strokeStyle = '#ffffff';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(
        this.startBtn.x - 3,
        this.startBtn.y - 4 + pulse * 0.2,
        this.startBtn.w + 6,
        this.startBtn.h + 6
      );
    }

    this.drawBevelButton(
      ctx2d,
      this.cardsBtn.x,
      this.cardsBtn.y,
      this.cardsBtn.w,
      this.cardsBtn.h,
      '#34343a',
      '#f1efe7',
      'TIME CARDS (13)',
      14,
      this.hoveredButton === 'cards'
    );

    this.drawBevelButton(
      ctx2d,
      this.mapBtn.x,
      this.mapBtn.y,
      this.mapBtn.w,
      this.mapBtn.h,
      '#34343a',
      '#f1efe7',
      'MAIN MAP (10)',
      14,
      this.hoveredButton === 'map'
    );

    // Bottom attribution strip
    ctx2d.fillStyle = '#c8c4b8';
    ctx2d.font = '11px "Times New Roman", Times, Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(
      'Unofficial Fan Preservation Build • Original 1996 Art & Audio © Hasbro / Media Station',
      320,
      471
    );
  }

  private roundRect(
    ctx2d: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    ctx2d.beginPath();
    ctx2d.moveTo(x + r, y);
    ctx2d.lineTo(x + w - r, y);
    ctx2d.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx2d.lineTo(x + w, y + h - r);
    ctx2d.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx2d.lineTo(x + r, y + h);
    ctx2d.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx2d.lineTo(x, y + r);
    ctx2d.quadraticCurveTo(x, y, x + r, y);
    ctx2d.closePath();
  }

  private drawBevelButton(
    ctx2d: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    bg: string,
    fg: string,
    label: string,
    fontSize: number,
    hovered: boolean
  ): void {
    ctx2d.fillStyle = hovered ? '#ffd83b' : bg;
    if (!hovered && bg !== '#f4c400') ctx2d.fillStyle = bg;
    if (hovered && bg !== '#f4c400') ctx2d.fillStyle = '#484852';
    ctx2d.fillRect(x, y, w, h);

    ctx2d.strokeStyle = '#ffffff';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(x, y + h);
    ctx2d.lineTo(x, y);
    ctx2d.lineTo(x + w, y);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#111114';
    ctx2d.beginPath();
    ctx2d.moveTo(x + w, y);
    ctx2d.lineTo(x + w, y + h);
    ctx2d.lineTo(x, y + h);
    ctx2d.stroke();

    ctx2d.fillStyle = hovered && bg !== '#f4c400' ? '#f4c400' : fg;
    ctx2d.font = `900 ${fontSize}px "Trebuchet MS", Arial, sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(label, x + w / 2, y + h / 2 + 1);
  }
}

interface NavHotspotRect {
  moduleId: ModuleId;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Fallback 1996 CD module scene using the real extracted background art
 * and module navigation graph from SCENE_MAP.md.
 */
class ModuleBackdropScene implements GameScene {
  public readonly moduleId: ModuleId;
  private readonly descriptor: ModuleDescriptor;
  private ctx: SceneContext | null = null;
  private bgImage: HTMLImageElement | null = null;
  private loadedClassic: boolean | null = null;
  private hotspots: NavHotspotRect[] = [];
  private hoveredModule: ModuleId | 'back' | null = null;

  constructor(descriptor: ModuleDescriptor) {
    this.moduleId = descriptor.id;
    this.descriptor = descriptor;
  }

  public enter(ctx: SceneContext): void {
    this.ctx = ctx;
    this.loadBackground();
    this.buildHotspots();
  }

  public exit(): void {
    this.ctx?.setCursor('default');
  }

  private loadBackground(): void {
    const classic = this.ctx?.isClassicMode() ?? false;
    if (this.bgImage && this.loadedClassic === classic) return;
    this.loadedClassic = classic;
    const img = new Image();
    img.src = classic
      ? `assets/backgrounds_classic/module${this.descriptor.code}_background.png`
      : `assets/backgrounds_remaster/module${this.descriptor.code}_background.webp`;
    this.bgImage = img;
  }

  private buildHotspots(): void {
    const navs = this.descriptor.navModules;
    const btnW = 148;
    const btnH = 32;
    const gap = 8;
    const cols = Math.min(3, Math.max(1, navs.length));
    const totalW = cols * btnW + (cols - 1) * gap;
    const startX = Math.round((640 - totalW) / 2);
    const baseY = 426;

    this.hotspots = navs.map((targetId, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const targetDesc = getModuleDescriptor(targetId);
      const shortTitle = targetDesc ? targetDesc.title : `Module ${targetId}`;
      return {
        moduleId: targetId,
        label: shortTitle.length > 20 ? `${shortTitle.slice(0, 18)}…` : shortTitle,
        x: startX + col * (btnW + gap),
        y: baseY - row * (btnH + 6),
        w: btnW,
        h: btnH,
      };
    });
  }

  public update(_dt: number): void {
    const classic = this.ctx?.isClassicMode() ?? false;
    if (this.loadedClassic !== classic) {
      this.loadBackground();
    }
  }

  private hitTest(x: number, y: number): ModuleId | 'back' | null {
    // Top-left grey diamond back arrow
    if (Math.abs(x - 34) + Math.abs(y - 34) <= 24) {
      return 'back';
    }
    for (const h of this.hotspots) {
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
        return h.moduleId;
      }
    }
    return null;
  }

  public handlePointerMove(x: number, y: number): void {
    this.hoveredModule = this.hitTest(x, y);
    this.ctx?.setCursor(this.hoveredModule !== null ? 'pointer' : 'default');
  }

  public handlePointerDown(x: number, y: number): void {
    const hit = this.hitTest(x, y);
    if (hit === null) return;
    this.ctx?.playSfx('btnClick1');
    if (hit === 'back') {
      this.ctx?.goBack();
    } else {
      this.ctx?.navigateTo(hit);
    }
  }

  public render(ctx2d: CanvasRenderingContext2D): void {
    if (this.bgImage && this.bgImage.complete && this.bgImage.naturalWidth > 0) {
      ctx2d.drawImage(this.bgImage, 0, 0, 640, 480);
    } else {
      ctx2d.fillStyle = '#24221f';
      ctx2d.fillRect(0, 0, 640, 480);
    }

    // Certificate name overlay in Times serif
    if (this.descriptor.category === 'certificate') {
      const name = this.ctx?.getPlayerName() ?? 'BUILDER 1';
      ctx2d.save();
      ctx2d.fillStyle = '#1b1610';
      ctx2d.font = 'bold 26px "Times New Roman", Times, Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(name, 320, 224);
      ctx2d.restore();
    }

    // Top-left grey diamond Back button
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(34, 12);
    ctx2d.lineTo(56, 34);
    ctx2d.lineTo(34, 56);
    ctx2d.lineTo(12, 34);
    ctx2d.closePath();
    ctx2d.fillStyle = this.hoveredModule === 'back' ? '#d4d4d8' : '#9ca3af';
    ctx2d.fill();
    ctx2d.lineWidth = 2;
    ctx2d.strokeStyle = '#18181b';
    ctx2d.stroke();
    ctx2d.fillStyle = '#18181b';
    ctx2d.font = '900 18px "Trebuchet MS", Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('◄', 33, 35);
    ctx2d.restore();

    // Navigation hotspots
    for (const h of this.hotspots) {
      const hovered = this.hoveredModule === h.moduleId;
      ctx2d.fillStyle = hovered ? '#f4c400' : 'rgba(28, 28, 32, 0.88)';
      ctx2d.fillRect(h.x, h.y, h.w, h.h);
      ctx2d.strokeStyle = hovered ? '#18181b' : '#f4c400';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(h.x, h.y, h.w, h.h);

      ctx2d.fillStyle = hovered ? '#18181b' : '#f4c400';
      ctx2d.font = '700 12px "Trebuchet MS", Arial, sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(h.label, h.x + h.w / 2, h.y + h.h / 2);
    }
  }
}

export async function createSceneForModule(moduleId: ModuleId): Promise<GameScene> {
  if (moduleId === 1) return new QuarrySiteScene() as unknown as GameScene;
  if (moduleId === 2) return new AvalancheSiteScene() as unknown as GameScene;
  if (moduleId === 3) return new DesertSiteScene() as unknown as GameScene;

  const sibling = await tryLoadSiblingScene(moduleId);
  if (sibling) return sibling;

  if (moduleId === 0) {
    return new TitleLockupScene();
  }

  const desc = MODULE_REGISTRY.get(moduleId);
  if (!desc) {
    return new TitleLockupScene();
  }
  return new ModuleBackdropScene(desc);
}
