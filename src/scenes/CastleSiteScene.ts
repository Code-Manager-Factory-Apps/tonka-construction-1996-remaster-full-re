import { CITY_SITE_CONFIGS } from '../data/placements_city_sites';
import { CitySiteScene } from './ParkSiteScene';

/** Module 05: move and hoist the original stonework to finish the castle. */
export class CastleSiteScene extends CitySiteScene {
  constructor() { super(CITY_SITE_CONFIGS[5]); }
}
