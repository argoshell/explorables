// The home page: a card for each explorable, in the catalog's order.

import { useState } from 'react';
import { explorables } from '../explorables/catalog';
import { readProgress } from './progress';
import { Rich } from './Rich';

export function Home() {
  const [progress] = useState(() => readProgress());
  return (
    <div className="xh">
      <div className="xh-hero">
        <h1>Explorable explanations</h1>
        <p>Each page takes one idea and builds it up a step at a time, with figures you change as you read. They stand alone: start anywhere.</p>
      </div>
      {explorables.length === 0 && <p className="muted" style={{ marginTop: 30 }}>The first one is on its way.</p>}
      <div className="xh-grid">
        {explorables.map((e) => {
          const p = progress[e.id], met = Object.values(p?.goals ?? {}).filter(Boolean).length;
          return (
            <a key={e.id} className="xh-card ready" href={`#/explore/${e.id}`}>
              <h2>{e.title}</h2>
              <span className="q"><Rich text={e.subtitle} /></span>
              <span className="meta">
                {e.draft && <span className="xh-badge">Draft</span>}
                {p?.visited && <span className="xh-badge ready">Opened</span>}
                {met > 0 && <span className="muted">{met} {met === 1 ? 'goal' : 'goals'} met</span>}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
