/**
 * Shared 1996 Tonka Construction Site HUD.
 *
 * Renders and hit-tests the period-correct 640x480 HUD controls:
 * - Top-left grey diamond back arrow
 * - Left/right yellow diamond movement arrows (click + hold)
 * - Bottom-left '?' help button (opens Help 51-59)
 * - Bottom-right tool strip (cone, flag, wrench, shovel) + Vehicle Info 14
 * - Helper character speech bubble visual cue (kid-proof icon + short cue)
 * - Kid-proof segmented task progress bar
 */

export type ToolId = 'cone' | 'flag' | 'wrench' | 'shovel';

export type HudAction =
  | 'back'
  | 'left'
  | 'right'
  | 'help'
  | 'info'
  | 'cert'
  | ToolId;

export type HelperIconType =
  | 'boulder'
  | 'crusher'
  | 'snow'
  | 'car'
  | 'grade'
  | 'pave'
  | 'bridge'
  | 'check';

export interface SiteHudState {
  helpModuleId: number;
  infoModuleId: number;
  backModuleId: number;
  certModuleId?: number;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  completedSteps: number;
  totalSteps: number;
  activeTool: ToolId;
  helperCue: string;
  helperIcon?: HelperIconType;
  siteComplete: boolean;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Diamond {
  cx: number;
  cy: number;
  r: number;
}

const BACK_DIAMOND: Diamond = { cx: 34, cy: 34, r: 22 };
const LEFT_DIAMOND: Diamond = { cx: 34, cy: 240, r: 22 };
const RIGHT_DIAMOND: Diamond = { cx: 606, cy: 240, r: 22 };
const HELP_RECT: Rect = { x: 14, y: 428, w: 40, h: 40 };
const INFO_RECT: Rect = { x: 564, y: 426, w: 62, h: 44 };
const CERT_RECT: Rect = { x: 468, y: 12, w: 72, h: 28 };

const TOOL_ORDER: readonly ToolId[] = ['cone', 'flag', 'wrench', 'shovel'];
const TOOL_START_X = 392;
const TOOL_Y = 430;
const TOOL_SIZE = 38;
const TOOL_GAP = 4;

export class SiteHud {
  private hoveredAction: HudAction | null = null;
  private holdDir: -1 | 0 | 1 = 0;
  private infoSprite: HTMLImageElement | null = null;

  public setInfoSprite(img: HTMLImageElement | null): void {
    this.infoSprite = img;
  }

  public getHoldDirection(): -1 | 0 | 1 {
    return this.holdDir;
  }

  public getHoveredAction(): HudAction | null {
    return this.hoveredAction;
  }

  public handlePointerMove(x: number, y: number, state: SiteHudState): boolean {
    this.hoveredAction = this.hitTest(x, y, state);
    return this.hoveredAction !== null;
  }

  public handlePointerDown(
    x: number,
    y: number,
    state: SiteHudState
  ): HudAction | null {
    const action = this.hitTest(x, y, state);
    this.hoveredAction = action;
    if (action === 'left') {
      this.holdDir = -1;
    } else if (action === 'right') {
      this.holdDir = 1;
    } else {
      this.holdDir = 0;
    }
    return action;
  }

  public handlePointerUp(): void {
    this.holdDir = 0;
  }

  public hitTest(x: number, y: number, state: SiteHudState): HudAction | null {
    if (this.inDiamond(x, y, BACK_DIAMOND)) {
      return 'back';
    }
    if (state.canMoveLeft && this.inDiamond(x, y, LEFT_DIAMOND)) {
      return 'left';
    }
    if (state.canMoveRight && this.inDiamond(x, y, RIGHT_DIAMOND)) {
      return 'right';
    }
    if (this.inRect(x, y, HELP_RECT)) {
      return 'help';
    }
    if (this.inRect(x, y, INFO_RECT)) {
      return 'info';
    }
    if (state.siteComplete && state.certModuleId && this.inRect(x, y, CERT_RECT)) {
      return 'cert';
    }
    for (let i = 0; i < TOOL_ORDER.length; i++) {
      const r = this.getToolRect(i);
      if (this.inRect(x, y, r)) {
        return TOOL_ORDER[i];
      }
    }
    return null;
  }

