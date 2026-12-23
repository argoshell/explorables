// What the page about the mind claims.

import { describe, expect, it } from 'vitest';
import { bell, caught, EXPECT, EXPECT_SD, flight, HAND_SPEED, image, lands, looks, looksSd, miss, PITCHES, play, rate, STEP, TRUE, type Hit } from '../src/explorables/catch-a-ball/model';

const hit = (h: Partial<Hit> = {}): Hit => ({ out: 12, up: 20, start: 38, wind: 0, hidden: 99, ...h });

describe('seeing as a guess', () => {
  it('is the best mix of what is expected and what the eyes say', () => {
    for (const eyes of [2, 8, 30]) {
      let top = 0, best = 0, s = 0, m = 0;
      for (let x = -200; x < 300; x += 0.01) { const p = bell(x, TRUE, eyes) * bell(x, EXPECT, EXPECT_SD); if (p > top) { top = p; best = x; } s += p; m += p * x * x; }
      expect(looks(eyes)).toBeCloseTo(best, 1);
      expect(looksSd(eyes) ** 2).toBeCloseTo(m / s - looks(eyes) ** 2, 1);
    }
  });
  it('trusts clear eyes, and expectation in fog', () => { expect(looks(1)).toBeLessThan(21); expect(looks(30)).toBeGreaterThan(37); expect(looks(EXPECT_SD)).toBeCloseTo(30, 9); });
});

describe('catching', () => {
  it('a ball that seems to rise steadily is one you will catch: watching alone gets there', () => {
    for (const up of [15, 20, 25]) for (const off of [-12, -5, 5, 12]) { const h = hit({ up, start: lands(hit({ up })) + off }); expect(caught(h, 'watches')).toBe(true); }
  });
  it('for a fielder already in the right place, the image rises steadily; too near and it speeds up, too far and it slows down', () => {
    const bend = (off: number) => { const h = hit({ start: lands(hit()) + off }); return image(h, 2, h.start) / 2 - rate(h); };
    expect(Math.abs(bend(0))).toBeLessThan(0.002);
    expect(bend(-8)).toBeGreaterThan(0.02);
    expect(bend(8)).toBeLessThan(-0.02);
  });
  it('watching never aims at the landing place: in a wind it still arrives, and the one who worked it out does not', () => {
    for (const wind of [-4, -3, -2, -1, 1, 2]) { expect(caught(hit({ wind }), 'watches')).toBe(true); expect(caught(hit({ wind }), 'works it out')).toBe(false); }
  });
  it('with the ball out of sight, the watcher still catches in still air, and misses in a wind', () => {
    expect(caught(hit({ hidden: 1.5 }), 'watches')).toBe(true);
    expect(caught(hit({ hidden: 1.5, wind: 3 }), 'watches')).toBe(false);
  });
  it('but a strong wind behind the ball outruns the watcher', () => { expect(caught(hit({ wind: 4 }), 'watches')).toBe(false); });
  it('in still air, whatever working it out catches, watching catches too', () => {
    for (let out = 5; out <= 18; out++) for (let up = 12; up <= 26; up += 2) for (let start = 20; start <= 80; start += 5) for (const hidden of [0.5, 1, 6]) {
      const h = hit({ out, up, start, hidden }); if (caught(h, 'works it out')) expect(caught(h, 'watches')).toBe(true);
    }
  });
  it('no one catches a ball too far away', () => { expect(Math.abs(miss(hit({ start: 100 }), 'watches'))).toBeGreaterThan(5); });
  it('every ball for the reader can be reached at the reader\'s speed, and not by standing still', () => {
    for (const h of PITCHES) { const d = Math.abs(lands(h) - h.start); expect(d / flight(h)).toBeLessThan(HAND_SPEED * 0.75); expect(d).toBeGreaterThan(5); }
  });
  it('the steps add up to the flight', () => { const h = hit(); expect((play(h, 'watches').length - 1) * STEP).toBeCloseTo(flight(h), 1); });
});
