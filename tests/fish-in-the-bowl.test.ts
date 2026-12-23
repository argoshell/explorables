// What the page about cosmology claims.

import { describe, expect, it } from 'vitest';
import { angleSum, fits, lamp, leastAround, worldFor } from '../src/explorables/fish-in-the-bowl/model';

describe('a round world from inside', () => {
  it('three right angles when each side is a quarter of the way around', () => { expect(angleSum(1, 4)).toBeCloseTo(270, 8); });
  it('the extra angle is the triangle\'s area over the radius squared', () => {
    const around = 500, r = around / (2 * Math.PI);
    expect(((angleSum(1, around) - 180) * Math.PI) / 180).toBeCloseTo(Math.sqrt(3) / 4 / r ** 2, 7);
  });
  it('it finds the world back from the angles', () => { for (const c of [5, 20, 150]) expect(worldFor(1, angleSum(1, c))).toBeCloseTo(c, 3); });
  it('a world of 50 can be proved round with a good enough measurement, and may be endless without one', () => {
    expect(fits(1, 50, 0.1).most).toBeLessThan(Infinity);
    expect(fits(1, 50, 0.5).most).toBe(Infinity);
    for (const e of [0.01, 0.1, 1]) { const f = fits(1, 80, e); expect(f.least).toBeLessThanOrEqual(80); expect(f.most).toBeGreaterThanOrEqual(80); }
  });
  it('if a flat world fits, so does some round one, however small the error', () => {
    for (const e of [1, 0.1, 0.01, 0.001]) expect(worldFor(1, 180 + 2 * e)).toBeLessThan(Infinity);
  });
  it('for our universe: more than 1.6 trillion light years around, if it closes on itself', () => {
    expect(leastAround()).toBeGreaterThan(1600);
    expect(leastAround()).toBeLessThan(1700);
  });
});

it('no forecast shown to the lamp comes true, and one that is hidden can', () => {
  for (const f of ['on', 'off'] as const) expect(lamp(f)).not.toBe(f);
  expect(lamp(null)).toBe('on');
});
