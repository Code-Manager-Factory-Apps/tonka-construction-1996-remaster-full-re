export const LOGICAL_WIDTH = 640;
export const LOGICAL_HEIGHT = 480;
export const CHROMA_KEY_RGB = 0x0f; // original indexed palette key 0x0f
export const CHROMA_KEY = '#0dff0b';

export type CursorKind = 'default' | 'pointer' | 'glove' | 'wrench';
export type BackgroundMode = 'remastered' | 'classic';
export interface Point { x: number; y: number }
export interface Rect extends Point { width: number; height: number }
export interface SpritePlacement extends Rect {
  id: string;
  image: CanvasImageSource;
  alpha?: number;
  frame?: number;
  layer?: number;
  bob?: boolean;
  bobAmplitude?: number;
  bobPeriodMs?: number;
  chromaKey?: boolean;
}
export interface Hotspot extends Rect {
  id: string;
  cursor?: CursorKind;
  enabled?: boolean;
  navModule?: number;
  onClick?: (point: Point, event: 'mouse' | 'touch') => void;
  onHover?: (hovered: boolean) => void;
}
export interface SceneDescription {
  moduleId: number;
  backgroundWidth?: number;
  backgroundHeight?: number;
  background?: CanvasImageSource;
  sprites?: SpritePlacement[];
  hotspots?: Hotspot[];
  backgroundKey?: string;
  cameraX?: number;
}
export interface SceneContext {
  readonly width: 640;
  readonly height: 480;
  readonly elapsedMs: number;
  readonly deltaMs: number;
  readonly cameraX: number;
  navigate(moduleId: number): void;
  requestRender(): void;
}
export interface ModuleData {
  module_id: number;
  bg_width: number;
  bg_height: number;
  entries?: Array<{ index: number; width: number; height: number; frames?: number; nav_module?: number }>;
  [key: string]: unknown;
}
export interface ContourData { points?: Array<Point | number[]>; frames?: number[]; [key: string]: unknown }
export interface PathData { segments?: Array<Array<Point | number[]>>; [key: string]: unknown }
export function isChromaKeyColor(r: number, g: number, b: number, tolerance = 0): boolean {
  return Math.abs(r - 13) <= Math.max(2, tolerance) && Math.abs(g - 255) <= Math.max(2, tolerance) && Math.abs(b - 11) <= Math.max(2, tolerance);
}
