// Electrons through two paths, the paths they would have in Bohm's theory, and a game that shows they don't carry answers with them.

import { Rng } from '../../sim/rng';
import type { Range } from '../../ui/useShared';

export const PAGE = 'blind-spot/before-you-look';

/** How clear the bands are, from 0 to 1, if a detector names the right path with probability `right` (Englert, 1996). */
export const clearness = (right: number) => Math.sqrt(Math.max(0, 1 - (2 * right - 1) ** 2));

/** The chance of landing at x (from -1 to 1 across the screen), up to a constant. `gap` is the distance between the paths. */
export const intensity = (x: number, clear: number, gap: number) => Math.exp(-((x / 0.42) ** 2)) * (1 + clear * Math.cos(gap * 5 * x));

/** Where n electrons land: [across, up] with up from 0 to 1. The same seed gives the same electrons. */
export function land(n: number, clear: number, gap: number, seed: number): [number, number][] {
  const rng = new Rng(seed), out: [number, number][] = [];
  while (out.length < n) { const x = rng.uniform(-1, 1), y = rng.uniform(0, 1); if (rng.uniform(0, 2) < intensity(x, clear, gap)) out.push([x, y]); }
  return out;
}
export const BINS = 60;
export function histogram(pts: [number, number][]): number[] {
  const h = new Array<number>(BINS).fill(0);
  for (const [x] of pts) h[Math.min(BINS - 1, Math.floor(((x + 1) / 2) * BINS))]++;
  return h;
}

// ---- Bohm's paths. Two Gaussian packets at ±D, width S, with hbar = mass = 1. They spread, overlap and make bands.

export const D = 5, S = 0.5, END = 6;
/** The wave at x and t: its density (unnormalized) and Bohm's velocity there. */
export function wave(x: number, t: number): { density: number; v: number } {
  const tau = t / (2 * S * S), k = 1 + tau * tau;
  let re = 0, im = 0, dre = 0, dim = 0;
  // Each packet is exp(-u² (1 - i tau) / (4 S² k)); its slope is the packet times -u (1 - i tau) / (2 S² k)
  for (const c of [-D, D]) {
    const u = x - c, a = Math.exp((-u * u) / (4 * S * S * k)), ph = (u * u * tau) / (4 * S * S * k), r = a * Math.cos(ph), i = a * Math.sin(ph), g = -u / (2 * S * S * k);
    re += r; im += i; dre += g * (r + tau * i); dim += g * (i - tau * r);
  }
  const density = re * re + im * im;
  return { density: density / Math.sqrt(k), v: density > 1e-300 ? (re * dim - im * dre) / density : 0 };
}
/** One path, from x at time 0, as points [x, t]. */
export function path(x0: number, dt = 0.004, every = 15): [number, number][] {
  let x = x0; const out: [number, number][] = [[x, 0]], n = Math.round(END / dt);
  for (let i = 0; i < n; i++) {
    const t = i * dt, a = wave(x, t).v, b = wave(x + (a * dt) / 2, t + dt / 2).v, c = wave(x + (b * dt) / 2, t + dt / 2).v, d = wave(x + c * dt, t + dt).v;
    x += ((a + 2 * b + 2 * c + d) * dt) / 6;
    if ((i + 1) % every === 0) out.push([x, t + dt]);
  }
  return out;
}
/** Starting points that split the wave's starting probability evenly: n in each packet. */
export function starts(n: number): number[] {
  // The normal distribution's quantiles, by bisection on its integral
  const cdf = (z: number) => { let s = 0; const m = 200; for (let i = 0; i < m; i++) s += Math.exp(-(((-6 + ((z + 6) * (i + 0.5)) / m) ** 2) / 2)); return (s * (z + 6)) / m / Math.sqrt(2 * Math.PI); };
  const q = Array.from({ length: n }, (_, i) => { let lo = -5, hi = 5; while (hi - lo > 1e-5) { const m = (lo + hi) / 2; if (cdf(m) < (i + 0.5) / n) lo = m; else hi = m; } return S * lo; });
  return [...q.map((z) => -D + z), ...q.map((z) => D + z)];
}

// ---- the game: each of two players is asked red or blue, and says yes or no. The same answer wins, unless both are asked blue.

export type Plan = [annRed: boolean, annBlue: boolean, benRed: boolean, benBlue: boolean];
export const QUESTIONS: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const wins = (p: Plan, [a, b]: [number, number]) => (p[a] === p[2 + b]) !== (a === 1 && b === 1);
export const score = (p: Plan) => QUESTIONS.filter((q) => wins(p, q)).length / 4;
/** The most that quantum mechanics allows, and what Hensen and others measured (S = 2.42 ± 0.20, with 1/2 + S/8 the share won). */
export const share = (s: number) => 0.5 + s / 8;
export const QUANTUM = share(2 * Math.SQRT2), MEASURED = share(2.42), MEASURED_SD = 0.2 / 8;

export const BENCH: Record<'gap' | 'right' | 'n', Range> = { gap: [6, 1, 12], right: [60, 50, 100], n: [1000, 10, 3000] };
