import type { SceneDescription } from './types';
import { CanvasRenderer } from './CanvasRenderer';
export interface ManagedScene extends SceneDescription { enter?(context: SceneManagerContext): void | Promise<void>; update?(context: SceneManagerContext, deltaMs: number): void; exit?(): void }
export interface SceneManagerContext { readonly moduleId: number; readonly renderer: CanvasRenderer; readonly elapsedMs: number; readonly deltaMs: number; navigate(moduleId: number): void }
export type SceneFactory = (moduleId: number) => ManagedScene | Promise<ManagedScene>;
export class SceneManager {
  private readonly renderer: CanvasRenderer; private readonly factory: SceneFactory; private readonly history: number[] = [];
  private current?: ManagedScene; private startedAt = 0; private elapsed = 0; private changing = false;
  constructor(renderer: CanvasRenderer, factory: SceneFactory) { this.renderer = renderer; this.factory = factory; renderer.setFrameCallback(this.update); }
  get moduleId(): number | undefined { return this.current?.moduleId; }
  get scene(): ManagedScene | undefined { return this.current; }
  async go(moduleId: number, options: { remember?: boolean; transitionMs?: number } = {}): Promise<void> {
    if (this.changing) return; this.changing = true;
    try { const next = await this.factory(moduleId); if (options.remember !== false && this.current) this.history.push(this.current.moduleId); this.current?.exit?.(); this.current = next; this.startedAt = performance.now(); this.elapsed = 0; this.renderer.setScene(next, this.startedAt, options.transitionMs ?? 120); await next.enter?.(this.context(0)); }
    finally { this.changing = false; }
  }
  back(): Promise<void> { const id = this.history.pop(); return id == null ? Promise.resolve() : this.go(id, { remember: false }); }
  start(): void { this.renderer.start(); }
  stop(): void { this.renderer.stop(); }
  private readonly update = (now: number, deltaMs: number): void => { if (!this.current) return; this.elapsed = now - this.startedAt; this.current.update?.(this.context(deltaMs), deltaMs); };
  private context(deltaMs: number): SceneManagerContext { return { moduleId: this.current?.moduleId ?? 0, renderer: this.renderer, elapsedMs: this.elapsed, deltaMs, navigate: id => { void this.go(id); } }; }
}
