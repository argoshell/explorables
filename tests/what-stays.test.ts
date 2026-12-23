// What the page about life claims.

import { describe, expect, it } from 'vitest';
import { alive, dish, mark, N, run, settled, spots, stir, TESTS, THINGS, total, wipe } from '../src/explorables/what-stays/model';

describe('a spot in the dish', () => {
  it('left alone, it stays one spot of the same size', () => {
    const d = settled(), size = total(d.v);
    run(d, 2500);
    expect(spots(d)).toBe(1);
    expect(Math.abs(total(d.v) / size - 1)).toBeLessThan(0.02);
  });
  it('cut in half, it grows whole again, then becomes two, then four', () => {
    const d = settled(), size = total(d.v);
    wipe(d, N / 2 - 6, N / 2, 6.5);
    expect(total(d.v) / size).toBeGreaterThan(0.3);
    expect(total(d.v) / size).toBeLessThan(0.65);
    run(d, 250); expect(spots(d)).toBe(1); expect(total(d.v)).toBeGreaterThan(size);
    run(d, 700); expect(spots(d)).toBeGreaterThanOrEqual(2);
    run(d, 1300); expect(spots(d)).toBeGreaterThanOrEqual(4);
  });
  it('soon has almost none of its first matter, at the same size', () => {
    const d = settled(), size = total(d.v);
    mark(d); run(d, 50);
    expect(total(d.marked) / size).toBeLessThan(0.01);
    expect(Math.abs(total(d.v) / size - 1)).toBeLessThan(0.03);
  });
  it('the stored spot is the one that grows from a drop', () => {
    const a = run(dish(), 3000), b = run(settled(), 1500);
    expect(Math.abs(total(a.v) - total(b.v)) / total(a.v)).toBeLessThan(0.01);
  });
  it('without food it is gone', () => { expect(total(run(settled(), 400, 0).v)).toBeLessThan(0.01); });
  it('stirring keeps every amount, and no spot comes back', () => {
    const d = settled([[22, 26], [68, 20], [46, 60]]), before = [total(d.u), total(d.v)];
    stir(d);
    expect(total(d.u)).toBeCloseTo(before[0], 1); expect(total(d.v)).toBeCloseTo(before[1], 1);
    run(d, 1500); expect(total(d.v)).toBeLessThan(1e-3);
  });
});

it('some list lets in the mule and not the flame, but none tells the seed from the virus', () => {
  const lists = Array.from({ length: 31 }, (_, i) => TESTS.map((_, b) => (((i + 1) >> b) & 1) === 1));
  const who = (l: boolean[]) => THINGS.filter((t) => alive(t.has, l)).map((t) => t.name);
  expect(lists.some((l) => who(l).includes('a mule') && !who(l).includes('a flame'))).toBe(true);
  for (const l of lists) expect(who(l).includes('a virus')).toBe(who(l).includes('a seed, dry for years'));
});
