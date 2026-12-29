/**
 * VehicleDriveScene — Modules 71 (Monster Truck), 81 (Dozer), 91 (Grader)
 *
 * Implements the authentic 1996 interior/road driving screen:
 * - Original 640x480 road-out-the-garage background + full-screen dashboard
 *   interior overlay (overlay_000_frame000/001) + vehicle-specific controls.
 * - Yellow diamond steering arrows (left / forward / right) plus direct
 *   steering-wheel, pedal, and horn-pull hotspots.
 * - Horn, engine/drive, and steering animations + real 1996 CD WAV SFX.
 * - Yellow U-turn diamond returns cleanly to the vehicle's garage bay (07/08/09).
 */

import type { SoundCue } from '../audio/soundMap';
import {
  DRIVE_SCREEN_CONFIGS,
  type DriveModuleId,
  type DriveScreenConfig,
  type OverlayPlacement,
  type Rect,
} from '../data/placements_garage';
import { gameStore } from '../state/gameStore';
import type { ModuleId } from '../state/saveSchema';
import type { Scene, SceneContext } from './GarageBayScene';

const LOGICAL_WIDTH = 640;
const LOGICAL_HEIGHT = 480;

function pointInRect(x: number, y: number, r: Rect): boolean {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export class VehicleDriveScene implements Scene {
  readonly moduleId: DriveModuleId;
  private readonly config: DriveScreenConfig;
  private readonly imageCache = new Map<string, HTMLImageElement>();

  private engineRunning = false;
  private drivingTimer = 0;
  private steerAngle = 0; // -1 (left) .. 0 .. +1 (right)
  private steerTarget = 0;
  private hornTimer = 0;
  private roadScroll = 0;
  private hoverId: string | null = null;
  private elapsed = 0;

  constructor(moduleId: DriveModuleId) {
    this.moduleId = moduleId;
    this.config = DRIVE_SCREEN_CONFIGS[moduleId];
  }

  async onEnter(ctx: SceneContext): Promise<void> {
    this.engineRunning = true;
    this.drivingTimer = 0;
    this.steerAngle = 0;
    this.steerTarget = 0;
    this.hornTimer = 0;
    this.roadScroll = 0;
    this.hoverId = null;

    if (ctx.audio) {
      void ctx.audio.setModuleAmbient(this.moduleId);
    }
    this.playSfx(ctx, 'driveOn');
    this.preloadAll(ctx);
  }

  onExit(ctx: SceneContext): void {
    ctx.setCursor?.('default');
  }

  update(dt: number, _ctx: SceneContext): void {
    this.elapsed += dt;

    // Smoothly ease steering wheel back toward center when not actively turning
    this.steerAngle += (this.steerTarget - this.steerAngle) * Math.min(1, dt * 8);
    if (this.drivingTimer > 0) {
      this.drivingTimer = Math.max(0, this.drivingTimer - dt);
      this.roadScroll += dt * 120;
    } else {
      this.steerTarget = 0;
    }

    if (this.hornTimer > 0) {
      this.hornTimer = Math.max(0, this.hornTimer - dt);
    }
  }

  onPointerMove(x: number, y: number, ctx: SceneContext): void {
    this.hoverId = this.hitTestId(x, y);
    ctx.setCursor?.(this.hoverId ? 'pointer' : 'default');
  }

  onPointerDown(x: number, y: number, ctx: SceneContext): void {
    // 1. Yellow U-turn diamond -> return to garage bay (07/08/09)
    if (pointInRect(x, y, this.config.backArrowRect)) {
      this.playSfx(ctx, 'driveOff');
      this.navigateTo(ctx, this.config.returnBayModuleId);
      return;
    }

    // 2. Horn (steering wheel center or overhead horn pull)
    if (pointInRect(x, y, this.config.hornRect)) {
      this.triggerHorn(ctx);
      return;
    }

    // 3. Yellow diamond steering arrows
    if (pointInRect(x, y, this.config.diamondArrows.left) || pointInRect(x, y, this.config.steerLeftRect)) {
      this.steerLeft(ctx);
      return;
    }
    if (pointInRect(x, y, this.config.diamondArrows.right) || pointInRect(x, y, this.config.steerRightRect)) {
      this.steerRight(ctx);
      return;
    }
    if (
      pointInRect(x, y, this.config.diamondArrows.forward) ||
      pointInRect(x, y, this.config.driveForwardRect)
    ) {
      this.driveForward(ctx);
      return;
    }
  }

  onKeyDown(key: string, ctx: SceneContext): void {
    if (key === 'ArrowLeft') this.steerLeft(ctx);
    else if (key === 'ArrowRight') this.steerRight(ctx);
    else if (key === 'ArrowUp') this.driveForward(ctx);
    else if (key === ' ') this.triggerHorn(ctx);
    else if (key === 'Escape') {
      this.playSfx(ctx, 'driveOff');
      this.navigateTo(ctx, this.config.returnBayModuleId);
    }
  }

  render(ctx2d: CanvasRenderingContext2D, ctx: SceneContext): void {
    // 1. Road & garage door background with subtle steering/drive parallax
    const bgPath = this.getBackgroundPath();
    const bgImg = this.getOrLoad(bgPath, ctx);
    const roadOffsetX = -this.steerAngle * 14;
    const roadBounceY =
      this.drivingTimer > 0 ? Math.sin(this.elapsed * 28) * 1.5 : 0;

    if (bgImg) {
      ctx2d.drawImage(bgImg, roadOffsetX, roadBounceY, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      // Fill edge strips if shifted by steering parallax
      if (roadOffsetX > 0) {
        ctx2d.drawImage(bgImg, 0, 0, 16, LOGICAL_HEIGHT, 0, roadBounceY, roadOffsetX, LOGICAL_HEIGHT);
      } else if (roadOffsetX < 0) {
        ctx2d.drawImage(
          bgImg,
          LOGICAL_WIDTH - 16,
          0,
          16,
          LOGICAL_HEIGHT,
          LOGICAL_WIDTH + roadOffsetX,
          roadBounceY,
          -roadOffsetX,
          LOGICAL_HEIGHT
        );
      }
    } else {
      ctx2d.fillStyle = '#1f2937';
      ctx2d.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }

    // 2. Full-screen 640x480 dashboard/cab interior overlay
    const dashFrame = this.engineRunning ? 1 : 0;
    const cabJitterY = this.drivingTimer > 0 ? Math.sin(this.elapsed * 32) * 1.2 : 0;
    this.drawOverlayAt(ctx2d, this.config.dashboardOverlay, dashFrame, 0, cabJitterY, ctx);

    // 3. Vehicle-specific extra overlays (steering wheel / horn pull / ignition)
    for (const ov of this.config.extraOverlays) {
      const frame = ov.frames > 1 && this.engineRunning ? 1 : 0;
      const yOffset = ov.index === 18 && this.hornTimer > 0 ? 5 : cabJitterY;
      this.drawOverlayAt(ctx2d, ov, frame, ov.x, ov.y + yOffset, ctx);
    }

    // 4. Yellow diamond steering arrows (left / forward / right)
    this.drawDiamondArrow(ctx2d, this.config.diamondArrows.left, 'left', this.hoverId === 'arrow-left');
    this.drawDiamondArrow(ctx2d, this.config.diamondArrows.forward, 'up', this.hoverId === 'arrow-forward');
    this.drawDiamondArrow(ctx2d, this.config.diamondArrows.right, 'right', this.hoverId === 'arrow-right');

    // 5. Hover highlight on back arrow & horn
    if (this.hoverId === 'nav-back') {
      this.drawHoverBox(ctx2d, this.config.backArrowRect);
    } else if (this.hoverId === 'horn') {
      this.drawHoverBox(ctx2d, this.config.hornRect);
    }

    // 6. Subtle horn visual feedback badge
    if (this.hornTimer > 0) {
      ctx2d.save();
      ctx2d.fillStyle = '#fef08a';
      ctx2d.strokeStyle = '#111827';
      ctx2d.lineWidth = 2;
      ctx2d.fillRect(264, 18, 112, 28);
      ctx2d.strokeRect(264, 18, 112, 28);
      ctx2d.fillStyle = '#111827';
      ctx2d.font = 'bold 14px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HONK! HONK!', 320, 37);
      ctx2d.restore();
    }
  }

  private steerLeft(ctx: SceneContext): void {
    this.engineRunning = true;
    this.steerTarget = -1;
    this.drivingTimer = 1.1;
    this.playSfx(ctx, 'driveOn');
  }

  private steerRight(ctx: SceneContext): void {
    this.engineRunning = true;
    this.steerTarget = 1;
    this.drivingTimer = 1.1;
    this.playSfx(ctx, 'driveOn');
  }

  private driveForward(ctx: SceneContext): void {
    this.engineRunning = true;
    this.steerTarget = 0;
    this.drivingTimer = 1.4;
    this.playSfx(ctx, this.moduleId === 81 ? 'blade' : 'driveOn');
  }

  private triggerHorn(ctx: SceneContext): void {
    this.hornTimer = 0.65;
    this.playSfx(ctx, 'horn');
  }

  private hitTestId(x: number, y: number): string | null {
    if (pointInRect(x, y, this.config.backArrowRect)) return 'nav-back';
    if (pointInRect(x, y, this.config.hornRect)) return 'horn';
    if (pointInRect(x, y, this.config.diamondArrows.left) || pointInRect(x, y, this.config.steerLeftRect)) {
      return 'arrow-left';
    }
    if (pointInRect(x, y, this.config.diamondArrows.right) || pointInRect(x, y, this.config.steerRightRect)) {
      return 'arrow-right';
    }
    if (
      pointInRect(x, y, this.config.diamondArrows.forward) ||
      pointInRect(x, y, this.config.driveForwardRect)
    ) {
      return 'arrow-forward';
    }
    return null;
  }

  private drawDiamondArrow(
    ctx2d: CanvasRenderingContext2D,
    r: Rect,
    dir: 'left' | 'right' | 'up',
    hovered: boolean
  ): void {
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const half = Math.min(r.w, r.h) * 0.46;

    ctx2d.save();
    ctx2d.translate(cx, cy);
    ctx2d.beginPath();
    ctx2d.moveTo(0, -half);
    ctx2d.lineTo(half, 0);
    ctx2d.lineTo(0, half);
    ctx2d.lineTo(-half, 0);
    ctx2d.closePath();

    ctx2d.fillStyle = hovered ? '#fde047' : '#facc15';
    ctx2d.fill();
    ctx2d.lineWidth = hovered ? 3 : 2;
    ctx2d.strokeStyle = '#111827';
    ctx2d.stroke();

    // Inner arrow glyph
    ctx2d.fillStyle = '#111827';
    ctx2d.beginPath();
    if (dir === 'left') {
      ctx2d.moveTo(-10, 0);
      ctx2d.lineTo(2, -9);
      ctx2d.lineTo(2, -3);
      ctx2d.lineTo(10, -3);
      ctx2d.lineTo(10, 3);
      ctx2d.lineTo(2, 3);
      ctx2d.lineTo(2, 9);
    } else if (dir === 'right') {
      ctx2d.moveTo(10, 0);
      ctx2d.lineTo(-2, -9);
      ctx2d.lineTo(-2, -3);
      ctx2d.lineTo(-10, -3);
      ctx2d.lineTo(-10, 3);
      ctx2d.lineTo(-2, 3);
      ctx2d.lineTo(-2, 9);
    } else {
      ctx2d.moveTo(0, -10);
      ctx2d.lineTo(9, 2);
      ctx2d.lineTo(3, 2);
      ctx2d.lineTo(3, 10);
      ctx2d.lineTo(-3, 10);
      ctx2d.lineTo(-3, 2);
      ctx2d.lineTo(-9, 2);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();
  }

  private drawHoverBox(ctx2d: CanvasRenderingContext2D, r: Rect): void {
    ctx2d.save();
    ctx2d.strokeStyle = 'rgba(255, 235, 59, 0.9)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    ctx2d.restore();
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
    const list: OverlayPlacement[] = [
      this.config.dashboardOverlay,
      ...this.config.extraOverlays,
    ];
    for (const ov of list) {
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
