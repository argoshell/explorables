// What the example page claims.

import { describe, expect, it } from 'vitest';
import { HOT, hotTimes, timeTo } from '../src/explorables/_example/model';

describe('a cooling cup', () => {
  it('takes the same 7 minutes for each halving of its distance from the room', () => {
    const cup = { k: 0.1, room: 20 };
    expect(timeTo(55, cup)).toBeCloseTo(7, 0);
    expect(timeTo(37.5, cup, 55)).toBeCloseTo(timeTo(55, cup), 10);
  });

  it('simulates to the exact time, within two steps', () => {
    const ks = [0.02, 0.1, 0.3];
    hotTimes(20, ks).forEach((t, i) => expect(Math.abs(t - timeTo(HOT, { k: ks[i], room: 20 }))).toBeLessThan(0.1));
  });

  it('starts short of the goal, and the goal can be reached', () => {
    expect(timeTo(HOT, { k: 0.1, room: 20 })).toBeLessThan(10);
    expect(timeTo(HOT, { k: 0.05, room: 20 })).toBeGreaterThan(10);
  });
});
