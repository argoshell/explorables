// Seeing as a guess, and two ways to catch a ball: work out where it will land, or keep it rising steadily (Chapman, 1968). Meters and seconds.

import type { Range } from '../../ui/useShared';

export const PAGE = 'blind-spot/catch-a-ball';

// ---- a guess: what is expected and what the eyes say, each weighed by how sharp it is

export const EXPECT = 40, EXPECT_SD = 10, TRUE = 20;
/** How far away the car looks, if the eyes are off by this much. */
export const looks = (eyes: number) => (TRUE / eyes ** 2 + EXPECT / EXPECT_SD ** 2) / (1 / eyes ** 2 + 1 / EXPECT_SD ** 2);
export const looksSd = (eyes: number) => 1 / Math.sqrt(1 / eyes ** 2 + 1 / EXPECT_SD ** 2);
export const bell = (x: number, mid: number, sd: number) => Math.exp(-((x - mid) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

// ---- the ball

export const G = 9.81, WIND_FROM = 1, LOOK = 0.3, STEP = 0.01, FAST = 8, REACH = 1;
export interface Hit { out: number; up: number; start: number; wind: number; hidden: number }
export const flight = (h: Hit) => (2 * h.up) / G;
export const ball = (h: Hit, t: number): [number, number] => [h.out * t + (h.wind / 2) * Math.max(0, t - WIND_FROM) ** 2, h.up * t - (G / 2) * t * t];
export const lands = (h: Hit) => ball(h, flight(h))[0];

/** How high the ball looks to a fielder: the height over the distance. */
export const image = (h: Hit, t: number, x: number) => { const [bx, by] = ball(h, t); return by / Math.max(0.3, x - bx); };
/** The steady rate at which it seemed to rise in the first moments, before the fielder moves. */
export const rate = (h: Hit) => image(h, LOOK, h.start) / LOOK;

export type Fielder = 'watches' | 'works it out';
const kept = new Map<string, number[]>();
/** Where a fielder is, every hundredth of a second. The last few runs are kept, since a figure asks for each several times. */
export function play(h: Hit, who: Fielder): number[] {
  const key = [who, h.out, h.up, h.start, h.wind, h.hidden].join(), old = kept.get(key);
  if (old) return old;
  if (kept.size > 7) kept.clear();
  const xs = run(h, who); kept.set(key, xs); return xs;
}
function run(h: Hit, who: Fielder): number[] {
  const T = flight(h), n = Math.round(T / STEP), c = rate(h), xs = [h.start]; let x = h.start, v = 0;
  for (let i = 1; i <= n; i++) {
    const t = i * STEP;
    if (t > LOOK) {
      if (who === 'works it out') v = Math.max(-FAST, Math.min(FAST, (h.out * T - x) / STEP)); // From the speed at the start. It knows nothing of the wind
      else if (t <= h.hidden) {
        // Be where the ball looks as high as a steady rise says it should: that is all this fielder does
        const [bx, by] = ball(h, t), to = bx + by / (c * t);
        v = Math.max(-FAST, Math.min(FAST, (to - x) / STEP));
      } // Once the ball is out of sight, keep running the same way
    }
    x += v * STEP; xs.push(x);
  }
  return xs;
}
export const miss = (h: Hit, who: Fielder) => play(h, who).at(-1)! - lands(h);
export const caught = (h: Hit, who: Fielder) => Math.abs(miss(h, who)) <= REACH;

/** Balls for the reader to catch by hand. */
export const PITCHES: Hit[] = [[12, 20, 36], [9, 20, 48], [13, 18, 58], [10, 21, 33], [11, 19, 52]].map(([out, up, start]) => ({ out, up, start, wind: 0, hidden: 99 }));
export const HAND_SPEED = 7, HAND_REACH = 2, SLOW = 0.5;

export const FIELD: Record<'out' | 'up' | 'start' | 'wind' | 'hidden', Range> = { out: [12, 5, 18], up: [20, 12, 26], start: [38, 20, 80], wind: [0, -5, 5], hidden: [6, 0.5, 6] };
