// What the three-thermometers page claims.

import { describe, expect, it } from 'vitest';
import {
  CHANG, closest, deLuc100, DE_LUC, difference, feels, GLASSES, HAND, LIQUIDS, mixture, OTHER_GAS, reading, readingBetween, SOAKED, strays, THIN_AIR,
  touch, waterDensity,
} from '../src/explorables/three-thermometers/model';

const at = (T: number) => LIQUIDS.map((l) => Math.round(reading(l, T)));
const scan = (from: number, to: number, step = 0.01) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

describe('the thermometers', () => {
  it('read 50, 44 and 26 in the same tub', () => expect(at(50)).toEqual([50, 44, 26]));

  it('all agree in melting ice and in boiling water, and nowhere between', () => {
    expect(at(0)).toEqual([0, 0, 0]);
    expect(at(100)).toEqual([100, 100, 100]);
    for (const T of scan(1, 99, 1)) {
      expect(reading('mercury', T)).toBeGreaterThan(reading('alcohol', T));
      expect(reading('alcohol', T)).toBeGreaterThan(reading('water', T));
    }
  });

  it('come within 1.5 degrees of every number in Chang\'s table', () => {
    for (const row of CHANG) for (const l of LIQUIDS) expect(Math.abs(reading(l, row.mercury) - row[l]), `${l} at ${row.mercury}`).toBeLessThan(1.5);
  });

  it('water: Kell\'s formula gives the published densities', () => {
    // Relative to water at 4 degrees: 10, 20 and 30 degrees (Lange 1967)
    for (const [T, d] of [[10, 0.99973], [20, 0.99823], [30, 0.99568]]) expect(waterDensity(T) / waterDensity(4)).toBeCloseTo(d, 4);
  });

  it('alcohol: the curve is within 2 degrees of one from handbook expansion coefficients', () => {
    const v = (T: number) => (1 + 1.012e-3 * T + 2.2e-6 * T * T) / (1 + 2.7e-5 * T);
    for (const T of scan(0, 100, 5)) expect(Math.abs((100 * (v(T) - v(0))) / (v(100) - v(0)) - reading('alcohol', T))).toBeLessThan(2);
  });

  it('the water thermometer falls at first: lowest near 6, back to 0 near 12, by less than one of its degrees', () => {
    const low = scan(0, 20).reduce((a, b) => (reading('water', b) < reading('water', a) ? b : a));
    expect(low).toBeGreaterThan(5);
    expect(low).toBeLessThan(6.5);
    expect(reading('water', low)).toBeGreaterThan(-1);
    expect(reading('water', low)).toBeLessThan(-0.5);
    expect(reading('water', 11.5)).toBeLessThan(0);
    expect(reading('water', 12.1)).toBeGreaterThan(0);
  });

  it('the best marks for the whole range are at 12 and 84: they halve the worst disagreement, and nothing removes it', () => {
    let best = { lo: 0, hi: 0, by: Infinity };
    for (let lo = 0; lo <= 45; lo++) for (let hi = 55; hi <= 100; hi++) { const by = strays('mercury', lo, hi).anywhere; if (by < best.by) best = { lo, hi, by }; }
    expect([best.lo, best.hi]).toEqual([12, 84]);
    expect(best.by).toBeCloseTo(12.1, 1);
    expect(strays('mercury', 0, 100).anywhere).toBeCloseTo(24, 0);
    expect(strays('mercury', 45, 55).between).toBeLessThan(0.5);
    expect(strays('mercury', 45, 55).anywhere).toBeCloseTo(25.5, 0);
  });

  it('marked in two closer tubs, they agree better between the marks and disagree outside them', () => {
    const worst = (lo: number, hi: number, from: number, to: number) =>
      Math.max(...scan(from, to, 1).map((T) => Math.abs(readingBetween('water', T, lo, hi) - T)));
    expect(worst(40, 60, 40, 60)).toBeLessThan(2);
    expect(worst(0, 100, 0, 100)).toBeGreaterThan(20);
    expect(worst(40, 60, 0, 100)).toBeGreaterThan(20);
    for (const l of LIQUIDS) { expect(readingBetween(l, 40, 40, 60)).toBeCloseTo(40, 9); expect(readingBetween(l, 60, 40, 60)).toBeCloseTo(60, 9); }
  });
});

describe('hands', () => {
  it('disagree about every mixture between theirs, and agree outside: the goal can be met', () => {
    for (const b of [4, 5, 6]) expect([feels(SOAKED.left, b), feels(SOAKED.right, b)]).toEqual(['warm', 'cold']);
    for (const b of [8, 9, 10]) expect([feels(SOAKED.left, b), feels(SOAKED.right, b)]).toEqual(['warm', 'warm']);
    for (const b of [0, 1, 2]) expect([feels(SOAKED.left, b), feels(SOAKED.right, b)]).toEqual(['cold', 'cold']);
  });
});

describe('mixtures', () => {
  it('equal parts make 50 if every degree takes the same heat, and mercury comes closest', () => {
    expect(mixture(0)).toBe(50);
    expect(mixture(1e-6)).toBeCloseTo(50, 4);
    expect(closest(0).name).toBe('mercury');
    expect(deLuc100(DE_LUC[0].reads80)).toBeCloseTo(48.3, 1);
  });
  it('conserve heat', () => {
    for (const m of [-0.5, -0.2, 0.3]) { const T = mixture(m); expect(T + (m * T * T) / 200).toBeCloseTo((100 + 50 * m) / 2, 9); }
  });
  it('another assumption makes alcohol the true thermometer: the goal can be met', () => {
    expect(closest(-0.5).name).toBe('alcohol');
    expect(mixture(-0.5)).toBeCloseTo(41.9, 1);
    expect(closest(-0.6).name).toBe('alcohol');
  });
});

describe('Regnault', () => {
  const at350 = GLASSES.filter((g) => g.points.some(([a]) => a === 350)).map((g) => g.points.find(([a]) => a === 350)![1]);
  it('mercury in two glasses differs by 6.5 degrees at 350; air at two densities by less than 0.3 throughout', () => {
    expect(Math.max(...at350) - Math.min(...at350)).toBeCloseTo(6.5, 9);
    for (const [, d] of difference(THIN_AIR)) expect(Math.abs(d)).toBeLessThan(0.3);
  });
  it('another gas falls away from air, by almost 3 degrees at 320', () => {
    const d = difference(OTHER_GAS);
    expect(d[d.length - 1][1]).toBeCloseTo(-2.95, 9);
  });
});

describe('metal and wood', () => {
  it('in a room at 20, metal brings the skin to about 22 and wood only to about 29', () => {
    expect(Math.round(touch('metal', 20))).toBe(22);
    expect(Math.round(touch('wood', 20))).toBe(29);
  });
  it('feel the same only when the room is as warm as the hand; in a hotter one, metal feels hotter', () => {
    expect(touch('metal', HAND)).toBeCloseTo(touch('wood', HAND), 9);
    expect(touch('metal', 43)).toBeGreaterThan(touch('wood', 43) + 4);
  });
});
