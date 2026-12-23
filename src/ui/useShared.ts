// A sandbox's settings, kept in the page's address so that a link brings them back.

import { useEffect, useRef, useState } from 'react';
import { parseHash, writeHash } from './urlState';

export type Range = [start: number, min: number, max: number];

/** The numbers in the page's address, if they are all there and in range. */
export function sharedNumbers<K extends string>(ranges: Record<K, Range>): Record<K, number> | null {
  const s = parseHash().state as Record<string, unknown> | null;
  if (!s || typeof s !== 'object') return null;
  const keys = Object.keys(ranges) as K[];
  if (!keys.every((k) => typeof s[k] === 'number' && s[k] >= ranges[k][1] && s[k] <= ranges[k][2])) return null;
  return Object.fromEntries(keys.map((k) => [k, s[k]])) as Record<K, number>;
}

/** Settings and a setter for each. The address changes only once the reader has changed something. */
export function useShared<K extends string>(page: string, ranges: Record<K, Range>): [Record<K, number>, (k: K) => (n: number) => void] {
  const [state, setState] = useState(() => sharedNumbers(ranges) ?? (Object.fromEntries((Object.keys(ranges) as K[]).map((k) => [k, ranges[k][0]])) as Record<K, number>));
  const touched = useRef(false);
  useEffect(() => (touched.current ? writeHash(page, state) : undefined), [page, state]);
  return [state, (k) => (n) => { touched.current = true; setState((s) => ({ ...s, [k]: n })); }];
}

/** Opens a shared link at the sandbox. */
export function useOpenAt<K extends string>(id: string, ranges: Record<K, Range>) {
  useEffect(() => { if (sharedNumbers(ranges)) document.getElementById(id)?.scrollIntoView({ block: 'start' }); }, [id, ranges]);
}
