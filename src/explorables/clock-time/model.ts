// Special relativity for two flashes and for two twins, the 1971 clock flights, and a film of balls that can run either way.
// Distances in light years, times in years, speeds as a fraction of the speed of light.

import { Rng } from '../../sim/rng';
import { parseHash } from '../../ui/urlState';

export const PAGE = 'blind-spot/clock-time';

export const gamma = (v: number) => 1 / Math.sqrt(1 - v * v);

/** When something happens for a traveler at speed v, if it happens at place x and time t at home. */
export const timeFor = (v: number, x: number, t: number) => gamma(v) * (t - v * x);

/** The two flashes: both at time 0 at home, this far to the left and right. */
export const FLASH = 5;

/** Years that pass for a traveler who is away for `home` years at speed v. */
export const travelYears = (home: number, v: number) => home * Math.sqrt(1 - v * v);
export const TRIP = 20;

/** Hafele and Keating (1972): nanoseconds gained by clocks flown around the world, with standard deviations. */
export const FLIGHTS = [
  { way: 'eastward', predicted: -40, predictedSd: 23, measured: -59, measuredSd: 10 },
  { way: 'westward', predicted: 275, predictedSd: 21, measured: 273, measuredSd: 7 },
];

/** "Ode to Joy", as MIDI note numbers. */
export const TUNE = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 64, 62, 62];
export const hertz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

// ---- what a clock gives you to read

/** How much each clock changes in an hour, and what it is that changes. The candle and the water are ordinary-sized ones of ours; a dial's shadow turns 15 degrees an hour, an hour hand 30. */
export const CLOCKS = {
  candle: { short: 'Candle', name: 'a candle', perHour: 2, unit: 'centimeters', of: 'of candle' },
  water: { short: 'Water', name: 'water dripping into a glass', perHour: 3, unit: 'centimeters', of: 'of water' },
  sundial: { short: 'Sundial', name: 'a sundial', perHour: 15, unit: 'degrees', of: 'of shadow' },
  clock: { short: 'Clock', name: 'a clock with hands', perHour: 30, unit: 'degrees', of: 'of hour hand' },
};
export type ClockId = keyof typeof CLOCKS;

/** The lamp is on for this many hours, shown in this many seconds. */
export const LAMP = 2;
export const LAMP_SHOWN = 6;

/** What the clock reads when the lamp goes out, in a world where everything runs `speed` times as fast. */
export const reads = (id: ClockId, speed: number) => CLOCKS[id].perHour * speed * (LAMP / speed);

// ---- the film

export interface Ball { x: number; y: number; vx: number; vy: number }
export const FILM = 7;

/** n balls in the left half of a box one unit wide and 0.5 high. They pass through each other and bounce off the walls. */
export function balls(n: number, seed: number): Ball[] {
  const rng = new Rng(seed);
  return Array.from({ length: n }, () => {
    const angle = rng.uniform(0, 2 * Math.PI), speed = rng.uniform(0.12, 0.3);
    return { x: rng.uniform(0.02, 0.48), y: rng.uniform(0.02, 0.48), vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  });
}
const fold = (v: number, size: number) => { const m = ((v % (2 * size)) + 2 * size) % (2 * size); return m > size ? 2 * size - m : m; };
export const place = (b: Ball, t: number): [number, number] => [fold(b.x + b.vx * t, 1), fold(b.y + b.vy * t, 0.5)];
export const shareLeft = (bs: Ball[], t: number) => bs.filter((b) => place(b, t)[0] < 0.5).length / bs.length;

// ---- the trip planner's settings in a link

export interface Trip { home: number; v: number; age: number }
export function sharedTrip(): Trip | null {
  const s = parseHash().state as Partial<Trip> | null;
  if (!s || typeof s !== 'object') return null;
  const ok = (k: keyof Trip, lo: number, hi: number) => typeof s[k] === 'number' && s[k] >= lo && s[k] <= hi;
  return ok('home', 1, 60) && ok('v', 0, 0.999) && ok('age', 0, 60) ? { home: s.home!, v: s.v!, age: s.age! } : null;
}
