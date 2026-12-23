// A ball rolling from rest down Galileo's board. Lengths along the board are in cubits, times in seconds.
//
// A solid ball that rolls without slipping, held back by a steady rolling resistance c (the resisting force divided by
// the force pressing the ball on the board), speeds up at a = 5/7 g (sin A - c cos A). If the surface is too slippery to
// make it roll (grip below 2/7 (tan A - c) + c, near enough), it slides as it turns, at a = g (sin A - grip cos A).
// Two things make runs differ: the resistance varies from run to run, and so does the timing.

import { DetGaussian } from '../../sim/detmath';
import { Rng } from '../../sim/rng';

export const G = 9.81;
/** Length of Galileo's board, in cubits. */
export const BOARD = 12;
/** Our choice for his cubit, in metres (the Florentine braccio, near enough). */
export const CUBIT = 0.58;
/** The fractions of the board timed in the figures. */
export const PARTS = [0.25, 0.5, 0.75, 1];
/** How much the resistance varies from run to run, as a fraction of itself (standard deviation). */
export const SPREAD = 0.3;

const sinOf = (height: number) => height / BOARD;
const cosOf = (height: number) => Math.sqrt(1 - sinOf(height) ** 2);
const tanOf = (height: number) => sinOf(height) / cosOf(height);

/** Acceleration (m/s^2) of a rolling ball, with one end of the board raised by `height` cubits. 0: it doesn't start. */
export const rollAccel = (height: number, rough: number) => Math.max(0, (5 / 7) * G * (sinOf(height) - rough * cosOf(height)));

/** Seconds to cover `d` cubits from rest at acceleration a; Infinity if it never moves. */
const timeAt = (d: number, a: number) => Math.sqrt((2 * d * CUBIT) / a);

export const rollTime = (d: number, height: number, rough: number) => timeAt(d, rollAccel(height, rough));

/** The ideal: a ball that rolls with nothing holding it back. */
export const lawTime = (d: number, height: number) => rollTime(d, height, 0);
/** How far (cubits) the ideal ball has rolled after t seconds. */
export const lawDistance = (t: number, height: number) => (rollAccel(height, 0) * t * t) / 2 / CUBIT;

/** The least grip (coefficient of friction) that makes a ball roll without slipping, when nothing else resists it. */
export const gripNeeded = (height: number) => (2 / 7) * tanOf(height);
/** How far (cubits) the end must be raised before something held by this share of the force pressing it on the board starts to move:
 * a brick, for grip; a ball at rest, for rolling resistance. */
export const startsAt = (share: number) => (BOARD * share) / Math.sqrt(1 + share * share);
/** Seconds down the whole board for a ball with no rolling resistance on a surface with this much grip. */
export const gripTime = (height: number, grip: number) =>
  grip >= gripNeeded(height) ? lawTime(BOARD, height) : timeAt(BOARD, G * (sinOf(height) - grip * cosOf(height)));

/** The blind-spot strip: its width, where the cross is, where the dot starts and stops, and how far below the cross it runs. */
export const STRIP = { W: 700, CROSS: 24, FROM: 250, TO: 685, DROP: 30, /** Viewing distance, in strip widths. */ AWAY: 2.5 };

export interface Setup {
  /** Cubits one end of the board is raised by. */
  height: number;
  /** Rolling resistance. */
  rough: number;
  /** Standard deviation of the timing error, seconds. */
  timing: number;
}

export interface Run { d: number; t: number }

/** `n` timed runs over each distance. A ball that doesn't start gives no run. */
export function runs({ height, rough, timing }: Setup, distances: number[], n: number, seed: number): Run[] {
  const rng = new Rng(seed), g = new DetGaussian((a, b) => rng.uniform(a, b));
  const out: Run[] = [];
  for (const d of distances) for (let i = 0; i < n; i++) {
    const c = rough * Math.max(0, 1 + SPREAD * g.next(0, 1)), slip = timing * g.next(0, 1);
    const t = rollTime(d, height, c) + slip;
    if (Number.isFinite(t) && t > 0) out.push({ d, t });
  }
  return out;
}

export const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

/** The average time over each distance. */
export const averages = (rs: Run[], distances: number[]): Run[] =>
  distances.map((d) => ({ d, t: mean(rs.filter((r) => r.d === d).map((r) => r.t)) }));

/** A time corrected for a known average resistance: what it would have been with none. */
export const smoothed = (r: Run, height: number, rough: number): Run => ({ d: r.d, t: r.t * Math.sqrt(1 - rough / tanOf(height)) });

// ---- the figures' settings, here so that the tests can check what the page says about them

export const FIRST: Setup = { height: 1, rough: 0.02, timing: 0.1 };
export const SMOOTH = { height: 1.5, timing: 0.1, start: 0.04, min: 0.001, max: 0.04, n: 20, seed: 11 };
export const UNTRIED = { rough: 0.004, timing: 0.1, known: [1, 1.5, 2], n: 10 };
export const GRIP_HEIGHT = 2;

/** How much longer than the ideal the average of the smoothing figure's runs is, as a fraction. */
export function excess(rough: number): number {
  const rs = runs({ ...SMOOTH, rough }, [BOARD], SMOOTH.n, SMOOTH.seed);
  return mean(rs.map((r) => r.t)) / lawTime(BOARD, SMOOTH.height) - 1;
}
