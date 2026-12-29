import type { BackgroundMode, ModuleData } from './types';

export interface AssetLoaderOptions { baseUrl?: string; fetcher?: typeof fetch }
export class AssetLoader {
  private readonly base: string;
  private readonly fetcher: typeof fetch;
  private readonly images = new Map<string, Promise<HTMLImageElement>>();
  private readonly json = new Map<string, Promise<unknown>>();
  private mode: BackgroundMode = 'remastered';
  constructor(options: AssetLoaderOptions = {}) {
    this.base = (options.baseUrl ?? './assets').replace(/\/$/, '');
    this.fetcher = options.fetcher ?? fetch.bind(globalThis);
  }
  get backgroundMode(): BackgroundMode { return this.mode; }
  setBackgroundMode(mode: BackgroundMode): void { this.mode = mode; }
  backgroundUrl(moduleId: number, mode: BackgroundMode = this.mode): string {
    const id = String(moduleId).padStart(2, '0');
    return `${this.base}/backgrounds_${mode}/${mode === 'classic' ? `module${id}_background.png` : `module${id}_background.webp`}`;
  }
  loadImage(url: string): Promise<HTMLImageElement> {
    const absolute = this.resolve(url);
    let task = this.images.get(absolute);
    if (!task) {
      task = new Promise((resolve, reject) => {
        const image = new Image(); image.decoding = 'async'; image.onload = () => resolve(image);
        image.onerror = () => { this.images.delete(absolute); reject(new Error(`Unable to load image: ${absolute}`)); };
        image.src = absolute;
      });
      this.images.set(absolute, task);
    }
    return task;
  }
  async loadBackground(moduleId: number, mode: BackgroundMode = this.mode): Promise<HTMLImageElement> {
    // Explicit mode permits an atomic classic/remaster swap by the caller.
    return this.loadImage(this.backgroundUrl(moduleId, mode));
  }
  async loadBackgroundPair(moduleId: number): Promise<{ remastered: HTMLImageElement; classic: HTMLImageElement }> {
    const [remastered, classic] = await Promise.all([this.loadBackground(moduleId, 'remastered'), this.loadBackground(moduleId, 'classic')]);
    return { remastered, classic };
  }
  loadOverlay(moduleId: number, index: number, frame?: number): Promise<HTMLImageElement> {
    const m = String(moduleId).padStart(2, '0'), i = String(index).padStart(3, '0');
    const filename = frame == null ? `overlay_${i}.png` : `overlay_${i}_frame${String(frame).padStart(3, '0')}.png`;
    return this.loadImage(`${this.base}/overlays/module${m}/${filename}`);
  }
  loadJson<T = unknown>(path: string): Promise<T> {
    const url = this.resolve(path); let task = this.json.get(url) as Promise<T> | undefined;
    if (!task) {
      task = this.fetcher(url).then(async response => {
        if (!response.ok) throw new Error(`Unable to load ${url} (${response.status})`);
        return response.json() as Promise<T>;
      }).catch(error => { this.json.delete(url); throw error; });
      this.json.set(url, task);
    }
    return task;
  }
  loadModule(moduleId: number): Promise<ModuleData> {
    return this.loadJson<ModuleData>(`data/modules/module${String(moduleId).padStart(2, '0')}.json`);
  }
  clear(): void { this.images.clear(); this.json.clear(); }
  private resolve(path: string): string {
    if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
    if (path.startsWith(`${this.base}/`)) return path;
    const normalized = path.replace(/^\.\//, '').replace(/^\//, '');
    return `${this.base}/${normalized.startsWith('assets/') ? normalized.slice(7) : normalized}`;
  }
}
