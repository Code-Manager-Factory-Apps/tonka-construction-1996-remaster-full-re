/**
 * Module 02: Avalanche Site Scene (1920x480 wide panning).
 *
 * - Moves snowplow/dozer along CONTUP02 / CONTDN02 mountain road contours
 * - Interactive snowdrifts across the mountain road + stranded green car rescue
 * - '?' -> Help 52, Info -> 14, Back -> Main Map 10, Complete -> Cert 62
 */

import { AVALANCHE_SITE_CONFIG } from '../data/placements_wide_sites';
import { WideSiteBase } from './SiteHud';

export class AvalancheSiteScene extends WideSiteBase {
  constructor() {
    super(AVALANCHE_SITE_CONFIG);
  }

  protected override renderSiteEffects(
    ctx2d: CanvasRenderingContext2D,
    camX: number,
    timeSec: number
  ): void {
    this.drawObjectivePointer(ctx2d, camX, timeSec, 155);
  }
}
