/**
 * GarageBayScene — Modules 07 (Monster Truck), 08 (Dozer), 09 (Grader)
 *
 * Implements the authentic 1996 Tonka Construction garage bay loop:
 * 1. Assemble missing vehicle parts from the wooden parts tray (tires/tracks,
 *    rollbar/cab, bullbar/blade) using original bay overlays & TRKPART SFX.
 * 2. Tighten all lug/mount bolts with the pneumatic wrench cursor & WRENCH SFX.
 * 3. Completion stamps the bay on the player's time card (site 7/8/9), awards
 *    Certificate 67 (Master Tonka Mechanic), and unlocks:
 *    - The 6-color paint sprayer manifold + soap bucket wash
 *    - The Tonka Key drive button into interior drive screens 71 / 81 / 91
 * 4. Always links cleanly to Help 57/58/59 (cellphone), Info 14 (clipboard),
 *    and Garage Hub 12 (yellow U-turn diamond).
 */

import { AudioManager } from '../audio/AudioManager';
import type { SoundCue } from '../audio/soundMap';
import {
  GARAGE_BAY_CONFIGS,
  type GarageBayConfig,
  type GarageBayModuleId,
  type OverlayPlacement,
  type Rect,
  type RepairPartPlacement,
} from '../data/placements_garage';
import { gameStore } from '../state/gameStore';
import type { ModuleId } from '../state/saveSchema';

export interface SceneContext {
  navigate?: (moduleId: ModuleId, options?: { callerModuleId?: ModuleId }) => void;
  goTo?: (moduleId: ModuleId) => void;
  audio?: AudioManager;
  playSound?: (cue: SoundCue) => void;
  loadImage?: (path: string) => Promise<HTMLImageElement | null>;
  setCursor?: (cursor: string) => void;
}

export interface Scene {
  readonly moduleId: ModuleId;
  onEnter(ctx: SceneContext): void | Promise<void>;
  onExit(ctx: SceneContext): void | Promise<void>;
  update(dt: number, ctx: SceneContext): void;
  render(ctx2d: CanvasRenderingContext2D, ctx: SceneContext): void;
  onPointerMove(x: number, y: number, ctx: SceneContext): void;
  onPointerDown(x: number, y: number, ctx: SceneContext): void;
  onPointerUp?(x: number, y: number, ctx: SceneContext): void;
}

const LOGICAL_WIDTH = 640;
const LOGICAL_HEIGHT = 480;

/** Maps paint canister overlay index (2..7) to vehicle paint frame index. */
const CANISTER_TO_PAINT_FRAME: Readonly<Record<number, number>> = {
  2: 1, // Red
  3: 2, // Orange
  4: 0, // Yellow (factory)
  5: 3, // Green
  6: 4, // Blue
  7: 5, // Purple
};

