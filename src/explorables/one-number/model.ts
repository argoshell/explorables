// A sea fished by a rule, with good and bad years, and the planet of daisies of Watson and Lovelock (1983).

import type { Range } from '../../ui/useShared';
import { Rng } from '../../sim/rng';

export const PAGE = 'blind-spot/one-number';

// ---- the sea. Fish are counted in percent of a full sea

export const GROWTH = 0.3, YEARS = 100, SEAS = 20, GONE = 1;
/** The most a sea can replace in an ordinary year: when it is half full. */
export const MOST = (GROWTH * 100) / 4;
export interface Rule { kind: 'amount' | 'share'; take: number; swing: number; over: number }

/** One sea, year by year. Growth goes up and down by up to `swing` percent, and those who set the catch think there are `over` percent more fish than there are. */
export function sea(rule: Rule, seed: number): { fish: number[]; caught: number } {
  const rng = new Rng(seed * 7919 + 1), fish = [100]; let x = 100, caught = 0;
  for (let y = 0; y < YEARS; y++) {
    const g = GROWTH * (1 + (rule.swing / 100) * rng.uniform(-1, 1)), want = rule.kind === 'amount' ? rule.take : (rule.take / 100) * x * (1 + rule.over / 100);
    const c = Math.min(x, want);
    x = x - c + g * x * (1 - x / 100); caught += c;
    if (x < GONE) x = 0;
    fish.push(x);
  }
  return { fish, caught };
}
export interface Outcome { runs: number[][]; empty: number; yearly: number }
export function seas(rule: Rule): Outcome {
  const all = Array.from({ length: SEAS }, (_, i) => sea(rule, i + 1));
  return { runs: all.map((s) => s.fish), empty: all.filter((s) => s.fish[YEARS] === 0).length, yearly: all.reduce((n, s) => n + s.caught, 0) / SEAS / YEARS };
}

// ---- the planet

const SUN = 917, SIGMA = 5.67e-8, SPREAD = 2.06e9, BLACK = 0.25, BARE = 0.5, WHITE = 0.75, DEATH = 0.3;
export const BEST = 22.5; // °C, where daisies grow fastest
export interface Planet { sun: number; temp: number; bare: number; black: number; white: number }
const warmth = (sun: number, albedo: number) => (((SUN * sun) / 100) * (1 - albedo)) / SIGMA;
/** The planet with no daisies on it, in °C. */
export const bareTemp = (sun: number) => warmth(sun, BARE) ** 0.25 - 273.15;
export const [DIM, BRIGHT] = [60, 170];
/** The sun brightens slowly (or dims, going the other way), one percent at a time, and the daisies settle at each step. Always listed from dim to bright. */
export function sweep(dimming = false): Planet[] {
  let b = 0.01, w = 0.01; const out: Planet[] = [];
  for (let k = 0; k <= BRIGHT - DIM; k++) {
    const sun = dimming ? BRIGHT - k : DIM + k;
    let t4 = 0;
    for (let i = 0; i < 400; i++) {
      const free = 1 - b - w, albedo = b * BLACK + w * WHITE + free * BARE; t4 = warmth(sun, albedo);
      const grow = (a: number) => { const T = (SPREAD * (albedo - a) + t4) ** 0.25; return Math.max(0, 1 - 0.003265 * (273.15 + BEST - T) ** 2); };
      const gb = grow(BLACK), gw = grow(WHITE);
      b = Math.max(0.01, b + 0.5 * b * (free * gb - DEATH)); w = Math.max(0.01, w + 0.5 * w * (free * gw - DEATH)); // A few seeds are always left
    }
    out.push({ sun, temp: t4 ** 0.25 - 273.15, bare: bareTemp(sun), black: b, white: w });
  }
  return dimming ? out.reverse() : out;
}

export const OWN: Record<'share' | 'take' | 'swing' | 'over', Range> = { share: [0, 0, 1], take: [5, 1, 40], swing: [100, 0, 100], over: [0, 0, 150] };
