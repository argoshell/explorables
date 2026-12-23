// What the page about consciousness claims.

import { describe, expect, it } from 'vitest';
import { BEN, caught, COLORS, lighter, lightness, N, nearer, PAIRS, SAME, says, sees, type Swap } from '../src/explorables/your-red/model';

const swaps: Swap[] = [false, true].flatMap((mirror) => Array.from({ length: N }, (_, turn) => ({ turn, mirror })));

describe('swapped colors', () => {
  it('Ben sees the opposite of everything, and never misnames anything', () => {
    COLORS.forEach((c, i) => { expect(sees(BEN, i)).toBe((i + 6) % 12); expect(says(BEN, i)).toBe(c); });
  });
  it('nobody on this ring, however swapped, gives a different name or a different likeness', () => {
    for (const s of swaps) for (let a = 0; a < N; a++) {
      expect(says(s, a)).toBe(COLORS[a]);
      for (let b = 0; b < N; b++) for (let c = 0; c < N; c++) expect(nearer(s, a, b, c)).toBe(nearer(SAME, a, b, c));
    }
  });
  it('the lightness matches the standard for screens: yellow 97, red 53, blue 32', () => {
    expect(lightness(2)).toBeCloseTo(97.1, 0); expect(lightness(0)).toBeCloseTo(53.2, 0); expect(lightness(8)).toBeCloseTo(32.3, 0);
  });
  it('asking which is lighter tells Ann and Ben apart', () => { expect(lighter(SAME, 2, 8)).toBe('yellow'); expect(lighter(BEN, 2, 8)).toBe('blue'); });
  it('every swap is caught by some pair, and the hardest is a mirrored one, caught by 8 of 66', () => {
    const real = swaps.filter((s) => COLORS.some((_, i) => sees(s, i) !== i)), least = Math.min(...real.map((s) => caught(s).length));
    expect(PAIRS).toBe(66); expect(real).toHaveLength(23); expect(least).toBe(8);
    const best = real.filter((s) => caught(s).length === 8);
    expect(best).toEqual([{ turn: 8, mirror: true }]);
  });
});