  public render(
    ctx: CanvasRenderingContext2D,
    state: SiteHudState,
    timeSec: number
  ): void {
    ctx.save();

    // 1. Top-left grey diamond back arrow
    this.drawDiamondButton(
      ctx,
      BACK_DIAMOND,
      '#b8bec8',
      this.hoveredAction === 'back',
      () => this.drawUTurnArrow(ctx, BACK_DIAMOND.cx, BACK_DIAMOND.cy)
    );

    // 2. Left & right yellow diamond movement arrows
    if (state.canMoveLeft) {
      this.drawDiamondButton(
        ctx,
        LEFT_DIAMOND,
        '#ffd000',
        this.hoveredAction === 'left' || this.holdDir === -1,
        () => this.drawDirectionArrow(ctx, LEFT_DIAMOND.cx, LEFT_DIAMOND.cy, -1)
      );
    }
    if (state.canMoveRight) {
      this.drawDiamondButton(
        ctx,
        RIGHT_DIAMOND,
        '#ffd000',
        this.hoveredAction === 'right' || this.holdDir === 1,
        () => this.drawDirectionArrow(ctx, RIGHT_DIAMOND.cx, RIGHT_DIAMOND.cy, 1)
      );
    }

    // 3. Kid-proof segmented progress bar (top-center)
    this.drawProgressBar(ctx, state);

    // 4. Optional Certificate shortcut badge when site is complete
    if (state.siteComplete && state.certModuleId) {
      this.drawCertBadge(ctx, timeSec);
    }

    // 5. Helper speech bubble visual cue (bottom-center-left)
    if (state.helperCue) {
      this.drawHelperBubble(ctx, state, timeSec);
    }

    // 6. Bottom-left '?' help button
    this.drawHelpButton(ctx, this.hoveredAction === 'help');

    // 7. Bottom-right tool strip (cone / flag / wrench / shovel)
    this.drawToolStrip(ctx, state.activeTool);

    // 8. Bottom-right Vehicle Info 14 button
    this.drawInfoButton(ctx, this.hoveredAction === 'info');

    ctx.restore();
  }

  private getToolRect(index: number): Rect {
    return {
      x: TOOL_START_X + index * (TOOL_SIZE + TOOL_GAP),
      y: TOOL_Y,
      w: TOOL_SIZE,
      h: TOOL_SIZE,
    };
  }

  private inRect(x: number, y: number, r: Rect): boolean {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  }

  private inDiamond(x: number, y: number, d: Diamond): boolean {
    return Math.abs(x - d.cx) + Math.abs(y - d.cy) <= d.r;
  }

  private drawDiamondButton(
    ctx: CanvasRenderingContext2D,
    d: Diamond,
    fill: string,
    highlighted: boolean,
    drawGlyph: () => void
  ): void {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(d.cx, d.cy - d.r);
    ctx.lineTo(d.cx + d.r, d.cy);
    ctx.lineTo(d.cx, d.cy + d.r);
    ctx.lineTo(d.cx - d.r, d.cy);
    ctx.closePath();

    ctx.fillStyle = highlighted ? '#fff27a' : fill;
    ctx.fill();
    ctx.lineWidth = highlighted ? 3 : 2;
    ctx.strokeStyle = '#181818';
    ctx.stroke();

    // Inner bevel line
    const ir = d.r - 4;
    ctx.beginPath();
    ctx.moveTo(d.cx, d.cy - ir);
    ctx.lineTo(d.cx + ir, d.cy);
    ctx.lineTo(d.cx, d.cy + ir);
    ctx.lineTo(d.cx - ir, d.cy);
    ctx.closePath();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#222222';
    ctx.stroke();

    drawGlyph();
    ctx.restore();
  }

  private drawUTurnArrow(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number
  ): void {
    ctx.strokeStyle = '#111111';
    ctx.fillStyle = '#111111';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy + 7);
    ctx.lineTo(cx + 3, cy + 7);
    ctx.arc(cx + 3, cy + 1, 6, Math.PI / 2, -Math.PI / 2, true);
    ctx.lineTo(cx - 5, cy - 5);
    ctx.stroke();

