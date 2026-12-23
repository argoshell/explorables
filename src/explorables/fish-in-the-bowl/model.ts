// The shape of a round world, found from inside it by adding up the angles of a triangle. Distances are in days of swimming, angles in degrees.

import type { Range } from '../../ui/useShared';

export const PAGE = 'blind-spot/fish-in-the-bowl';
const DEG = 180 / Math.PI;

/** The sum of the angles of a triangle with equal sides, on a world this far around. */
export function angleSum(side: number, around: number): number {
  const s = (2 * Math.PI * side) / around;
  return 3 * DEG * Math.acos(Math.tan(s / 2) / Math.tan(s));
}
/** The distance around the world on which such a triangle has this angle sum; endless if the sum is 180 or less. */
export function worldFor(side: number, sum: number): number {
  if (sum <= 180) return Infinity;
  let lo = 3.0001 * side, hi = 1e5 * side;
  if (angleSum(side, lo) <= sum) return lo;
  for (let i = 0; i < 80; i++) { const m = Math.sqrt(lo * hi); if (angleSum(side, m) > sum) lo = m; else hi = m; }
  return lo;
}
/** The worlds that fit a measurement within two standard errors: at least this far around, and at most. */
export function fits(side: number, around: number, error: number): { least: number; most: number } {
  const sum = angleSum(side, around);
  return { least: worldFor(side, sum + 2 * error), most: worldFor(side, sum - 2 * error) };
}

/** The lamp: it does the opposite of the forecast it is shown, and otherwise it is on. */
export const lamp = (shown: 'on' | 'off' | null): 'on' | 'off' => (shown === 'on' ? 'off' : 'on');

/** Planck (2020), with galaxy surveys: the curvature parameter, and its error. Below zero, space would close on itself. */
export const CURVATURE = 0.001, CURVATURE_SD = 0.002, HUBBLE = 67.4;
/** The least distance around our universe, in billions of light years, if it is the simplest closed shape, at two standard errors. */
export const leastAround = () => (2 * Math.PI * (299792.458 / HUBBLE) * 3.2616e-3) / Math.sqrt(-(CURVATURE - 2 * CURVATURE_SD));

export const WORLD: Record<'around' | 'side' | 'error', Range> = { around: [40, 4, 200], side: [2, 0.5, 10], error: [0.5, 0.01, 2] };
