// What the clock-time page claims.

import { describe, expect, it } from 'vitest';
import { balls, CLOCKS, type ClockId, FILM, FLASH, FLIGHTS, gamma, hertz, LAMP, place, reads, shareLeft, timeFor, travelYears, TRIP } from '../src/explorables/clock-time/model';

describe('relativity', () => {
  it('two flashes at once at home come in either order for travelers, and the flash ahead comes first', () => {
    expect(timeFor(0, FLASH, 0)).toBe(timeFor(0, -FLASH, 0));
    expect(timeFor(0.5, FLASH, 0)).toBeLessThan(timeFor(0.5, -FLASH, 0));
    expect(timeFor(-0.5, FLASH, 0)).toBeGreaterThan(timeFor(-0.5, -FLASH, 0));
  });
  it('but nobody sees an effect before its cause', () => {
    // A signal at or below the speed of light, from (0, 0) to (x, t) with |x| <= t
    for (let v = -0.99; v <= 0.99; v += 0.09) for (const x of [-1, -0.5, 0, 0.5, 1]) expect(timeFor(v, x, 1)).toBeGreaterThan(0);
  });
  it('the traveler\'s years are the sum of the two legs, worked out in the traveler\'s own frames', () => {
    const v = 0.8, half = TRIP / 2;
    expect(2 * timeFor(v, v * half, half)).toBeCloseTo(travelYears(TRIP, v), 10);
    expect(travelYears(TRIP, v)).toBeCloseTo(TRIP / gamma(v), 12);
    expect(travelYears(20, 0.8)).toBeCloseTo(12, 10);
  });
  it('the goal can be met: at 0.87 of light speed the traveler ages half as much', () => {
    expect(travelYears(TRIP, 0.5)).toBeGreaterThan(TRIP / 2);
    expect(travelYears(TRIP, 0.87)).toBeLessThan(TRIP / 2);
  });
  it('the flown clocks agree with the prediction within the errors, and disagree with "no difference"', () => {
    for (const f of FLIGHTS) {
      expect(Math.abs(f.measured - f.predicted)).toBeLessThan(Math.hypot(f.predictedSd, f.measuredSd));
      expect(Math.abs(f.measured)).toBeGreaterThan(5 * f.measuredSd);
    }
  });
});

describe('reading a clock', () => {
  const ids = Object.keys(CLOCKS) as ClockId[];
  it('no clock can tell how fast the whole world is running', () => {
    for (const id of ids) for (const speed of [0.5, 1, 1.5, 2, 3, 4]) expect(reads(id, speed)).toBeCloseTo(reads(id, 1), 9);
  });
  it('two hours are two centimeters an hour of candle, and turn a dial as the sun and an hour hand do', () => {
    expect(reads('candle', 1)).toBe(4);
    expect(reads('sundial', 1)).toBeCloseTo((360 / 24) * LAMP, 9);
    expect(reads('clock', 1)).toBeCloseTo((360 / 12) * LAMP, 9);
  });
});

describe('the film', () => {
  it('forty balls start on the left and spread, so the direction shows', () => {
    for (let s = 1; s <= 30; s++) {
      expect(shareLeft(balls(40, s), 0)).toBe(1);
      expect(shareLeft(balls(40, s), FILM)).toBeLessThan(0.8);
    }
  });
  it('one ball gives nothing away: it often ends on the left too', () => {
    const ends = Array.from({ length: 200 }, (_, s) => shareLeft(balls(1, s + 1), FILM));
    const left = ends.reduce((a, b) => a + b) / ends.length;
    expect(left).toBeGreaterThan(0.3);
    expect(left).toBeLessThan(0.7);
  });
  it('the film run backwards obeys the same law: reverse every ball at the end and they all go home', () => {
    for (const b of balls(40, 3)) {
      const [x, y] = place(b, FILM), [x2, y2] = place(b, FILM - 0.001);
      const back = { x, y, vx: (x2 - x) / 0.001, vy: (y2 - y) / 0.001 };
      const [hx, hy] = place(back, FILM);
      expect(hx).toBeCloseTo(b.x, 4);
      expect(hy).toBeCloseTo(b.y, 4);
    }
  });
});

it('the tune is in tune', () => { expect(hertz(69)).toBe(440); expect(hertz(60)).toBeCloseTo(261.63, 2); });
