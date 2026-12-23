// What the page about the Earth claims.

import { describe, expect, it } from 'vitest';
import { bareTemp, DIM, GROWTH, MOST, sea, seas, sweep, YEARS, type Rule } from '../src/explorables/one-number/model';

const amount = (take: number, swing = 100): Rule => ({ kind: 'amount', take, swing, over: 0 });
const share = (take: number, over = 0): Rule => ({ kind: 'share', take, swing: 100, over });

describe('the sea', () => {
  it('replaces the most when half full: 7.5', () => {
    let top = 0, at = 0; for (let x = 0; x <= 100; x++) { const g = GROWTH * x * (1 - x / 100); if (g > top) { top = g; at = x; } }
    expect(at).toBe(50); expect(top).toBeCloseTo(MOST, 9); expect(MOST).toBeCloseTo(7.5, 9);
  });
  it('with every year the same, 7.5 can be taken for 100 years and 8 can\'t', () => { expect(sea(amount(7.5, 0), 1).fish[YEARS]).toBeGreaterThan(50); expect(seas(amount(8, 0)).empty).toBe(20); });
  it('with good and bad years, 7.5 empties ten seas of twenty, and 6 is the largest safe catch', () => {
    expect(seas(amount(7.5)).empty).toBe(10);
    for (const t of [3, 3.5, 4, 4.5, 5, 5.5, 6]) expect(seas(amount(t)).empty).toBe(0);
    for (const t of [6.5, 7, 8, 9]) expect(seas(amount(t)).empty).toBeGreaterThan(0);
  });
  it('taking a share catches more than the safe amount and loses no sea', () => { const s = seas(share(15)); expect(s.empty).toBe(0); expect(s.yearly).toBeGreaterThan(7); });
  it('until the count is wrong: twice too many at 15% empties seas', () => { expect(seas(share(15, 100)).empty).toBeGreaterThan(5); });
  it('a smaller share forgives a count that is too high by half', () => { const s = seas(share(10, 50)); expect(s.empty).toBe(0); expect(s.yearly).toBeGreaterThan(7); });
  it('no fish are made from nothing, and the same seed gives the same sea', () => { const s = sea(amount(9), 3); expect(Math.min(...s.fish)).toBeGreaterThanOrEqual(0); expect(sea(amount(9), 3)).toEqual(s); });
});

describe('the planet of daisies', () => {
  const all = sweep(), at = (sun: number) => all[sun - DIM];
  it('a sun a third brighter warms a bare planet by about 20 degrees and cools this one a little', () => {
    const bare = bareTemp(127) - bareTemp(95), live = at(127).temp - at(95).temp;
    expect(bare).toBeGreaterThan(18); expect(bare).toBeLessThan(25); expect(live).toBeLessThan(0); expect(live).toBeGreaterThan(-6);
  });
  it('stays between 19 and 31 degrees from 71% to 154%', () => { for (let s = 71; s <= 154; s++) { expect(at(s).temp).toBeGreaterThan(19); expect(at(s).temp).toBeLessThan(31); } });
  it('then one percent more makes it 30 degrees hotter', () => { expect(at(155).temp - at(154).temp).toBeGreaterThan(29); expect(at(155).white).toBeLessThan(0.05); });
  it('if the sun dims again, the daisies come back only at a dimmer sun than the one that killed them', () => { const back = sweep(true); expect(back[150 - DIM].white).toBeLessThan(0.05); expect(at(150).white).toBeGreaterThan(0.6); expect(back[110 - DIM].white).toBeGreaterThan(0.4); });
  it('goes from mostly black to mostly white', () => { expect(at(75).black).toBeGreaterThan(at(75).white); expect(at(130).white).toBeGreaterThan(at(130).black); });
});
