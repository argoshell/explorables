// A dish of chemistry, by Gray and Scott's reaction (Pearson, 1993). Food U flows in everywhere. V turns food into more V (U + 2V gives 3V), and
// is washed out. A third number per cell follows the V that was there when it was marked. The dish wraps around at its edges.

import { Rng } from '../../sim/rng';
import type { Range } from '../../ui/useShared';

export const PAGE = 'blind-spot/what-stays';
export const N = 96, DU = 0.16, DV = 0.08;
/** The rates at which food comes in and V goes out. At these, spots grow and divide. */
export const FEED = 0.0367, LOSS = 0.0649;

export interface Dish { u: Float32Array; v: Float32Array; marked: Float32Array; u2: Float32Array; v2: Float32Array; m2: Float32Array; steps: number }

export function dish(spots: [number, number][] = [[N / 2, N / 2]], r = 5): Dish {
  const f = () => new Float32Array(N * N), d: Dish = { u: f().fill(1), v: f(), marked: f(), u2: f(), v2: f(), m2: f(), steps: 0 };
  for (const [cx, cy] of spots) paint(d, cx, cy, r, (i) => { d.u[i] = 0.5; d.v[i] = 0.25; });
  return d;
}
// A settled spot from its middle outward, one number per cell, after 1500 steps from dish(). Growing one takes too long to do while the page draws.
const SPOT_U = [0.292, 0.299, 0.331, 0.42, 0.58, 0.739, 0.847, 0.91, 0.947, 0.969, 0.982, 0.989, 0.993, 0.996, 0.998, 0.999, 0.999, 0.999, 1, 1, 1, 1, 1, 1];
const SPOT_V = [0.323, 0.33, 0.339, 0.305, 0.193, 0.084, 0.03, 0.01, 0.003, 0.001, 0];
const at = (a: number[], r: number, end: number) => { const i = Math.floor(r); return i + 1 >= a.length ? end : a[i] + (a[i + 1] - a[i]) * (r - i); };
/** A dish with settled spots at these places. */
export function settled(places: [number, number][] = [[N / 2, N / 2]]): Dish {
  const d = dish([]);
  for (let i = 0; i < N * N; i++) {
    const x = i % N, y = (i - x) / N, r = Math.min(...places.map(([a, b]) => Math.hypot(Math.min(Math.abs(x - a), N - Math.abs(x - a)), Math.min(Math.abs(y - b), N - Math.abs(y - b)))));
    d.u[i] = at(SPOT_U, r, 1); d.v[i] = at(SPOT_V, r, 0);
  }
  return d;
}
/** Does something to every cell within r of a place. */
export function paint(_: Dish, cx: number, cy: number, r: number, f: (i: number) => void) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
    if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) f((((y % N) + N) % N) * N + (((x % N) + N) % N));
  }
}
/** Takes the V away, and puts food in its place. */
export const wipe = (d: Dish, x: number, y: number, r: number) => paint(d, x, y, r, (i) => { d.u[i] = 1; d.v[i] = 0; d.marked[i] = 0; });
export const mark = (d: Dish) => d.marked.set(d.v);

export function step(d: Dish, feed = FEED, loss = LOSS) {
  const { u, v, marked: m, u2, v2, m2 } = d;
  for (let y = 0; y < N; y++) {
    const up = ((y + N - 1) % N) * N, dn = ((y + 1) % N) * N, row = y * N;
    for (let x = 0; x < N; x++) {
      const i = row + x, l = row + (x === 0 ? N - 1 : x - 1), r = row + (x === N - 1 ? 0 : x + 1), a = u[i], b = v[i], made = a * b * b;
      u2[i] = a + DU * (u[up + x] + u[dn + x] + u[l] + u[r] - 4 * a) - made + feed * (1 - a);
      v2[i] = b + DV * (v[up + x] + v[dn + x] + v[l] + v[r] - 4 * b) + made - (feed + loss) * b;
      // Marked V spreads and washes out like the rest, but new V is made of food, so it isn't marked
      m2[i] = m[i] + DV * (m[up + x] + m[dn + x] + m[l] + m[r] - 4 * m[i]) - (feed + loss) * m[i];
    }
  }
  d.u = u2; d.u2 = u; d.v = v2; d.v2 = v; d.marked = m2; d.m2 = m; d.steps++;
}
export function run(d: Dish, n: number, feed = FEED, loss = LOSS) { for (let i = 0; i < n; i++) step(d, feed, loss); return d; }

export const total = (a: Float32Array) => { let s = 0; for (const v of a) s += v; return s; };
/** Mixes the dish completely: every cell gets the average. */
export function stir(d: Dish) { for (const a of [d.u, d.v, d.marked]) a.fill(total(a) / a.length); }

/** How many separate patches of V there are. */
export function spots(d: Dish, level = 0.15): number {
  const seen = new Uint8Array(N * N), stack: number[] = []; let n = 0;
  for (let s = 0; s < N * N; s++) {
    if (seen[s] || d.v[s] < level) continue;
    n++; seen[s] = 1; stack.push(s);
    while (stack.length) {
      const i = stack.pop()!, x = i % N, y = (i - x) / N;
      for (const j of [y * N + ((x + 1) % N), y * N + ((x + N - 1) % N), ((y + 1) % N) * N + x, ((y + N - 1) % N) * N + x]) if (!seen[j] && d.v[j] >= level) { seen[j] = 1; stack.push(j); }
    }
  }
  return n;
}

/** A dish for the garden: several spots at places set by the seed. */
export function garden(seed: number): Dish {
  const rng = new Rng(seed);
  return dish(Array.from({ length: 6 }, () => [rng.uniform(10, N - 10), rng.uniform(10, N - 10)]), 4);
}
export const GARDEN: Record<'feed' | 'loss' | 'seed', Range> = { feed: [3.67, 1, 8], loss: [6.49, 4, 7], seed: [1, 1, 99] };

// ---- what counts as alive

export const TESTS = ['keeps itself going', 'heals', 'makes copies', 'passes on differences', 'has a skin or edge it makes itself'] as const;
/** Our own calls, some of them debatable. In the order of TESTS. */
export const THINGS: { name: string; has: boolean[] }[] = [
  { name: 'a cat', has: [true, true, true, true, true] },
  { name: 'a mule', has: [true, true, false, false, true] },
  { name: 'a seed, dry for years', has: [false, false, true, true, true] },
  { name: 'a virus', has: [false, false, true, true, true] },
  { name: 'a flame', has: [true, true, true, false, false] },
  { name: 'a spot in the dish', has: [true, true, true, false, false] },
  { name: 'a crystal', has: [false, true, true, false, false] },
];
export const alive = (has: boolean[], asked: boolean[]) => asked.every((a, i) => !a || has[i]);