function pointInRect(x: number, y: number, r: Rect): boolean {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export class GarageBayScene implements Scene {
  readonly moduleId: GarageBayModuleId;
  private readonly config: GarageBayConfig;
  private readonly imageCache = new Map<string, HTMLImageElement>();

  private installedParts = new Set<RepairPartPlacement['id']>();
  private selectedPartId: RepairPartPlacement['id'] | null = null;
  private tightenedBolts = new Set<string>();
  private paintFrame = 0;
  private activeColorFrame: number | null = null;
  private repairsCompleted = false;
  private certAwardedBannerTimer = 0;

  private pointerX = 320;
  private pointerY = 240;
  private toolAnimTimer = 0;
  private hoverId: string | null = null;
  private elapsed = 0;

  constructor(moduleId: GarageBayModuleId) {
    this.moduleId = moduleId;
    this.config = GARAGE_BAY_CONFIGS[moduleId];
  }

  async onEnter(ctx: SceneContext): Promise<void> {
    this.pointerX = 320;
    this.pointerY = 240;
    this.hoverId = null;
    this.toolAnimTimer = 0;

    // Restore completed state if this bay is already stamped on the active time card
    const card = gameStore.getActiveCard();
    if (card.stampedSites.includes(this.config.siteId)) {
      this.installedParts = new Set(this.config.repairParts.map((p) => p.id));
      this.tightenedBolts = new Set(this.config.bolts.map((b) => b.id));
      this.repairsCompleted = true;
    } else {
      this.installedParts.clear();
      this.tightenedBolts.clear();
      this.selectedPartId = null;
      this.repairsCompleted = false;
      this.paintFrame = 0;
      this.activeColorFrame = null;
    }

    if (ctx.audio) {
      void ctx.audio.setModuleAmbient(this.moduleId);
    }

    // Preload background and key bay overlays
    void this.preloadAll(ctx);
  }

  onExit(ctx: SceneContext): void {
    ctx.setCursor?.('default');
  }

  update(dt: number, _ctx: SceneContext): void {
    this.elapsed += dt;
    if (this.toolAnimTimer > 0) {
      this.toolAnimTimer = Math.max(0, this.toolAnimTimer - dt);
    }
    if (this.certAwardedBannerTimer > 0) {
      this.certAwardedBannerTimer = Math.max(0, this.certAwardedBannerTimer - dt);
    }
  }

  onPointerMove(x: number, y: number, ctx: SceneContext): void {
    this.pointerX = x;
    this.pointerY = y;
    this.hoverId = this.hitTestId(x, y);

    if (this.isWrenchActive() && !this.hoverId?.startsWith('nav-')) {
      ctx.setCursor?.('none');
    } else if (this.repairsCompleted && this.activeColorFrame !== null && !this.hoverId?.startsWith('nav-')) {
      ctx.setCursor?.('none');
    } else if (this.hoverId) {
      ctx.setCursor?.('pointer');
    } else {
      ctx.setCursor?.('default');
    }
  }

  onPointerDown(x: number, y: number, ctx: SceneContext): void {
    this.pointerX = x;
    this.pointerY = y;

    // 1. Always-active navigation buttons
    if (pointInRect(x, y, this.config.backArrow)) {
      this.playSfx(ctx, 'btnClick1');
      this.navigateTo(ctx, this.config.garageHubModuleId);
      return;
    }
    if (pointInRect(x, y, this.config.helpButton)) {
      this.playSfx(ctx, 'pageOpen');
      this.navigateTo(ctx, this.config.helpModuleId);
      return;
    }
    if (pointInRect(x, y, this.config.infoButton)) {
      this.playSfx(ctx, 'pageOpen');
      this.navigateTo(ctx, this.config.infoModuleId);
      return;
    }

    // 2. Drive key (unlocked once repairs are complete)
    if (this.repairsCompleted && pointInRect(x, y, this.config.driveKeyButton)) {
      this.playSfx(ctx, 'driveOn');
      this.navigateTo(ctx, this.config.driveModuleId);
      return;
    }

    // 3. Certificate 67 banner click (opens Cert 67 directly if desired)
    if (this.certAwardedBannerTimer > 0 && pointInRect(x, y, { x: 150, y: 12, w: 340, h: 46 })) {
      this.playSfx(ctx, 'btnClick1');
      this.navigateTo(ctx, 67);
      return;
    }

    // 4. Phase 1A: Install parts from tray
    if (!this.allPartsInstalled()) {
      for (const part of this.config.repairParts) {
        if (this.installedParts.has(part.id)) continue;
        if (pointInRect(x, y, part.trayIconOverlay)) {
          // Kid-proof: clicking a tray part either selects it or installs immediately
          if (this.selectedPartId === part.id) {
            this.installPart(part, ctx);
          } else {
            this.selectedPartId = part.id;
            this.installPart(part, ctx);
          }
          return;
        }
        if (this.selectedPartId === part.id && pointInRect(x, y, part.targetRect)) {
          this.installPart(part, ctx);
          return;
        }
      }
      return;
    }

    // 5. Phase 1B: Tighten all bolts with wrench
    if (!this.repairsCompleted) {
      for (const bolt of this.config.bolts) {
        if (this.tightenedBolts.has(bolt.id)) continue;
        const hitRect: Rect = {
          x: bolt.overlay.x - 10,
          y: bolt.overlay.y - 10,
          w: bolt.overlay.w + 20,
          h: bolt.overlay.h + 20,
        };
        if (pointInRect(x, y, hitRect)) {
          this.tightenedBolts.add(bolt.id);
          this.toolAnimTimer = 0.28;
          this.playSfx(ctx, this.tightenedBolts.size % 2 === 0 ? 'wrench2' : 'wrench');
          if (this.allBoltsTightened()) {
            void this.completeBayRepairs(ctx);
          }
          return;
        }
      }
      // Clicking elsewhere with wrench plays a gentle feedback cue
      this.toolAnimTimer = 0.18;
      this.playSfx(ctx, 'wrongPart');
      return;
    }

    // 6. Phase 2: Paint canisters, soap wash & vehicle repainting
    if (pointInRect(x, y, this.config.soapBucket)) {
      this.paintFrame = 0;
      this.activeColorFrame = null;
      this.playSfx(ctx, 'splash');
      return;
    }

    for (const canister of this.config.paintCanisters) {
      if (pointInRect(x, y, canister)) {
        this.activeColorFrame = CANISTER_TO_PAINT_FRAME[canister.index] ?? 0;
        this.toolAnimTimer = 0.2;
        this.playSfx(ctx, 'spray');
        return;
      }
    }

    if (this.activeColorFrame !== null) {
      const vehicleHit: Rect = { x: 80, y: 20, w: 490, h: 330 };
      if (pointInRect(x, y, vehicleHit)) {
        this.paintFrame = this.activeColorFrame;
        this.toolAnimTimer = 0.25;
        this.playSfx(ctx, 'spray');
      }
    }
  }

  render(ctx2d: CanvasRenderingContext2D, ctx: SceneContext): void {
    // 1. Background
    const bgPath = this.getBackgroundPath();
    const bgImg = this.getOrLoad(bgPath, ctx);
    if (bgImg) {
      ctx2d.drawImage(bgImg, 0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    } else {
      ctx2d.fillStyle = '#2d3748';
      ctx2d.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }

    // 2. Vehicle base & paintable layers
    for (const layer of this.config.baseLayers) {
      this.drawOverlay(ctx2d, layer, 0, ctx);
    }

    // Rollbar/cab layers that sit behind/on the body
    for (const part of this.config.repairParts) {
      if (this.installedParts.has(part.id) && (part.id === 'rollbar' || part.id === 'cab')) {
        const frame = part.installedOverlay.frames > 1 ? this.paintFrame % part.installedOverlay.frames : 0;
        this.drawOverlay(ctx2d, part.installedOverlay, frame, ctx);
      }
    }

    for (const layer of this.config.paintableLayers) {
      const frame = layer.frames > 1 ? this.paintFrame % layer.frames : 0;
      this.drawOverlay(ctx2d, layer, frame, ctx);
    }

    // Foreground installed parts (tires, tracks, bullbar, blade)
    for (const part of this.config.repairParts) {
      if (this.installedParts.has(part.id) && part.id !== 'rollbar' && part.id !== 'cab') {
        const frame = part.installedOverlay.frames > 1 ? this.paintFrame % part.installedOverlay.frames : 0;
        this.drawOverlay(ctx2d, part.installedOverlay, frame, ctx);
      }
    }

    // 3. Bolts (shown once all parts are installed)
    if (this.allPartsInstalled()) {
      for (const bolt of this.config.bolts) {
        const tightened = this.tightenedBolts.has(bolt.id);
        this.drawOverlay(ctx2d, bolt.overlay, tightened ? 1 : 0, ctx);
        if (!tightened) {
          // Subtle pulse ring so young players clearly spot loose bolts
          const pulse = 0.45 + 0.35 * Math.sin(this.elapsed * 5);
          ctx2d.save();
          ctx2d.strokeStyle = `rgba(255, 224, 51, ${pulse.toFixed(2)})`;
          ctx2d.lineWidth = 2;
          ctx2d.strokeRect(bolt.overlay.x - 3, bolt.overlay.y - 3, bolt.overlay.w + 6, bolt.overlay.h + 6);
          ctx2d.restore();
        }
      }
    }

    // 4. Bottom UI: Wooden Parts Tray (Phase 1) OR Paint Sprayer + Key (Phase 2)
    if (!this.repairsCompleted) {
      this.drawOverlay(ctx2d, this.config.partsTray, 0, ctx);
      for (const part of this.config.repairParts) {
        if (!this.installedParts.has(part.id)) {
          this.drawOverlay(ctx2d, part.trayIconOverlay, 0, ctx);
          if (this.hoverId === `part-${part.id}`) {
            this.drawHoverBox(ctx2d, part.trayIconOverlay);
          }
        }
      }
    } else {
      this.drawOverlay(ctx2d, this.config.paintManifold, 0, ctx);
      this.drawOverlay(ctx2d, this.config.soapBucket, 0, ctx);
      for (const canister of this.config.paintCanisters) {
        this.drawOverlay(ctx2d, canister, 0, ctx);
        if (this.hoverId === `canister-${canister.index}`) {
          this.drawHoverBox(ctx2d, canister);
        }
      }
      // Unlocked Tonka Key -> Drive 71/81/91
      this.drawOverlay(ctx2d, this.config.driveKeyButton, 0, ctx);
      if (this.hoverId === 'nav-drive') {
        this.drawHoverBox(ctx2d, this.config.driveKeyButton);
      }
    }

    // 5. Persistent Help (57/58/59), Info (14), and Back (12) buttons
    const helpFrame = this.hoverId === 'nav-help' && this.config.helpButton.frames > 1 ? 1 : 0;
    this.drawOverlay(ctx2d, this.config.helpButton, helpFrame, ctx);
    this.drawOverlay(ctx2d, this.config.infoButton, 0, ctx);
    this.drawOverlay(ctx2d, this.config.backArrow, 0, ctx);

    if (this.hoverId === 'nav-back') this.drawHoverBox(ctx2d, this.config.backArrow);
    if (this.hoverId === 'nav-help') this.drawHoverBox(ctx2d, this.config.helpButton);
    if (this.hoverId === 'nav-info') this.drawHoverBox(ctx2d, this.config.infoButton);

    // 6. Repair progress / Certificate 67 toast
    if (this.certAwardedBannerTimer > 0) {
      this.drawCertBanner(ctx2d);
    }

    // 7. Custom 1996 tool cursor (Wrench or Spray Can)
    if (this.isWrenchActive() && !this.hoverId?.startsWith('nav-')) {
      const frame = this.toolAnimTimer > 0 ? 1 : 0;
      this.drawOverlayAt(ctx2d, this.config.wrenchCursor, frame, this.pointerX - 10, this.pointerY - 12, ctx);
    } else if (this.repairsCompleted && this.activeColorFrame !== null && !this.hoverId?.startsWith('nav-')) {
      const frame = this.toolAnimTimer > 0 ? 1 : 0;
      this.drawOverlayAt(ctx2d, this.config.sprayCursor, frame, this.pointerX - 8, this.pointerY - 12, ctx);
    }
  }

  private installPart(part: RepairPartPlacement, ctx: SceneContext): void {
    this.installedParts.add(part.id);
    this.selectedPartId = null;
    this.playSfx(ctx, 'truckPart');
  }

  private allPartsInstalled(): boolean {
    return this.config.repairParts.every((p) => this.installedParts.has(p.id));
  }

  private allBoltsTightened(): boolean {
    return this.config.bolts.every((b) => this.tightenedBolts.has(b.id));
  }

  private isWrenchActive(): boolean {
    return this.allPartsInstalled() && !this.repairsCompleted;
  }

  private async completeBayRepairs(ctx: SceneContext): Promise<void> {
    this.repairsCompleted = true;
    this.certAwardedBannerTimer = 5.0;
    this.playSfx(ctx, 'victory');

    await gameStore.stampSite(this.config.siteId);
    await gameStore.awardCertificate(67);
  }

  private hitTestId(x: number, y: number): string | null {
    if (pointInRect(x, y, this.config.backArrow)) return 'nav-back';
    if (pointInRect(x, y, this.config.helpButton)) return 'nav-help';
    if (pointInRect(x, y, this.config.infoButton)) return 'nav-info';

    if (this.repairsCompleted) {
      if (pointInRect(x, y, this.config.driveKeyButton)) return 'nav-drive';
      if (pointInRect(x, y, this.config.soapBucket)) return 'soap';
      for (const c of this.config.paintCanisters) {
        if (pointInRect(x, y, c)) return `canister-${c.index}`;
      }
      return null;
    }

    if (!this.allPartsInstalled()) {
      for (const p of this.config.repairParts) {
        if (!this.installedParts.has(p.id) && pointInRect(x, y, p.trayIconOverlay)) {
          return `part-${p.id}`;
        }
      }
      return null;
    }

    for (const b of this.config.bolts) {
      if (!this.tightenedBolts.has(b.id)) {
        const hitRect: Rect = {
          x: b.overlay.x - 10,
          y: b.overlay.y - 10,
          w: b.overlay.w + 20,
          h: b.overlay.h + 20,
        };
        if (pointInRect(x, y, hitRect)) return `bolt-${b.id}`;
      }
    }
    return null;
  }

  private drawCertBanner(ctx2d: CanvasRenderingContext2D): void {
    ctx2d.save();
    ctx2d.fillStyle = '#fef08a';
    ctx2d.strokeStyle = '#991b1b';
    ctx2d.lineWidth = 3;
    ctx2d.fillRect(150, 12, 340, 46);
    ctx2d.strokeRect(150, 12, 340, 46);

    ctx2d.fillStyle = '#1f2937';
    ctx2d.font = 'bold 14px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MASTER TONKA MECHANIC!', 320, 31);
    ctx2d.font = '12px Georgia, serif';
    ctx2d.fillText('Time Card Stamped • Click Key to Drive or View Cert', 320, 48);
    ctx2d.restore();
  }

  private drawHoverBox(ctx2d: CanvasRenderingContext2D, r: Rect): void {
    ctx2d.save();
    ctx2d.strokeStyle = 'rgba(255, 235, 59, 0.9)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    ctx2d.restore();
  }

  private drawOverlay(
    ctx2d: CanvasRenderingContext2D,
    ov: OverlayPlacement,
    frame: number,
    ctx: SceneContext
  ): void {
    this.drawOverlayAt(ctx2d, ov, frame, ov.x, ov.y, ctx);
  }

  private drawOverlayAt(
    ctx2d: CanvasRenderingContext2D,
    ov: OverlayPlacement,
    frame: number,
    x: number,
    y: number,
    ctx: SceneContext
  ): void {
    const path = this.getOverlayPath(ov, frame);
    const img = this.getOrLoad(path, ctx);
    if (img) {
      ctx2d.drawImage(img, x, y, ov.w, ov.h);
    }
  }

  private getBackgroundPath(): string {
    const mod = String(this.moduleId).padStart(2, '0');
    const mode = gameStore.getState().pixelMode;
    return mode === 'classic'
      ? `assets/backgrounds_classic/module${mod}_background.png`
      : `assets/backgrounds_remaster/module${mod}_background.webp`;
  }

  private getOverlayPath(ov: OverlayPlacement, frame: number): string {
    const mod = String(this.moduleId).padStart(2, '0');
    const idx = String(ov.index).padStart(3, '0');
    if (ov.frames > 1) {
      const f = String(Math.max(0, Math.min(frame, ov.frames - 1))).padStart(3, '0');
      return `assets/overlays/module${mod}/overlay_${idx}_frame${f}.png`;
    }
    return `assets/overlays/module${mod}/overlay_${idx}.png`;
  }

  private getOrLoad(path: string, ctx: SceneContext): HTMLImageElement | null {
    const cached = this.imageCache.get(path);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      return cached;
    }
    if (!cached && typeof Image !== 'undefined') {
      if (ctx.loadImage) {
        void ctx.loadImage(path).then((img) => {
          if (img) this.imageCache.set(path, img);
        });
      }
      const img = new Image();
      img.src = path;
      this.imageCache.set(path, img);
    }
    return null;
  }

  private preloadAll(ctx: SceneContext): void {
    this.getOrLoad(this.getBackgroundPath(), ctx);
    const overlays: OverlayPlacement[] = [
      this.config.backArrow,
      this.config.helpButton,
      this.config.infoButton,
      this.config.driveKeyButton,
      this.config.partsTray,
      this.config.paintManifold,
      this.config.soapBucket,
      this.config.sprayCursor,
      this.config.wrenchCursor,
      ...this.config.paintCanisters,
      ...this.config.baseLayers,
      ...this.config.paintableLayers,
      ...this.config.repairParts.flatMap((p) => [p.installedOverlay, p.trayIconOverlay]),
      ...this.config.bolts.map((b) => b.overlay),
    ];
    for (const ov of overlays) {
      for (let f = 0; f < Math.max(1, ov.frames); f++) {
        this.getOrLoad(this.getOverlayPath(ov, f), ctx);
      }
    }
  }

  private navigateTo(ctx: SceneContext, target: ModuleId): void {
    if (ctx.navigate) {
      ctx.navigate(target, { callerModuleId: this.moduleId });
    } else if (ctx.goTo) {
      ctx.goTo(target);
    }
  }

  private playSfx(ctx: SceneContext, cue: SoundCue): void {
    if (ctx.playSound) {
      ctx.playSound(cue);
    } else if (ctx.audio) {
      void ctx.audio.playSfx(cue);
    }
  }
}
