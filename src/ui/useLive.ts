// A model running in (scaled) real time for an explorable's figure. It steps any model given as a function of its
// state, keeps the last `window` time units for traces, spends a limited time per frame, pauses while the figure is
// off screen, and starts paused for readers who prefer reduced motion.

import { useCallback, useEffect, useRef, useState } from 'react';

export interface LiveHistory {
  t: number[];
  /** One series per state variable: x[i][k] is variable i at time t[k]. */
  x: number[][];
}

/** The state after dt more time units. Return a new array; don't change the one passed in. */
export type Step = (x: readonly number[], dt: number, t: number) => number[];

export interface LiveOptions {
  /** Initial state. */
  x0: number[];
  /** Simulated time units per real second. */
  speed?: number;
  /** Integration step. */
  dt?: number;
  /** Time units of history kept for traces. */
  window?: number;
  /** Steps between recorded samples. */
  every?: number;
  /** The figure's container: the simulation pauses while it is off screen. */
  box: React.RefObject<HTMLElement | null>;
}

/** Longest time to spend stepping in one frame: a model too slow for its speed falls behind instead of freezing the page. */
const FRAME_BUDGET_MS = 8;

/** True when the reader asked for reduced motion: live figures then start paused. */
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** True while the element is (at least partly) on screen. */
export function useVisible(ref: React.RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

interface Sim { x: number[]; t: number; n: number; owed: number; hist: LiveHistory }

const start = (x0: number[], t = 0): Sim => ({ x: [...x0], t, n: 0, owed: 0, hist: { t: [t], x: x0.map((v) => [v]) } });

/** Run `step` live. When `step` changes (new parameters) it takes effect at once and the state carries on. */
export function useLive(step: Step, { x0, speed = 1, dt = 0.01, window: win = 20, every = 5, box }: LiveOptions) {
  const visible = useVisible(box);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [, setFrame] = useState(0);
  const redraw = useCallback(() => setFrame((f) => f + 1), []);
  // The running simulation: one mutable object for the figure's lifetime; a frame counter re-renders after each change
  const [sim] = useState(() => start(x0));
  const latest = useRef({ step, x0 });
  useEffect(() => { latest.current = { step, x0 }; });

  const advance = useCallback((T: number, budget = Infinity) => {
    const began = performance.now();
    sim.owed += T;
    while (sim.owed >= dt) {
      sim.x = latest.current.step(sim.x, dt, sim.t);
      sim.n++; sim.t += dt; sim.owed -= dt;
      if (sim.n % every === 0) {
        sim.hist.t.push(sim.t);
        sim.x.forEach((v, i) => sim.hist.x[i].push(v));
      }
      if (performance.now() - began > budget) { sim.owed = 0; break; }
    }
    // Drop samples older than the window, some at a time
    const h = sim.hist;
    let drop = 0;
    while (drop < h.t.length && h.t[drop] < sim.t - win) drop++;
    if (drop > 64) { h.t.splice(0, drop); for (const r of h.x) r.splice(0, drop); }
  }, [sim, dt, every, win]);

  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const real = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      advance(real * speed, FRAME_BUDGET_MS);
      redraw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible, speed, advance, redraw]);

  return {
    playing, setPlaying, visible,
    time: sim.t, hist: sim.hist, window: win,
    /** The current state. */
    x: sim.x,
    /** Put the model in another state (e.g. where the reader clicked). */
    setState: useCallback((x: number[]) => { sim.x = [...x]; redraw(); }, [sim, redraw]),
    /** Forget the drawn history. */
    clearHistory: useCallback(() => { Object.assign(sim, start(sim.x, sim.t)); redraw(); }, [sim, redraw]),
    /** Step forward while paused. */
    step: useCallback((T: number) => { advance(T); redraw(); }, [advance, redraw]),
    /** Back to the initial state at time 0. */
    reset: useCallback(() => { Object.assign(sim, start(latest.current.x0)); redraw(); }, [sim, redraw]),
  };
}

export type Live = ReturnType<typeof useLive>;
