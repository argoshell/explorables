// Named jobs that run in a background worker (src/workers/analysis.worker.ts, through useJob) so slow computations
// never freeze the page. Every job takes and returns structured-cloneable data. Name them '<explorable id>.<job>'.

import { hotTimes } from './explorables/_example/model';

export const jobs = {
  'example.hotTimes': (a: { room: number; ks: number[] }) => hotTimes(a.room, a.ks),
};

export type JobName = keyof typeof jobs;
export type JobArgs<K extends JobName> = Parameters<(typeof jobs)[K]>[0];
/** Large data a job reads besides its arguments (sent to the worker only when it changes). */
export type JobContext<K extends JobName> = Parameters<(typeof jobs)[K]> extends [unknown, infer C] ? C : undefined;
export type JobResult<K extends JobName> = Awaited<ReturnType<(typeof jobs)[K]>>;
