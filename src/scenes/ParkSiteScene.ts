import { CITY_SITE_CONFIGS, cityOverlayPath, type CitySiteConfig, type CityPlacement } from '../data/placements_city_sites';
import { SiteHud, type HudAction, type SiteHudState, type ToolId } from './SiteHud';

export interface CitySiteContext {
  navigateTo(moduleId: number): void;
  playSfx?(name: string): void;
  playAmbient?(name: string): void;
  stampSite?(siteId: number): void;
  completeSite?(siteId: number): void;
  setCursor?(cursor: string): void;
  isClassicMode?(): boolean;
  classicPixels?: boolean;
}

interface Animation { frame: number; elapsed: number; playing: boolean; done: boolean }

/** Shared original-art controller for TonkaCity sites 04, 05 and 06. */
export class CitySiteScene {
  public readonly moduleId: number;
  protected readonly config: CitySiteConfig;
  protected readonly hud = new SiteHud();
  protected ctx: CitySiteContext | null = null;
  private readonly images = new Map<string, HTMLImageElement>();
  private background: HTMLImageElement | null = null;
  private readonly animations = new Map<string, Animation>();
  private complete = false;
  private certDelay = -1;
  private time = 0;
  private activeTool: ToolId = 'shovel';
  private hover: CityPlacement | null = null;

  constructor(config: CitySiteConfig) { this.config = config; this.moduleId = config.moduleId; }

  public enter(ctx: CitySiteContext): void {
    this.ctx = ctx;
    this.time = 0;
    this.certDelay = -1;
    this.complete = false;
    this.animations.clear();
    ctx.playAmbient?.(this.config.ambient);
    const classic = ctx.isClassicMode?.() ?? ctx.classicPixels ?? false;
    const bg = new Image();
    bg.onerror = () => { if (!classic) bg.src = `assets/backgrounds_classic/module${String(this.moduleId).padStart(2, '0')}_background.png`; };
    bg.src = classic
      ? `assets/backgrounds_classic/module${String(this.moduleId).padStart(2, '0')}_background.png`
      : `assets/backgrounds_remaster/module${String(this.moduleId).padStart(2, '0')}_background.webp`;
    this.background = bg;
    this.hud.setInfoSprite(this.image(cityOverlayPath(this.moduleId, this.config.infoOverlay)));
    for (const p of this.config.placements) this.image(cityOverlayPath(this.moduleId, p.overlay));
  }
  public onEnter(ctx: CitySiteContext): void { this.enter(ctx); }
  public exit(): void { this.hud.handlePointerUp(); this.ctx?.setCursor?.('default'); }
  public onExit(): void { this.exit(); }

  public update(dt: number): void {
    const delta = Math.min(0.05, Math.max(0, dt));
    this.time += delta;
    for (const placement of this.config.placements) {
      const state = this.animations.get(placement.id);
      if (!state?.playing) continue;
      state.elapsed += delta;
      const frames = Math.max(1, placement.frames ?? 1);
      while (state.elapsed >= 1 / 12 && state.playing) {
        state.elapsed -= 1 / 12;
        if (++state.frame >= frames) { state.frame = frames - 1; state.playing = false; state.done = true; }
      }
    }
    this.finishIfComplete();
    if (this.certDelay > 0 && (this.certDelay -= delta) <= 0) {
      this.certDelay = -1;
      this.ctx?.navigateTo(this.config.certModuleId);
    }
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (this.background?.complete && this.background.naturalWidth) ctx.drawImage(this.background, 0, 0, 640, 480);
    const ordered = [...this.config.placements].sort((a, b) => Number(!!a.foreground) - Number(!!b.foreground));
    for (const p of ordered) {
      const state = this.animations.get(p.id);
      const frame = p.frames && p.frames > 1 ? state?.frame ?? 0 : undefined;
      const img = this.image(cityOverlayPath(this.moduleId, p.overlay, frame));
      if (img.complete && img.naturalWidth) ctx.drawImage(img, p.x, p.y, p.w, p.h);
      if (this.hover === p && p.task !== undefined && !state?.done) {
        ctx.save(); ctx.strokeStyle = '#ffd000'; ctx.lineWidth = 2; ctx.strokeRect(p.x - 2, p.y - 2, p.w + 4, p.h + 4); ctx.restore();
      }
    }
    this.hud.render(ctx, this.hudState(), this.time);
  }

