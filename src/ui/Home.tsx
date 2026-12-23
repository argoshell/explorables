// The site's home page, with a card for each series and each page that belongs to none; and a home page for each series.

import { useState } from 'react';
import { explorables, pagesOf, routeOf, series, type Explorable, type Series } from '../explorables/catalog';
import { readProgress, type PageProgress } from './progress';
import { Rich } from './Rich';

function PageCard({ e, n, p }: { e: Explorable; n?: number; p?: PageProgress }) {
  const met = Object.values(p?.goals ?? {}).filter(Boolean).length;
  return (
    <a className="xh-card ready" href={`#/${routeOf(e)}`}>
      {n !== undefined && <span className="xh-step">{n}</span>}
      <h2>{e.title}</h2>
      <span className="q"><Rich text={e.subtitle} /></span>
      <span className="meta">
        {e.draft && <span className="xh-badge">Draft</span>}
        {p?.visited && <span className="xh-badge ready">Opened</span>}
        {met > 0 && <span className="muted">{met} {met === 1 ? 'goal' : 'goals'} met</span>}
      </span>
    </a>
  );
}

export function Home() {
  const [progress] = useState(() => readProgress()), single = explorables.filter((e) => !e.series);
  return (
    <div className="xh">
      <div className="xh-hero">
        <h1>Explorable explanations</h1>
        <p>Each page takes one idea and builds it up a step at a time, with figures you change as you read. Pages that belong together are in a series.</p>
      </div>
      <h2 className="xh-section-title">Series</h2>
      <div className="xh-grid">
        {series.map((s) => {
          const pages = pagesOf(s.id), opened = pages.filter((e) => progress[e.id]?.visited).length;
          return (
            <a key={s.id} className="xh-card ready" href={`#/${s.id}`}>
              <h2>{s.title}</h2>
              <span className="q"><Rich text={s.subtitle} /></span>
              <span className="meta">
                {pages.every((e) => e.draft) && <span className="xh-badge">Draft</span>}
                <span className="muted">{pages.length} pages{opened > 0 && `, ${opened} opened`}</span>
              </span>
            </a>
          );
        })}
      </div>
      {single.length > 0 && <>
        <h2 className="xh-section-title">On their own</h2>
        <div className="xh-grid">{single.map((e) => <PageCard key={e.id} e={e} p={progress[e.id]} />)}</div>
      </>}
    </div>
  );
}

export function SeriesHome({ s }: { s: Series }) {
  const [progress] = useState(() => readProgress());
  return (
    <div className="xh">
      <div className="xh-hero">
        <a className="xp-back" href="#/">← All explorables</a>
        <h1>{s.title}</h1>
        {s.intro.map((t) => <p key={t}><Rich text={t} /></p>)}
        {s.voices && <ul className="xh-voices">{s.voices.map((v) => <li key={v.name}><b>{v.name}.</b> {v.says}</li>)}</ul>}
      </div>
      <div className="xh-grid">{pagesOf(s.id).map((e, i) => <PageCard key={e.id} e={e} n={i + 1} p={progress[e.id]} />)}</div>
    </div>
  );
}