    // Arrowhead pointing left
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 5);
    ctx.lineTo(cx - 3, cy - 10);
    ctx.lineTo(cx - 3, cy);
    ctx.closePath();
    ctx.fill();
  }

  private drawDirectionArrow(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: -1 | 1
  ): void {
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.moveTo(cx + dir * 10, cy);
    ctx.lineTo(cx - dir * 2, cy - 9);
    ctx.lineTo(cx - dir * 2, cy - 4);
    ctx.lineTo(cx - dir * 10, cy - 4);
    ctx.lineTo(cx - dir * 10, cy + 4);
    ctx.lineTo(cx - dir * 2, cy + 4);
    ctx.lineTo(cx - dir * 2, cy + 9);
    ctx.closePath();
    ctx.fill();
  }

  private drawProgressBar(
    ctx: CanvasRenderingContext2D,
    state: SiteHudState
  ): void {
    const x = 190;
    const y = 12;
    const w = 260;
    const h = 26;
    const total = Math.max(1, state.totalSteps);

    // Outer 1996 hazard frame
    ctx.fillStyle = '#1f2329';
    ctx.fillRect(x, y, w, h);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffd000';
    ctx.strokeRect(x, y, w, h);

    const pad = 4;
    const gap = 4;
    const segW = (w - pad * 2 - gap * (total - 1)) / total;
    const segH = h - pad * 2;

    for (let i = 0; i < total; i++) {
      const sx = x + pad + i * (segW + gap);
      const sy = y + pad;
      const done = i < state.completedSteps;
      ctx.fillStyle = done ? '#ffd000' : '#3a404a';
      ctx.fillRect(sx, sy, segW, segH);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, sy, segW, segH);

      if (done) {
        // Simple check mark for kid-proof clarity
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(sx + segW * 0.34, sy + segH * 0.52);
        ctx.lineTo(sx + segW * 0.46, sy + segH * 0.72);
        ctx.lineTo(sx + segW * 0.68, sy + segH * 0.28);
        ctx.stroke();
      }
    }
  }

  private drawCertBadge(ctx: CanvasRenderingContext2D, timeSec: number): void {
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 5);
    ctx.fillStyle = this.hoveredAction === 'cert' ? '#fff480' : '#ffd000';
    ctx.fillRect(CERT_RECT.x, CERT_RECT.y, CERT_RECT.w, CERT_RECT.h);
    ctx.lineWidth = 2;
    ctx.strokeStyle = pulse > 0.5 ? '#c62828' : '#111111';
    ctx.strokeRect(CERT_RECT.x, CERT_RECT.y, CERT_RECT.w, CERT_RECT.h);

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CERT', CERT_RECT.x + CERT_RECT.w / 2, CERT_RECT.y + 14);
  }

  private drawHelperBubble(
    ctx: CanvasRenderingContext2D,
    state: SiteHudState,
    timeSec: number
  ): void {
    const bx = 68;
    const by = 424;
    const bw = 312;
    const bh = 44;
    const bob = Math.sin(timeSec * 3.2) * 1.2;

    ctx.save();
    ctx.translate(0, bob);

    // Speech bubble body
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(bx, by, bw, bh);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#1a1a1a';
    ctx.strokeRect(bx, by, bw, bh);

    // Inner Tonka yellow accent bar on left
    ctx.fillStyle = '#ffd000';
    ctx.fillRect(bx + 2, by + 2, 38, bh - 4);
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bx + 40, by + 2);
    ctx.lineTo(bx + 40, by + bh - 2);
    ctx.stroke();

    // Visual icon inside yellow badge
    this.drawHelperIcon(ctx, bx + 21, by + bh / 2, state.helperIcon ?? 'boulder');

    // Short readable cue
    ctx.fillStyle = '#181818';
    ctx.font = 'bold 14px "Trebuchet MS", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.helperCue, bx + 48, by + bh / 2, bw - 56);

    ctx.restore();
  }

  private drawHelperIcon(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    icon: HelperIconType
  ): void {
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.6;
    if (icon === 'boulder') {
      ctx.fillStyle = '#8b5a2b';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (icon === 'crusher') {
      ctx.fillStyle = '#3b7a9e';
      ctx.fillRect(cx - 10, cy - 7, 20, 14);
      ctx.strokeRect(cx - 10, cy - 7, 20, 14);
    } else if (icon === 'snow') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 4, cy + 3, 6, 0, Math.PI * 2);
      ctx.arc(cx + 4, cy + 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (icon === 'car') {
      ctx.fillStyle = '#2e7d32';
      ctx.fillRect(cx - 11, cy - 4, 22, 9);
      ctx.strokeRect(cx - 11, cy - 4, 22, 9);
    } else if (icon === 'grade' || icon === 'pave') {
      ctx.fillStyle = icon === 'pave' ? '#2c2c2c' : '#c97a2b';
      ctx.fillRect(cx - 11, cy - 4, 22, 10);
      ctx.strokeRect(cx - 11, cy - 4, 22, 10);
    } else if (icon === 'bridge') {
      ctx.fillStyle = '#78909c';
      ctx.fillRect(cx - 12, cy - 3, 24, 6);
      ctx.strokeRect(cx - 12, cy - 3, 24, 6);
    } else {
      ctx.strokeStyle = '#1b5e20';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy);
      ctx.lineTo(cx - 2, cy + 6);
      ctx.lineTo(cx + 8, cy - 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawHelpButton(ctx: CanvasRenderingContext2D, hovered: boolean): void {
    ctx.fillStyle = hovered ? '#fff480' : '#ffd000';
    ctx.fillRect(HELP_RECT.x, HELP_RECT.y, HELP_RECT.w, HELP_RECT.h);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#111111';
    ctx.strokeRect(HELP_RECT.x, HELP_RECT.y, HELP_RECT.w, HELP_RECT.h);

    ctx.fillStyle = '#111111';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', HELP_RECT.x + HELP_RECT.w / 2, HELP_RECT.y + HELP_RECT.h / 2 + 1);
  }

  private drawToolStrip(ctx: CanvasRenderingContext2D, activeTool: ToolId): void {
    for (let i = 0; i < TOOL_ORDER.length; i++) {
      const tool = TOOL_ORDER[i];
      const r = this.getToolRect(i);
      const isSelected = tool === activeTool;
      const isHover = this.hoveredAction === tool;

      ctx.fillStyle = isSelected ? '#ffd000' : isHover ? '#d8dce4' : '#aeb5c0';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.lineWidth = isSelected ? 2.5 : 1.5;
      ctx.strokeStyle = '#111111';
      ctx.strokeRect(r.x, r.y, r.w, r.h);

      this.drawToolGlyph(ctx, tool, r.x + r.w / 2, r.y + r.h / 2);
    }
  }

  private drawToolGlyph(
    ctx: CanvasRenderingContext2D,
    tool: ToolId,
    cx: number,
    cy: number
  ): void {
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.5;
    if (tool === 'cone') {
      ctx.fillStyle = '#ef6c00';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 11);
      ctx.lineTo(cx + 9, cy + 9);
      ctx.lineTo(cx - 9, cy + 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 4, cy - 1, 8, 4);
    } else if (tool === 'flag') {
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy + 11);
      ctx.lineTo(cx - 6, cy - 11);
      ctx.stroke();
      ctx.fillStyle = '#d32f2f';
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy - 11);
      ctx.lineTo(cx + 10, cy - 5);
      ctx.lineTo(cx - 6, cy + 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (tool === 'wrench') {
      ctx.fillStyle = '#cfd8dc';
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 4);
      ctx.fillRect(-10, -3, 20, 6);
      ctx.strokeRect(-10, -3, 20, 6);
      ctx.beginPath();
      ctx.arc(-10, 0, 5, 0.5, Math.PI * 2 - 0.5);
      ctx.fill();
      ctx.stroke();
    } else {
      // Shovel
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy - 10);
      ctx.lineTo(cx + 3, cy + 2);
      ctx.stroke();
      ctx.fillStyle = '#455a64';
      ctx.beginPath();
      ctx.moveTo(cx + 1, cy);
      ctx.lineTo(cx + 10, cy + 5);
      ctx.lineTo(cx + 5, cy + 12);
      ctx.lineTo(cx - 3, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawInfoButton(ctx: CanvasRenderingContext2D, hovered: boolean): void {
    ctx.fillStyle = hovered ? '#fff480' : '#ffd000';
    ctx.fillRect(INFO_RECT.x, INFO_RECT.y, INFO_RECT.w, INFO_RECT.h);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#111111';
    ctx.strokeRect(INFO_RECT.x, INFO_RECT.y, INFO_RECT.w, INFO_RECT.h);

    if (this.infoSprite && this.infoSprite.complete && this.infoSprite.naturalWidth > 0) {
      ctx.drawImage(
        this.infoSprite,
        INFO_RECT.x + 8,
        INFO_RECT.y + 3,
        INFO_RECT.w - 16,
        INFO_RECT.h - 6
      );
    } else {
      ctx.fillStyle = '#111111';
      ctx.font = 'bold 12px "Trebuchet MS", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('INFO', INFO_RECT.x + INFO_RECT.w / 2, INFO_RECT.y + INFO_RECT.h / 2);
    }
  }
}

import {
  type ContourData,
  type WideSiteConfig,
  type WideSpritePlacement,
  directionFrame12,
  overlayAssetPath,
  sampleContourMidY,
} from '../data/placements_wide_sites';

export interface WideSceneContext {
  navigateTo(moduleId: number): void;
  playSfx?(name: string): void;
  playAmbient?(name: string): void;
  stampSite?(siteId: number): void;
  completeSite?(siteId: number): void;
  isClassicMode?(): boolean;
  classicPixels?: boolean;
  setCursor?(cursor: string): void;
}

interface AnimState {
  playing: boolean;
  frame: number;
  elapsed: number;
  completed: boolean;
}

/**
 * Shared 60fps wide-panning site controller used by Quarry (01), Avalanche (02),
 * and Desert (03). Handles background loading, CONTUP/CONTDN contour tracking,
 * multi-frame overlay animations, HUD interaction, and certificate completion.
 */
export class WideSiteBase {
  public readonly moduleId: number;
  protected readonly config: WideSiteConfig;
  protected readonly hud = new SiteHud();
  protected ctx: WideSceneContext | null = null;

  private bgImage: HTMLImageElement | null = null;
  private imageCache = new Map<string, HTMLImageElement>();
  private contour: ContourData | null = null;

  protected cameraX = 0;
  protected vehicleX = 0;
  protected vehicleY = 290;
  protected vehicleFrame = 3;
  private driveTargetX: number | null = null;

  protected activeTool: ToolId = 'shovel';
  protected completedSteps = new Set<string>();
  protected animStates = new Map<string, AnimState>();
  protected hoveredPlacementId: string | null = null;
  protected siteComplete = false;
  private certTimer = -1;
  private timeSec = 0;
  private keysDown = new Set<string>();

  constructor(config: WideSiteConfig) {
    this.config = config;
    this.moduleId = config.moduleId;
    this.cameraX = config.initialCameraX;
    this.vehicleX = config.vehicle.startX;
  }

  public enter(ctx: WideSceneContext): void {
    this.ctx = ctx;
    this.timeSec = 0;
    this.driveTargetX = null;
    this.keysDown.clear();
    this.certTimer = -1;

    ctx.playAmbient?.(this.config.ambientAudio);
    this.loadAssets();
  }

  public onEnter(ctx: WideSceneContext): void {
    this.enter(ctx);
  }

  public exit(): void {
    this.hud.handlePointerUp();
    this.keysDown.clear();
    this.ctx?.setCursor?.('default');
  }

  public onExit(): void {
    this.exit();
  }

  public update(dt: number): void {
    const clampedDt = Math.min(dt, 0.05);
    this.timeSec += clampedDt;

    // 1. Determine horizontal vehicle input (HUD hold, keyboard, or click-to-drive)
    let moveDir = this.hud.getHoldDirection();
    if (this.keysDown.has('ArrowLeft') || this.keysDown.has('a') || this.keysDown.has('A')) {
      moveDir = -1;
    } else if (
      this.keysDown.has('ArrowRight') ||
      this.keysDown.has('d') ||
      this.keysDown.has('D')
    ) {
      moveDir = 1;
    }

    if (moveDir !== 0) {
      this.driveTargetX = null;
    } else if (this.driveTargetX !== null) {
      const diff = this.driveTargetX - this.vehicleX;
      if (Math.abs(diff) <= 6) {
        this.driveTargetX = null;
      } else {
        moveDir = diff > 0 ? 1 : -1;
      }
    }

    const prevX = this.vehicleX;
    const prevY = this.vehicleY;
    if (moveDir !== 0) {
      this.vehicleX = Math.max(
        60,
        Math.min(
          this.config.bgWidth - 60,
          this.vehicleX + moveDir * this.config.vehicle.speedPxPerSec * clampedDt
        )
      );
    }

    // 2. Track CONTUP/CONTDN contour Y
    const sample = sampleContourMidY(this.contour, this.vehicleX, this.vehicleY);
    this.vehicleY += (sample.y - this.vehicleY) * Math.min(1, clampedDt * 10);

    const dx = this.vehicleX - prevX;
    const dy = this.vehicleY - prevY;
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      this.vehicleFrame = directionFrame12(dx, dy);
    }

    // 3. Smoothly pan camera across 1280 / 1920 / 1908 px background
    const maxCamX = Math.max(0, this.config.bgWidth - 640);
    const targetCamX = Math.max(0, Math.min(maxCamX, this.vehicleX - 320));
    this.cameraX += (targetCamX - this.cameraX) * Math.min(1, clampedDt * 7.5);

    // 4. Advance active multi-frame sprite animations
    for (const p of this.config.placements) {
      if (p.frames <= 1) continue;
      const st = this.animStates.get(p.id);
      if (st && st.playing) {
        st.elapsed += clampedDt;
        const frameDuration = 1 / 12;
        if (st.elapsed >= frameDuration) {
          st.elapsed -= frameDuration;
          st.frame += 1;
          if (st.frame >= p.frames) {
            st.frame = p.frames - 1;
            st.playing = false;
            st.completed = true;
          }
        }
      }
    }

    // 5. Auto-launch certificate after brief celebration pause
    if (this.certTimer > 0) {
      this.certTimer -= clampedDt;
      if (this.certTimer <= 0) {
        this.certTimer = -1;
        this.ctx?.navigateTo(this.config.certModuleId);
      }
    }
  }

  public render(ctx2d: CanvasRenderingContext2D): void {
    ctx2d.save();

    // 1. Wide background slice
    if (this.bgImage && this.bgImage.complete && this.bgImage.naturalWidth > 0) {
      const sx = Math.round(this.cameraX);
      const scaleX = this.bgImage.naturalWidth / this.config.bgWidth;
      const scaleY = this.bgImage.naturalHeight / this.config.bgHeight;
      ctx2d.drawImage(
        this.bgImage,
        sx * scaleX,
        0,
        640 * scaleX,
        this.config.bgHeight * scaleY,
        0,
        0,
        640,
        480
      );
    } else {
      ctx2d.fillStyle = '#3a2c1e';
      ctx2d.fillRect(0, 0, 640, 480);
    }

    // 2. World-space props & interactive overlays
    const camX = Math.round(this.cameraX);
    for (const p of this.config.placements) {
      const st = this.animStates.get(p.id);
      if (p.hideOnComplete && st?.completed && !st.playing) {
        continue;
      }
      const screenX = p.x - camX;
      if (screenX + p.width < -20 || screenX > 660) continue;

      const frameIdx = p.frames > 1 ? st?.frame ?? 0 : undefined;
      const img = this.getOverlayImage(p.overlayIndex, frameIdx);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx2d.drawImage(img, screenX, p.y, p.width, p.height);
      }

      if (this.hoveredPlacementId === p.id && p.taskStepId && !st?.completed) {
        ctx2d.strokeStyle = '#ffd000';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(screenX - 2, p.y - 2, p.width + 4, p.height + 4);
      }
    }

    // 3. Site-specific world effects hook
    this.renderSiteEffects(ctx2d, camX, this.timeSec);

    // 4. Active vehicle tracking CONTUP/CONTDN contour
    const vScreenX = Math.round(this.vehicleX - camX - this.config.vehicle.width / 2);
    const idleBob = this.driveTargetX === null && this.hud.getHoldDirection() === 0
      ? Math.sin(this.timeSec * 3) * 1.5
      : 0;
    const vScreenY = Math.round(
      this.vehicleY - this.config.vehicle.height / 2 + idleBob
    );
    const vImg = this.getOverlayImage(
      this.config.vehicle.overlayIndex,
      this.vehicleFrame
    );
    if (vImg && vImg.complete && vImg.naturalWidth > 0) {
      ctx2d.drawImage(
        vImg,
        vScreenX,
        vScreenY,
        this.config.vehicle.width,
        this.config.vehicle.height
      );
    }

    // 5. Shared 1996 SiteHud
    this.hud.render(ctx2d, this.buildHudState(), this.timeSec);

    ctx2d.restore();
  }

  protected renderSiteEffects(
    _ctx2d: CanvasRenderingContext2D,
    _camX: number,
    _timeSec: number
  ): void {
    // Optional override in subclasses
  }

  protected drawObjectivePointer(
    ctx2d: CanvasRenderingContext2D,
    camX: number,
    timeSec: number,
    pointerY: number
  ): void {
    const nextTask = this.config.tasks.find((t) => !this.completedSteps.has(t.id));
    if (!nextTask) return;

    const screenX = nextTask.targetX - camX;
    if (screenX < 10 || screenX > 630) return;

    const bob = Math.sin(timeSec * 4) * 4;
    ctx2d.save();
    ctx2d.fillStyle = '#ffd000';
    ctx2d.strokeStyle = '#111111';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(screenX, pointerY + bob);
    ctx2d.lineTo(screenX - 8, pointerY - 14 + bob);
    ctx2d.lineTo(screenX + 8, pointerY - 14 + bob);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.restore();
  }

  public onPointerMove(x: number, y: number): void {
    const hudHover = this.hud.handlePointerMove(x, y, this.buildHudState());
    if (hudHover) {
      this.hoveredPlacementId = null;
      this.ctx?.setCursor?.('pointer');
      return;
    }

    const worldX = x + this.cameraX;
    const hit = this.findInteractiveAt(worldX, y);
    this.hoveredPlacementId = hit ? hit.id : null;
    this.ctx?.setCursor?.(hit ? 'pointer' : 'default');
  }

  public onPointerDown(x: number, y: number): void {
    const hudAction = this.hud.handlePointerDown(x, y, this.buildHudState());
    if (hudAction) {
      this.handleHudAction(hudAction);
      return;
    }

    const worldX = x + this.cameraX;
    const hit = this.findInteractiveAt(worldX, y);
    if (hit) {
      this.triggerPlacement(hit);
      return;
    }

    // Kid-proof click-to-drive along the road/terrain contour
    this.driveTargetX = Math.max(60, Math.min(this.config.bgWidth - 60, worldX));
    this.ctx?.playSfx?.('SFX1');
  }

  public onPointerUp(): void {
    this.hud.handlePointerUp();
  }

  public onKeyDown(key: string): void {
    this.keysDown.add(key);
  }

  public onKeyUp(key: string): void {
    this.keysDown.delete(key);
  }

  protected buildHudState(): SiteHudState {
    const nextTask = this.config.tasks.find((t) => !this.completedSteps.has(t.id));
    return {
      helpModuleId: this.config.helpModuleId,
      infoModuleId: this.config.infoModuleId,
      backModuleId: this.config.backModuleId,
      certModuleId: this.config.certModuleId,
      canMoveLeft: this.vehicleX > 75,
      canMoveRight: this.vehicleX < this.config.bgWidth - 75,
      completedSteps: this.completedSteps.size,
      totalSteps: this.config.tasks.length,
      activeTool: this.activeTool,
      helperCue: this.siteComplete
        ? 'Job complete! Great work!'
        : nextTask?.cue ?? 'Explore the site!',
      helperIcon: this.siteComplete ? 'check' : nextTask?.icon ?? 'boulder',
      siteComplete: this.siteComplete,
    };
  }

  private handleHudAction(action: HudAction): void {
    this.ctx?.playSfx?.('SFX1');
    if (action === 'back') {
      this.ctx?.navigateTo(this.config.backModuleId);
    } else if (action === 'help') {
      this.ctx?.navigateTo(this.config.helpModuleId);
    } else if (action === 'info') {
      this.ctx?.navigateTo(this.config.infoModuleId);
    } else if (action === 'cert') {
      this.ctx?.navigateTo(this.config.certModuleId);
    } else if (action === 'left') {
      this.driveTargetX = null;
      this.vehicleX = Math.max(60, this.vehicleX - 28);
    } else if (action === 'right') {
      this.driveTargetX = null;
      this.vehicleX = Math.min(this.config.bgWidth - 60, this.vehicleX + 28);
    } else {
      this.activeTool = action;
    }
  }

  private findInteractiveAt(
    worldX: number,
    y: number
  ): WideSpritePlacement | null {
    for (let i = this.config.placements.length - 1; i >= 0; i--) {
      const p = this.config.placements[i];
      if (!p.taskStepId) continue;
      const st = this.animStates.get(p.id);
      if (p.hideOnComplete && st?.completed) continue;
      if (
        worldX >= p.x &&
        worldX <= p.x + p.width &&
        y >= p.y &&
        y <= p.y + p.height
      ) {
        return p;
      }
    }
    return null;
  }

  private triggerPlacement(p: WideSpritePlacement): void {
    this.driveTargetX = Math.max(
      60,
      Math.min(this.config.bgWidth - 60, p.x + p.width / 2)
    );

    const existing = this.animStates.get(p.id);
    if (!existing) {
      this.animStates.set(p.id, {
        playing: p.frames > 1,
        frame: 0,
        elapsed: 0,
        completed: p.frames <= 1,
      });
    } else if (p.frames > 1 && !existing.playing) {
      existing.playing = true;
      existing.frame = 0;
      existing.elapsed = 0;
    }

    this.ctx?.playSfx?.(p.sfx ?? 'SFX2');

    if (p.taskStepId && !this.completedSteps.has(p.taskStepId)) {
      this.completedSteps.add(p.taskStepId);
      if (this.completedSteps.size >= this.config.tasks.length && !this.siteComplete) {
        this.siteComplete = true;
        this.ctx?.stampSite?.(this.config.moduleId);
        this.ctx?.completeSite?.(this.config.moduleId);
        this.ctx?.playSfx?.('LOAD');
        this.certTimer = 1.1;
      }
    }
  }

  private loadAssets(): void {
    const classic =
      this.ctx?.isClassicMode?.() ?? this.ctx?.classicPixels ?? false;
    const primaryBg = classic
      ? this.config.bgClassicPath
      : this.config.bgRemasterPath;

    const bg = new Image();
    bg.onerror = () => {
      if (bg.src !== this.config.bgClassicPath) {
        bg.src = this.config.bgClassicPath;
      }
    };
    bg.src = primaryBg;
    this.bgImage = bg;

    // Preload vehicle directional frames
    for (let f = 0; f < Math.min(12, this.config.vehicle.frames); f++) {
      this.getOverlayImage(this.config.vehicle.overlayIndex, f);
    }

    // Preload HUD info clipboard sprite
    const infoImg = this.getOverlayImage(this.config.infoOverlayIndex);
    this.hud.setInfoSprite(infoImg);

    // Preload interactive/prop overlays
    for (const p of this.config.placements) {
      if (p.frames <= 1) {
        this.getOverlayImage(p.overlayIndex);
      } else {
        for (let f = 0; f < p.frames; f++) {
          this.getOverlayImage(p.overlayIndex, f);
        }
      }
    }

    // Load CONTUP / CONTDN contour JSONs
    void this.loadContours();
  }

  private async loadContours(): Promise<void> {
    try {
      const [upRes, dnRes] = await Promise.all([
        fetch(this.config.contUpPath),
        fetch(this.config.contDnPath),
      ]);
      if (!upRes.ok || !dnRes.ok) return;
      const [upJson, dnJson] = (await Promise.all([
        upRes.json(),
        dnRes.json(),
      ])) as [{ frames?: number[] }, { frames?: number[] }];
      if (Array.isArray(upJson.frames) && Array.isArray(dnJson.frames)) {
        this.contour = { up: upJson.frames, dn: dnJson.frames };
        const s = sampleContourMidY(this.contour, this.vehicleX, this.vehicleY);
        this.vehicleY = s.y;
      }
    } catch {
      // Fallback contour already handled safely in sampleContourMidY
    }
  }

  private getOverlayImage(
    overlayIndex: number,
    frame?: number
  ): HTMLImageElement {
    const path = overlayAssetPath(this.config.moduleId, overlayIndex, frame);
    let img = this.imageCache.get(path);
    if (!img) {
      img = new Image();
      img.src = path;
      this.imageCache.set(path, img);
    }
    return img;
  }
}