  public onPointerMove(x: number, y: number): void {
    if (this.hud.handlePointerMove(x, y, this.hudState())) { this.hover = null; this.ctx?.setCursor?.('pointer'); return; }
    this.hover = this.findPlacement(x, y);
    this.ctx?.setCursor?.(this.hover ? 'pointer' : 'default');
  }
  public onPointerDown(x: number, y: number): void {
    const action = this.hud.handlePointerDown(x, y, this.hudState());
    if (action) { this.handleHud(action); return; }
    const p = this.findPlacement(x, y);
    if (p?.task !== undefined) this.activate(p);
  }
  public onPointerUp(): void { this.hud.handlePointerUp(); }

  private hudState(): SiteHudState {
    const next = this.config.placements.find(p => p.task !== undefined && !this.animations.get(p.id)?.done);
    const completed = new Set(this.config.placements.filter(p => p.task !== undefined && this.animations.get(p.id)?.done).map(p => p.task)).size;
    return {
      helpModuleId: this.config.helpModuleId, infoModuleId: 14, backModuleId: 11,
      certModuleId: this.config.certModuleId, canMoveLeft: false, canMoveRight: false,
      completedSteps: completed, totalSteps: new Set(this.config.placements.filter(p => p.task !== undefined).map(p => p.task)).size,
      activeTool: this.activeTool, helperCue: this.complete ? 'Job complete! Great work!' : this.config.cues[next?.task ?? 0] ?? 'Tap the construction pieces.',
      helperIcon: this.complete ? 'check' : 'bridge', siteComplete: this.complete,
    };
  }
  private handleHud(action: HudAction): void {
    this.ctx?.playSfx?.('BTNCLIK1');
    if (action === 'back') this.ctx?.navigateTo(this.config.backModuleId);
    else if (action === 'help') this.ctx?.navigateTo(this.config.helpModuleId);
    else if (action === 'info') this.ctx?.navigateTo(this.config.infoModuleId);
    else if (action === 'cert') this.ctx?.navigateTo(this.config.certModuleId);
    else if (action === 'cone' || action === 'flag' || action === 'wrench' || action === 'shovel') this.activeTool = action;
  }
  private activate(p: CityPlacement): void {
    if (this.animations.get(p.id)?.done) return;
    const frameCount = p.frames ?? 1;
    this.animations.set(p.id, { frame: 0, elapsed: 0, playing: frameCount > 1, done: frameCount <= 1 });
    this.ctx?.playSfx?.(p.sfx ?? (this.config.moduleId === 6 ? 'THUDMTL' : 'THUDSTON'));
    this.finishIfComplete();
  }
  private finishIfComplete(): void {
    if (this.complete) return;
    const tasks = this.config.placements.filter(x => x.task !== undefined);
    const taskIds = new Set(tasks.map(x => x.task));
    if ([...taskIds].every(task => tasks.filter(x => x.task === task).some(x => this.animations.get(x.id)?.done))) {
      this.complete = true;
      this.ctx?.stampSite?.(this.moduleId);
      this.ctx?.completeSite?.(this.moduleId);
      this.ctx?.playSfx?.('LOAD');
      this.certDelay = 1.15;
    }
  }
  private findPlacement(x: number, y: number): CityPlacement | null {
    const pending = this.config.placements
      .filter(p => p.task !== undefined && !this.animations.get(p.id)?.done)
      .map(p => p.task as number);
    const nextTask = pending.length ? Math.min(...pending) : -1;
    for (let i = this.config.placements.length - 1; i >= 0; i--) {
      const p = this.config.placements[i];
      if (p.task === nextTask && x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h && !this.animations.get(p.id)?.done) return p;
    }
    return null;
  }
  private image(path: string): HTMLImageElement {
    let img = this.images.get(path);
    if (!img) { img = new Image(); img.src = path; this.images.set(path, img); }
    return img;
  }
}

export class ParkSiteScene extends CitySiteScene {
  constructor() { super(CITY_SITE_CONFIGS[4]); }
}
