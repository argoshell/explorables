// What the page's figures share: the color of each kind of thing, and the sandbox's settings in a link.

import type { Theme } from '../../ui/theme';
import { parseHash } from '../../ui/urlState';
import type { Setup } from './model';

export const runColor = (t: Theme) => t.series[1];
export const lawColor = (t: Theme) => t.series[0];
export const mineColor = (t: Theme) => t.series[2];

export const PAGE = 'blind-spot/frictionless-slope';

/** The sandbox's settings: a setup, and how many balls to roll over each distance. */
export interface Box extends Setup { n: number }
const RANGES: Record<keyof Box, [number, number]> = { height: [1, 6], rough: [0, 0.04], timing: [0, 0.5], n: [1, 50] };

/** Settings from a shared link, if they are all there and in range. */
export function sharedSettings(): Box | null {
  const s = parseHash().state as Partial<Box> | null;
  if (!s || typeof s !== 'object') return null;
  const ok = (Object.keys(RANGES) as (keyof Box)[]).every((k) => typeof s[k] === 'number' && s[k] >= RANGES[k][0] && s[k] <= RANGES[k][1]);
  return ok ? { height: s.height!, rough: s.rough!, timing: s.timing!, n: Math.round(s.n!) } : null;
}
