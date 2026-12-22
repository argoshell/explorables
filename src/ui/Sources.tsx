// The list of sources at the foot of an explorable, with links to the works.

import type { ReactNode } from 'react';
import { Rich } from './Rich';

/** A cited work. *Asterisks* mark italics. */
export interface Work {
  /** As cited: "R. D. Beer", "E. J. Izquierdo and S. R. Lockery". */
  authors: string;
  year: string;
  title: string;
  /** Where it appeared: journal, volume and pages, or book and publisher. */
  venue: string;
  /** The work itself: its DOI (https://doi.org/...), or a publisher's, proceedings' or library's copy. */
  url: string;
  /** Other links that go with it, such as the authors' code. */
  also?: { label: string; url: string }[];
}

/** A full stop after text, unless it already ends in one or in a question or exclamation mark. */
const stop = (text: string) => (/[.?!]\**$/.test(text) ? '' : '.');

/** One work: authors (year). Title, linked. Where it appeared. */
function Cite({ work: w }: { work: Work }) {
  return (
    <>
      {w.authors} ({w.year}). <a href={w.url} target="_blank" rel="noreferrer"><Rich text={w.title} /></a>{stop(w.title)}{' '}
      <Rich text={w.venue} />{stop(w.venue)}
      {w.also?.map((l) => <span key={l.url}> <a href={l.url} target="_blank" rel="noreferrer">{l.label}</a>.</span>)}
    </>
  );
}

/** The works a page follows, then further reading (`more`), then notes (`children`) on what it takes from them and what is its own. */
export function Sources({ works, more = [], children }: { works: Work[]; more?: Work[]; children?: ReactNode }) {
  return (
    <div className="xp-sources">
      <p className="xp-sources-head">Sources</p>
      <ul>{works.map((w) => <li key={w.url}><Cite work={w} /></li>)}</ul>
      {more.length > 0 && (
        <>
          <p className="xp-sources-head">Further reading</p>
          <ul>{more.map((w) => <li key={w.url}><Cite work={w} /></li>)}</ul>
        </>
      )}
      {children}
    </div>
  );
}
