/**
 * Module 03: Desert Site Scene (1908x480 wide panning).
 *
 * - Moves motor grader along CONTUP03 / CONTDN03 desert highway contours
 * - Interactive boulder clearing, roadbed grading, asphalt paving, and canyon bridge
 * - '?' -> Help 53, Info -> 14, Back -> Main Map 10, Complete -> Cert 63
 */

import { DESERT_SITE_CONFIG } from '../data/placements_wide_sites';
import { WideSiteBase } from './SiteHud';

export class DesertSiteScene extends WideSiteBase {
  constructor() {
    super(DESERT_SITE_CONFIG);
  }

  protected override renderSiteEffects(
    ctx2d: CanvasRenderingContext2D,
    camX: number,
    timeSec: number
  ): void {
    this.drawObjectivePointer(ctx2d, camX, timeSec, 195);
  }
}
