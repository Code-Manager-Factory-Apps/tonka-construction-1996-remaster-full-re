/**
 * Module 01: Quarry Site Scene (1280x480 wide panning).
 *
 * - Moves loader/dozer along CONTUP01 / CONTDN01 contours
 * - Interactive rock wall blast, rock piles, boulders, and crusher hopper
 * - '?' -> Help 51, Info -> 14, Back -> Main Map 10, Complete -> Cert 61
 */

import { QUARRY_SITE_CONFIG } from '../data/placements_wide_sites';
import { WideSiteBase } from './SiteHud';

export class QuarrySiteScene extends WideSiteBase {
  constructor() {
    super(QUARRY_SITE_CONFIG);
  }

  protected override renderSiteEffects(
    ctx2d: CanvasRenderingContext2D,
    camX: number,
    timeSec: number
  ): void {
    this.drawObjectivePointer(ctx2d, camX, timeSec, 185);
  }
}
