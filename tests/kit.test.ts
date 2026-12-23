// The shared kit: the random numbers, the background jobs and the reader's progress.

import { describe, expect, it } from 'vitest';
import { jobs, type JobName } from '../src/jobs';
import { Rng } from '../src/sim/rng';
import { explorableIdFromHash, markVisited, readProgress, recordGoal } from '../src/ui/progress';

describe('Rng', () => {
  it('repeats from its seed, differs between seeds, and continues from a snapshot', () => {
    const take = (r: Rng) => Array.from({ length: 5 }, () => r.next());
    expect(take(new Rng(7))).toEqual(take(new Rng(7)));
    expect(take(new Rng(7))).not.toEqual(take(new Rng(8)));
    const r = new Rng(3);
    take(r);
    const saved = r.snapshot();
    expect(take(Rng.from(saved))).toEqual(take(r));
  });

  it('is uniform, and its integers cover both ends', () => {
    const r = new Rng(1), n = 100000, bins = new Array<number>(10).fill(0), ints = new Set<number>();
    for (let k = 0; k < n; k++) { bins[Math.floor(r.next() * 10)]++; ints.add(r.int(-1, 2)); }
    for (const b of bins) expect(Math.abs(b / n - 0.1)).toBeLessThan(0.006);
    expect([...ints].sort((a, b) => a - b)).toEqual([-1, 0, 1, 2]);
  });
});

// One small case per job: add one here with each new job
const cases: Record<JobName, unknown> = {
  'example.hotTimes': { room: 20, ks: [0.05, 0.1] },
};

describe('background jobs', () => {
  it.each(Object.entries(cases))('%s returns data a worker can post back', async (name, args) => {
    const result = await (jobs[name as JobName] as (a: unknown) => unknown)(structuredClone(args));
    expect(structuredClone(result)).toEqual(result);
  });

  it('each have a case here', () => {
    expect(Object.keys(cases).sort()).toEqual(Object.keys(jobs).sort());
  });
});

describe('progress', () => {
  it('remembers visits and goals, keeps a goal met, and survives broken storage', () => {
    const data = new Map<string, string>();
    const s = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => { data.set(k, v); } };
    markVisited('tides', s);
    recordGoal('tides', 'g', true, s);
    recordGoal('tides', 'g', false, s);
    expect(readProgress(s)).toEqual({ tides: { visited: true, goals: { g: true } } });
    expect(readProgress({ getItem: () => 'not json' })).toEqual({});
    expect(readProgress(null)).toEqual({});
  });

  it('knows the page from the address', () => {
    expect(explorableIdFromHash('#/explore/tides?s=abc')).toBe('tides');
    expect(explorableIdFromHash('#/blind-spot/your-red')).toBe('your-red');
    expect(explorableIdFromHash('#/blind-spot')).toBeNull();
    expect(explorableIdFromHash('#/')).toBeNull();
  });
});
