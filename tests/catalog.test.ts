// Every explorable in the catalog loads, cites its sources, and keeps to the writing rules a program can check.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { explorables, movedHash, pagesOf, routeOf, series } from '../src/explorables/catalog';

const ROOT = 'src/explorables';
const folder = (id: string) => join(ROOT, id === 'example' ? '_example' : id);
const sources = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? sources(join(dir, d.name)) : /\.tsx?$/.test(d.name) ? [join(dir, d.name)] : []);

describe('catalog', () => {
  it('has unique ids, and an entry for every folder', () => {
    const ids = explorables.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    const folders = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => join(ROOT, d.name));
    expect(folders.sort()).toEqual(ids.map(folder).sort());
  });
  it('puts every page of a series in one that exists, under its address', () => {
    for (const e of explorables) if (e.series) expect(series.map((s) => s.id)).toContain(e.series);
    for (const s of series) { expect(s.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/); expect(s.id).not.toBe('explore'); expect(pagesOf(s.id).length).toBeGreaterThan(1); }
    expect(pagesOf('blind-spot')).toHaveLength(9);
  });
  it('sends the first addresses of the series on to the new ones, settings and all', () => {
    expect(movedHash('#/explore/your-red')).toBe('#/blind-spot/your-red');
    expect(movedHash('#/explore/your-red?s=eyJ0-_x')).toBe('#/blind-spot/your-red?s=eyJ0-_x');
    for (const h of ['#/', '#/blind-spot', '#/blind-spot/your-red', '#/explore/nothing', '']) expect(movedHash(h)).toBeNull();
  });
});

describe.each(explorables)('$id', (e) => {
  const files = existsSync(folder(e.id)) ? sources(folder(e.id)) : [];
  const text = files.map((f) => readFileSync(f, 'utf8')).join('\n');

  it('has a usable address, title and page', async () => {
    expect(e.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(e.title && e.subtitle).toBeTruthy();
    expect(typeof await e.load()).toBe('function');
    expect(text).toContain(`<Article id="${e.id}"`);
    // The address it writes its settings to, if it has any, is its own
    const own = /PAGE = '([^']+)'/.exec(text);
    if (own) expect(own[1]).toBe(routeOf(e));
    // Every page of the Blind Spot series ends with the same three voices
    if (e.series === 'blind-spot') expect(text.match(/<BlindSpotQuestion /g)).toHaveLength(1);
    // Links to other pages go to where they are now
    for (const [, to] of text.matchAll(/href="#\/([^"?]+)/g)) expect(explorables.map(routeOf)).toContain(to);
  });

  it('lists its sources', () => {
    expect(text).toMatch(/<Sources works=/);
  });

  it('never names a figure or panel by its position (they stack on phones)', () => {
    const position = /\b(?:left|right|top|bottom|upper|lower)(?:-hand)? (?:panel|figure|plot|graph|chart)s?\b|\b(?:panel|figure|plot|graph|chart)s? (?:(?:on|to|at) the (?:left|right|top|bottom)|above|below)\b/i;
    expect(position.exec(text)?.[0]).toBeUndefined();
  });

  it('never uses Math.random', () => {
    expect(text).not.toContain('Math.random');
  });
});
