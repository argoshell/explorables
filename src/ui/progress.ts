// Which explorables this browser has opened, and which of their goals it has met. Kept in localStorage only; the home
// page shows it. Nothing is locked by it.

export interface PageProgress { visited: boolean; goals: Record<string, boolean> }
export type Progress = Record<string, PageProgress>;

// Every site under the same github.io address shares one localStorage, so the key names this one
const KEY = 'jasonayoder-explorables-progress';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

/** Storage only where the browser allows it (private modes and sandboxed frames may throw). */
function store(): Store | null {
  try { return typeof localStorage === 'undefined' ? null : localStorage; } catch { return null; }
}

export function readProgress(s: Pick<Storage, 'getItem'> | null = store()): Progress {
  try {
    const p: unknown = JSON.parse(s?.getItem(KEY) ?? '{}');
    if (!p || typeof p !== 'object' || Array.isArray(p)) return {};
    const out: Progress = {};
    for (const [id, v] of Object.entries(p as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const e = v as { visited?: unknown; goals?: unknown };
      const goals: Record<string, boolean> = {};
      if (e.goals && typeof e.goals === 'object') for (const [k, g] of Object.entries(e.goals as Record<string, unknown>)) goals[k] = g === true;
      out[id] = { visited: e.visited === true, goals };
    }
    return out;
  } catch {
    return {};
  }
}

function update(f: (p: Progress) => void, s: Store | null = store()): void {
  if (!s) return;
  const p = readProgress(s);
  f(p);
  try { s.setItem(KEY, JSON.stringify(p)); } catch { /* full or not allowed: progress is a nicety */ }
}

const entry = (p: Progress, id: string) => (p[id] ??= { visited: false, goals: {} });

/** The explorable a hash route shows, e.g. '#/explore/tides' or '#/seas/tides' gives 'tides'. */
export function explorableIdFromHash(hash: string): string | null {
  return /^#\/[a-z0-9-]+\/([a-z0-9-]+)/.exec(hash)?.[1] ?? null;
}

export function markVisited(id: string, s?: Store | null): void {
  update((p) => { entry(p, id).visited = true; }, s);
}

/** Record that a page has a goal (by its text), and whether it has been met; once met it stays met. */
export function recordGoal(id: string, goal: string, done: boolean, s?: Store | null): void {
  update((p) => { const e = entry(p, id); e.goals[goal] = e.goals[goal] === true || done; }, s);
}
