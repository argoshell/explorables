// Twelve vivid colors in a ring, people who may see them swapped around, and the questions that can or can't tell.

import type { Range } from '../../ui/useShared';

export const PAGE = 'blind-spot/your-red';
export const COLORS = ['red', 'orange', 'yellow', 'lime', 'green', 'sea green', 'cyan', 'sky blue', 'blue', 'violet', 'magenta', 'pink'];
export const N = COLORS.length;
export const paint = (i: number) => `hsl(${i * 30} 100% 50%)`;

/** How light the vivid color looks, from 0 (black) to 100 (white): CIE L* of the color on a standard screen. */
export function lightness(i: number): number {
  const h = i * 30, ch = (n: number) => { const k = (n + h / 30) % 12; return 0.5 - 0.5 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const Y = 0.2126 * lin(ch(0)) + 0.7152 * lin(ch(8)) + 0.0722 * lin(ch(4));
  return Y > 0.008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y;
}

/** Someone's swap: which color they see when shown color i. Turned around the ring by some steps, and perhaps mirrored first. */
export interface Swap { turn: number; mirror: boolean }
export const sees = (s: Swap, i: number) => (((s.mirror ? -i : i) + s.turn) % N + N) % N;
/** Everyone learned the names from the same things, so each says the usual name for whatever they see when shown it. */
export const says = (s: Swap, i: number) => { const seen = sees(s, i); for (let j = 0; j < N; j++) if (sees(s, j) === seen) return COLORS[j]; return ''; };
const apart = (a: number, b: number) => Math.min((a - b + N) % N, (b - a + N) % N);
/** Which of b and c is more like a, to them? */
export const nearer = (s: Swap, a: number, b: number, c: number) => { const p = apart(sees(s, a), sees(s, b)), q = apart(sees(s, a), sees(s, c)); return p === q ? 'neither' : COLORS[p < q ? b : c]; };
/** Which of a and b is lighter, to them? Differences under 5 points are too close to call. */
export const CLOSE = 5;
export const lighter = (s: Swap, a: number, b: number) => { const d = lightness(sees(s, a)) - lightness(sees(s, b)); return Math.abs(d) < CLOSE ? 'too close to call' : COLORS[d > 0 ? a : b]; };

export const SAME: Swap = { turn: 0, mirror: false };
/** The pairs of colors, of 66, about which someone with this swap says plainly the opposite of everyone else. */
export function caught(s: Swap): [number, number][] {
  const out: [number, number][] = [];
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { const x = lighter(SAME, a, b), y = lighter(s, a, b); if (x !== y && x !== 'too close to call' && y !== 'too close to call') out.push([a, b]); }
  return out;
}
export const PAIRS = (N * (N - 1)) / 2;
export const BEN: Swap = { turn: 6, mirror: false };

export const SWAPS: Record<'turn' | 'mirror', Range> = { turn: [6, 0, 11], mirror: [0, 0, 1] };
