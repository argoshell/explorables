// What the page's figures share: the color of each thing, and the sandbox's settings in a link.

import type { Theme } from '../../ui/theme';
import { parseHash } from '../../ui/urlState';
import { LIQUIDS, type Liquid } from './model';

/** One color, one meaning, everywhere on the page. Air is the green one; hands and wood and metal use the theme's ink. */
export const liquidColor = (t: Theme): Record<Liquid, string> => ({ mercury: t.text2, alcohol: t.series[7], water: t.series[0] });
export const airColor = (t: Theme) => t.series[2];

export const PAGE = 'blind-spot/three-thermometers';

/** The sandbox: the two tubs the thermometers are marked in, and the one to trust. */
export interface Box { lo: number; hi: number; trust: Liquid }

/** Settings from a shared link, if they are all there and in range. */
export function sharedSettings(): Box | null {
  const s = parseHash().state as Partial<Box> | null;
  if (!s || typeof s !== 'object') return null;
  const { lo, hi, trust } = s;
  if (typeof lo !== 'number' || typeof hi !== 'number' || !(lo >= 0 && lo <= 45 && hi >= 55 && hi <= 100) || !LIQUIDS.includes(trust as Liquid)) return null;
  return { lo: Math.round(lo), hi: Math.round(hi), trust: trust as Liquid };
}
