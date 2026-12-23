// What the page about matter claims.

import { describe, expect, it } from 'vitest';
import { BINS, clearness, D, END, histogram, intensity, land, MEASURED, MEASURED_SD, path, QUANTUM, score, starts, wave, type Plan } from '../src/explorables/before-you-look/model';

describe('two paths', () => {
  it('the bands are full with no path known, half gone at 93%, and gone at 100%', () => {
    expect(clearness(0.5)).toBe(1);
    expect(clearness(0.93)).toBeGreaterThan(0.5);
    expect(clearness(0.94)).toBeLessThan(0.5);
    expect(clearness(1)).toBe(0);
  });
  it('a thousand electrons show bands: dark places get far fewer than bright ones', () => {
    const count = (clear: number) => {
      const pts = land(1000, clear, 6, 1), near = (c: number) => pts.filter(([x]) => Math.abs(Math.abs(x) - c) < 0.025).length;
      return near(Math.PI / 30) / near((2 * Math.PI) / 30);
    };
    expect(count(1)).toBeLessThan(0.25);
    expect(count(0)).toBeGreaterThan(0.7);
  });
  it('the electrons land with the stated chances', () => {
    const n = 60000, h = histogram(land(n, 1, 6, 2)), want = Array.from({ length: BINS }, (_, i) => intensity(-1 + ((i + 0.5) * 2) / BINS, 1, 6)), sum = want.reduce((a, b) => a + b);
    want.forEach((w, i) => expect(Math.abs(h[i] / n - w / sum)).toBeLessThan(0.004));
  });
});

describe('Bohm\'s paths', () => {
  it('the velocity is the slope of the phase, and the density keeps its total', () => {
    const total = (t: number) => { let s = 0; for (let x = -60; x < 60; x += 0.02) s += wave(x, t).density; return s * 0.02; };
    expect(total(END) / total(0)).toBeCloseTo(1, 3);
    // Continuity: d(density)/dt + d(density v)/dx = 0
    for (const x of [1.3, 4, 7.7]) {
      const e = 1e-4, f = (y: number) => { const w = wave(y, 3); return w.density * w.v; };
      expect((wave(x, 3 + e).density - wave(x, 3 - e).density) / (2 * e) + (f(x + e) - f(x - e)) / (2 * e)).toBeCloseTo(0, 5);
    }
  });
  it('the paths never cross the middle, and end in the bands with the same chances as the wave', () => {
    const from = starts(60), ends = from.map((x) => path(x).at(-1)![0]);
    from.forEach((x, i) => expect(Math.sign(ends[i])).toBe(Math.sign(x)));
    let all = 0; const cuts = [0, 2, 4, 6, 9]; const mass = cuts.map(() => 0);
    for (let x = 0; x < 40; x += 0.01) { const d = wave(x, END).density; all += d; cuts.forEach((c, i) => { if (x < c) mass[i] += d; }); }
    const right = ends.filter((x) => x > 0);
    cuts.forEach((c, i) => expect(Math.abs(right.filter((x) => x < c).length / right.length - mass[i] / all)).toBeLessThan(0.04));
    expect(D).toBe(5);
  });
});

describe('the game', () => {
  const plans = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((b) => ((i >> b) & 1) === 1) as Plan);
  it('no plan wins more than three questions in four, and some win three', () => { expect(Math.max(...plans.map(score))).toBe(0.75); });
  it('nature does better than any plan, within what quantum mechanics allows', () => {
    expect(QUANTUM).toBeCloseTo(0.854, 3);
    expect(MEASURED - 2 * MEASURED_SD).toBeGreaterThan(0.75);
    expect(Math.abs(QUANTUM - MEASURED)).toBeLessThan(2.2 * MEASURED_SD);
  });
});
