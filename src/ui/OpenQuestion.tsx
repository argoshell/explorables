// A question the page leaves open: the reader picks an answer and gets its best case and what is harder for it. Nothing is marked right.

import { useState } from 'react';

export interface View { /** Whose answer it is, when the same voices come back on several pages. */ label?: string; name: string; says: string; best: string; hard: string }

export function OpenQuestion({ question, views }: { question: string; views: View[] }) {
  const [k, setK] = useState<number | null>(null);
  return (
    <div className="xp-predict" role="group" aria-label={question}>
      <div className="xp-predict-q">{question}</div>
      <div className="xp-predict-opts">
        {views.map((v, i) => (
          <button key={v.name} className="btn" aria-pressed={k === i} onClick={() => setK(i)}
            style={k === i ? { borderColor: 'var(--accent)', boxShadow: 'inset 0 0 0 1px var(--accent)' } : undefined}>{v.label && <span className="xp-voice">{v.label}</span>}{v.name}</button>
        ))}
      </div>
      <div className="xp-predict-a" aria-live="polite">
        {k === null ? <span className="muted">None of these is marked right. Try each one.</span> : <>
          <p>{views[k].says}</p>
          <p><b>For it:</b> {views[k].best}</p>
          <p style={{ marginBottom: 0 }}><b>Harder to answer:</b> {views[k].hard}</p></>}
      </div>
    </div>
  );
}
