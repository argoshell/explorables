// What the frictionless-slope page claims.

import { describe, expect, it } from 'vitest';
import {
  averages, BOARD, excess, FIRST, G, GRIP_HEIGHT, gripNeeded, gripTime, lawDistance, lawTime, mean, PARTS, rollAccel, rollTime, runs,
  SMOOTH, smoothed, startsAt, STRIP, UNTRIED,
} from '../src/explorables/frictionless-slope/model';

const dists = PARTS.map((p) => p * BOARD);

/** Roll and turn a ball step by step from the forces, without assuming that it rolls. */
function stepped(height: number, rough: number, grip: number): number {
  const s = height / BOARD, c = Math.sqrt(1 - s * s), dt = 1e-4, r = 0.02;
  let v = 0, w = 0, x = 0, t = 0;
  while (x < BOARD * 0.58) {
    // Friction that would keep it rolling, limited by the grip
    const need = (2 / 7) * G * s + (5 / 7) * rough * G * c;
    const f = v - w * r > 1e-6 || need > grip * G * c ? grip * G * c : need;
    v += (G * s - f) * dt;
    w += ((f - rough * G * c) * r / (0.4 * r * r)) * dt;
    x += v * dt; t += dt;
  }
  return t;
}

describe('the rolling ball', () => {
  it('matches a step-by-step simulation from the forces, rolling, resisted and sliding', () => {
    expect(stepped(1.5, 0, 0.5)).toBeCloseTo(lawTime(BOARD, 1.5), 2);
    expect(stepped(1.5, 0.02, 0.5)).toBeCloseTo(rollTime(BOARD, 1.5, 0.02), 2);
    for (const grip of [0, 0.02, 0.04]) expect(stepped(GRIP_HEIGHT, 0, grip)).toBeCloseTo(gripTime(GRIP_HEIGHT, grip), 2);
  });

  it('covers a quarter of the board in half the time, with or without a steady resistance', () => {
    for (const rough of [0, 0.02]) expect(rollTime(BOARD / 4, 1, rough) / rollTime(BOARD, 1, rough)).toBeCloseTo(0.5, 12);
  });

  it('agrees with itself: distance after the time to a distance', () => {
    expect(lawDistance(lawTime(7, 1.5), 1.5)).toBeCloseTo(7, 10);
  });
});

describe('the blind-spot strip', () => {
  // Ling, Silson and McIntosh (2021): centered 16 degrees out and 2 below, about 6 wide and 7 high
  const deg = (px: number) => (Math.atan(px / (STRIP.W * STRIP.AWAY)) * 180) / Math.PI;
  it('takes the dot from outside a typical blind spot, through it, and out again, from the distance the page gives', () => {
    expect(deg(STRIP.FROM - STRIP.CROSS)).toBeLessThan(13);
    expect(deg(STRIP.TO - STRIP.CROSS)).toBeGreaterThan(19);
    expect(Math.abs(deg(STRIP.DROP) - 2)).toBeLessThan(3.5 / 2);
  });
  it('is 6 or 7 cm wide on a screen 60 cm away', () => {
    expect(60 * (Math.tan((19 * Math.PI) / 180) - Math.tan((13 * Math.PI) / 180))).toBeCloseTo(6.8, 1);
  });
});

describe('what the percentages mean', () => {
  it('4% roughness holds a ball until about half a cubit; 10% grip holds a brick until about 1.2; 0% holds nothing', () => {
    expect(startsAt(0.04)).toBeCloseTo(0.5, 1);
    expect(startsAt(0.1)).toBeCloseTo(1.2, 1);
    expect(startsAt(0)).toBe(0);
    expect(rollAccel(startsAt(0.04) - 0.01, 0.04)).toBe(0);
    expect(rollAccel(startsAt(0.04) + 0.01, 0.04)).toBeGreaterThan(0);
  });
  it('turning the ball fully takes about 5% grip on the slope in the figure', () => {
    expect(Math.round(gripNeeded(GRIP_HEIGHT) * 100)).toBe(5);
  });
});

describe('the figures', () => {
  it('the first slope takes between 5 and 6 seconds, long enough to time by hand', () => {
    const t = rollTime(BOARD, FIRST.height, FIRST.rough);
    expect(t).toBeGreaterThan(5);
    expect(t).toBeLessThan(6);
  });

  it('every real run is slower than the ideal; only timing errors put a measured time under it', () => {
    for (const rough of [0.001, 0.01, 0.04]) {
      for (const r of runs({ height: SMOOTH.height, rough, timing: 0 }, dists, 200, 5)) expect(r.t).toBeGreaterThanOrEqual(lawTime(r.d, SMOOTH.height));
    }
    const timed = runs({ height: SMOOTH.height, rough: 0.001, timing: SMOOTH.timing }, [BOARD], 200, 5);
    expect(timed.some((r) => r.t < lawTime(BOARD, SMOOTH.height))).toBe(true);
  });

  it('smoothing brings the average closer; the goal (within 2%) starts unmet and can be met', () => {
    expect(excess(SMOOTH.start)).toBeGreaterThan(0.15);
    expect(excess(0.02)).toBeLessThan(excess(0.04));
    expect(Math.abs(excess(SMOOTH.min))).toBeLessThan(0.02);
    // Not met anywhere on the rough half of the range
    for (let c = 0.02; c <= 0.04; c += 0.001) expect(Math.abs(excess(c))).toBeGreaterThan(0.02);
  });

  it('every run on the figures starts, at every setting offered', () => {
    expect(runs({ ...SMOOTH, rough: SMOOTH.max }, dists, 20, SMOOTH.seed)).toHaveLength(80);
    expect(runs(FIRST, dists, 10, 3)).toHaveLength(40);
  });

  it('averages corrected for roughness land on the law within 3%', () => {
    for (const a of averages(runs(FIRST, dists, 10, 3), dists)) {
      expect(Math.abs(smoothed(a, FIRST.height, FIRST.rough).t / lawTime(a.d, FIRST.height) - 1)).toBeLessThan(0.03);
    }
  });

  it('on untried slopes from 1 to 6 cubits, ten runs average within 5% of the prediction', () => {
    for (let h = 1; h <= 6; h += 0.5) {
      const rs = runs({ height: h, rough: UNTRIED.rough, timing: UNTRIED.timing }, [BOARD], UNTRIED.n, Math.round(h * 10));
      expect(Math.abs(mean(rs.map((r) => r.t)) / lawTime(BOARD, h) - 1), `height ${h}`).toBeLessThan(0.05);
    }
  });

  it('with no grip at all the ball slides, and arrives about 15% sooner than the rolling ideal', () => {
    const ratio = gripTime(GRIP_HEIGHT, 0) / lawTime(BOARD, GRIP_HEIGHT);
    expect(ratio).toBeCloseTo(Math.sqrt(5 / 7), 10);
    expect(1 - ratio).toBeCloseTo(0.15, 2);
    // The two regimes meet where slipping starts
    const g = gripNeeded(GRIP_HEIGHT);
    expect(gripTime(GRIP_HEIGHT, g - 1e-9)).toBeCloseTo(gripTime(GRIP_HEIGHT, g), 6);
    expect(g).toBeCloseTo(0.048, 3);
    expect(rollAccel(GRIP_HEIGHT, 0)).toBeCloseTo((5 / 7) * G * (GRIP_HEIGHT / BOARD), 12);
  });
});
