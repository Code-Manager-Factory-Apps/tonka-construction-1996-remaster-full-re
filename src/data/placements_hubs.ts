/** Hand measured 640x480 placements for the title, sign-in and hub screens.
 * Coordinates are top-left sprite anchors; they are deliberately independent
 * of the module JSON cx/cy fields, which are animation data rather than screen positions.
 */
export type HubPlacement = { x: number; y: number; w?: number; h?: number; nav?: number; label?: string };
export const HUB_PLACEMENTS: Record<number, HubPlacement[]> = {
  10: [
    { x: 132, y: 205, w: 188, h: 170, nav: 1 }, { x: 300, y: 10, w: 300, h: 182, nav: 2 }, { x: 0, y: 38, w: 180, h: 188, nav: 3 },
    { x: 424, y: 118, w: 188, h: 170, nav: 11 }, { x: 338, y: 338, w: 164, h: 142, nav: 12 }, { x: 375, y: 328, w: 130, h: 118, nav: 11 },
    { x: 338, y: 338, w: 164, h: 142, nav: 12, label: 'garage' }, { x: 14, y: 345, w: 86, h: 133, nav: 13 },
    { x: 500, y: 265, w: 140, h: 215, nav: 68, label: 'master builder' },
  ],
  11: [
    { x: 98, y: 105, nav: 4 }, { x: 295, y: 100, nav: 5 }, { x: 442, y: 99, nav: 6 },
    { x: 12, y: 12, nav: 55, label: '?' }, { x: 12, y: 414, nav: 10, label: 'back' },
  ],
  16: [
    { x: 112, y: 113, nav: 4 }, { x: 291, y: 85, nav: 5 }, { x: 444, y: 115, nav: 6 },
    { x: 12, y: 414, nav: 10, label: 'back' },
  ],
  12: [
    { x: 86, y: 145, nav: 7 }, { x: 265, y: 170, nav: 8 }, { x: 425, y: 153, nav: 9 },
    { x: 12, y: 12, nav: 67, label: 'certificate' }, { x: 12, y: 414, nav: 10, label: 'back' },
  ],
  15: [
    { x: 447, y: 347, w: 86, h: 133, nav: 13, label: 'punch clock' },
    { x: 0, y: 343, w: 297, h: 137, nav: 13, label: 'pickup' },
  ],
};

export const TITLE_HOTSPOTS = [{ x: 0, y: 0, w: 640, h: 480, nav: 15 }];
export const TIME_CARD_RECT = { x: 48, y: 22, w: 538, h: 428 };
export const TIME_CARD_STAMP_CELLS = [
  { x: 63, y: 105, w: 175, h: 79 }, { x: 239, y: 105, w: 157, h: 79 }, { x: 397, y: 105, w: 174, h: 79 },
  { x: 63, y: 185, w: 175, h: 78 }, { x: 239, y: 185, w: 157, h: 78 }, { x: 397, y: 185, w: 174, h: 78 },
  { x: 63, y: 264, w: 175, h: 88 }, { x: 239, y: 264, w: 157, h: 88 }, { x: 397, y: 264, w: 174, h: 88 },
];
export const TIME_CARD_NAMES = ['Quarry', 'Avalanche', 'Desert', 'Park', 'Castle', 'Hi-Rise', 'Monster', 'Dozer', 'Grader'];

const imageCache = new Map<string, HTMLImageElement>();
export function sprite(ctx: CanvasRenderingContext2D, url: string, x: number, y: number, w?: number, h?: number): void {
  let im = imageCache.get(url);
  if (!im) { im = new Image(); im.src = url; imageCache.set(url, im); }
  if (im.complete && im.naturalWidth) ctx.drawImage(im, x, y, w ?? im.width, h ?? im.height);
}
export function asset(module: number, index: number, frame = 0): string {
  return `./assets/overlays/module${String(module).padStart(2, '0')}/overlay_${String(index).padStart(3, '0')}${frame ? `_frame${String(frame).padStart(3, '0')}` : ''}.png`;
}
export function frameAsset(module: number, index: number, frame: number): string {
  return `./assets/overlays/module${String(module).padStart(2, '0')}/overlay_${String(index).padStart(3, '0')}_frame${String(frame).padStart(3, '0')}.png`;
}
export function background(ctx: CanvasRenderingContext2D, module: number): void {
  sprite(ctx, `./assets/backgrounds_classic/module${String(module).padStart(2, '0')}_background.png`, 0, 0, 640, 480);
}
export function titleGround(ctx: CanvasRenderingContext2D): void {
  const url = './assets/backgrounds_classic/module01_background.png';
  let im = imageCache.get(url);
  if (!im) { im = new Image(); im.src = url; imageCache.set(url, im); }
  if (im.complete && im.naturalWidth) ctx.drawImage(im, 0, 0, Math.min(640, im.naturalWidth), 480, 0, 0, 640, 480);
}
export function hit(x: number, y: number, r: HubPlacement): boolean {
  const w = r.w ?? 76, h = r.h ?? 76;
  return x >= r.x && x <= r.x + w && y >= r.y && y <= r.y + h;
}
