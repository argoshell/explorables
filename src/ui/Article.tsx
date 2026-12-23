// Layout of an explorable explanation: a readable prose column with figures, and a contents rail
// that shows where the reader is.

import { useEffect, useState, type ReactNode } from 'react';
import { explorableById, pagesOf, routeOf, seriesById } from '../explorables/catalog';
import { markVisited } from './progress';
import { Rich } from './Rich';
import { reducedMotion } from './useLive';

export interface SectionInfo { id: string; title: string }

/** An explorable's page: its title, subtitle and source come from the catalog. Define `sections` outside the component. */
export function Article({ id, sections, children }: { id: string; sections: SectionInfo[]; children: ReactNode }) {
  const entry = explorableById(id);
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => { markVisited(id); }, [id]);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id);
    }, { rootMargin: '-80px 0px -60% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);
  const go = (to: string) => document.getElementById(to)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (!entry) throw new Error(`No explorable ${id} in the catalog`);
  const group = seriesById(entry.series), pages = group ? pagesOf(group.id) : [], at = pages.indexOf(entry), next = pages[at + 1];
  const home = group ? `#/${group.id}` : '#/';
  return (
    <div className="xp">
      <nav className="xp-toc" aria-label="Contents">
        <a className="xp-back" href={home}>← {group ? group.title : 'All explorables'}</a>
        <ol>
          {sections.map((s, k) => (
            <li key={s.id}><button className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'step' : undefined} onClick={() => go(s.id)}>
              <span className="xp-toc-n">{k + 1}</span>{s.title}
            </button></li>
          ))}
        </ol>
      </nav>
      <article className="xp-article">
        <header className="xp-head">
          <div className="xp-kicker">{entry.draft && <span className="xp-draft">Draft</span>}{group ? `${group.title}, page ${at + 1} of ${pages.length}` : 'Explorable explanation'}{entry.source && <> · <Rich text={entry.source} /></>}</div>
          <h1>{entry.title}</h1>
          <p className="xp-subtitle"><Rich text={entry.subtitle} /></p>
          {entry.draft && <p className="xp-draft-note">A first draft, not yet reviewed: its text, figures and checks may still change.</p>}
        </header>
        {children}
        <footer className="xp-end">
          {next && <a className="xp-next" href={`#/${routeOf(next)}`}>
            <span className="xp-next-k">Next: page {at + 2} of {pages.length}</span><span className="xp-next-title">{next.title}</span><span className="xp-next-sub"><Rich text={next.subtitle} /></span>
          </a>}
          <a className="xp-end-back" href={home}>← Back to {group ? group.title : 'all explorables'}</a>
        </footer>
      </article>
    </div>
  );
}

export function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="xp-section">
      <h2><span className="xp-section-n">{n}</span>{title}</h2>
      {children}
    </section>
  );
}
