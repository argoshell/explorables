// The example's model: a cup cooling at a rate proportional to how far it is above the room, dT/dt = -k (T - room).
// T in degrees C, time in minutes. No DOM or React here: this also runs in workers and tests.

export const START = 90, HOT = 60, DT = 0.05;

export interface Cup { k: number; room: number }

/** One Euler step. */
export const cool = (T: number, { k, room }: Cup, dt: number) => T - dt * k * (T - room);

/** Minutes until the cup falls from `from` to `to`, from the exact solution T(t) = room + (from - room) e^(-kt). */
export const timeTo = (to: number, { k, room }: Cup, from = START) => Math.log((from - room) / (to - room)) / k;

/** The same time, by stepping the model until it gets there. */
export function simulatedTimeTo(to: number, cup: Cup, dt = DT): number {
  let T = START, n = 0;
  while (T > to) { T = cool(T, cup, dt); n++; }
  return n * dt;
}

/** Simulated minutes above HOT for each cooling rate. */
export const hotTimes = (room: number, ks: number[]) => ks.map((k) => simulatedTimeTo(HOT, { k, room }));
