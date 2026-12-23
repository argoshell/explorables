// An afterimage, two people whose colors may be swapped, three meanings of "physical", and the swaps to catch.

import { useEffect, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { ShareButton } from '../../ui/ShareButton';
import { useTheme } from '../../ui/theme';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { BEN, caught, COLORS, lighter, N, nearer, PAGE, PAIRS, paint, SAME, says, sees, SWAPS, type Swap } from './model';

const STARE = 20;
export function Afterimage() {
  const [left, setLeft] = useState<number | null>(null), [saw, setSaw] = useState<string | null>(null);
  const staring = left !== null && left > 0, after = left === 0;
  useEffect(() => {
    if (!staring) return;
    const id = setTimeout(() => setLeft((n) => (n ?? 1) - 1), 1000);
    return () => clearTimeout(id);
  }, [left, staring]);
  // The screen here is always white, in light and dark, because the effect needs it
  return (
    <>
      <Figure caption={saw ? <>You say that you saw <b>{saw}</b>. We will have to take your word for it.</> : after ? <>Keep looking at the cross. What do you see around it? It helps to blink. Then choose.</> : <>Look only at the cross, without moving your eyes, until the count reaches zero.{staring && <> <b className="num">{left}</b></>}</>}>
        <h3 className="xp-panel-title">Look at the cross</h3>
        <svg viewBox="0 0 400 210" width="100%" style={{ display: 'block', borderRadius: 8 }} role="img" aria-label={staring ? 'A colored disc with a cross in the middle' : after ? 'A white screen with a cross in the middle and nothing else' : 'A white screen with a cross'}>
          <rect width={400} height={210} fill="white" />
          {!after && <circle cx={200} cy={105} r={62} fill="hsl(180 100% 42%)" />}
          <path d="M192,105 H208 M200,97 V113" stroke="black" strokeWidth={2} />
        </svg>
        <div className="xp-controls">
          {after ? ['pink or red', 'green or blue', 'yellow', 'nothing'].map((c) => <button key={c} className="btn small" aria-pressed={saw === c} onClick={() => setSaw(c)}>{c}</button>) : null}
          <button className="btn" disabled={staring} onClick={() => { setSaw(null); setLeft(STARE); }}>{after ? 'Again' : `Start, ${STARE} seconds`}</button>
        </div>
      </Figure>
      <Goal done={saw !== null}>Tell us what you saw.</Goal>
    </>
  );
}

type Q = { kind: 'name' | 'near' | 'light'; at: number[] };
const ask = (s: Swap, q: Q) => (q.kind === 'name' ? says(s, q.at[0]) : q.kind === 'near' ? nearer(s, q.at[0], q.at[1], q.at[2]) : lighter(s, q.at[0], q.at[1]));
const Dot = ({ i }: { i: number }) => <span aria-hidden style={{ display: 'inline-block', width: 26, height: 26, borderRadius: 13, background: paint(i), verticalAlign: 'middle', margin: '0 3px' }} />;
const wording = (q: Q) => (q.kind === 'name' ? <>What color is this? <Dot i={q.at[0]} /></> : q.kind === 'near' ? <>Is this <Dot i={q.at[0]} /> more like this <Dot i={q.at[1]} /> or this <Dot i={q.at[2]} />?</> : <>Which looks lighter, <Dot i={q.at[0]} /> or <Dot i={q.at[1]} />?</>);

/** The same questions put to two people. */
function Interview({ light, onAnswer }: { light?: boolean; onAnswer: (q: Q, differ: boolean) => void }) {
  const theme = useTheme(), [q, setQ] = useState<Q | null>(null), [n, setN] = useState(0), [open, setOpen] = useState(false);
  const put = (kind: Q['kind']) => {
    const a = [0, 2, 8, 4, 10, 6][n % 6], b = kind === 'light' ? [8, 8, 3, 8, 3, 9][n % 6] : (a + 2) % N, next: Q = { kind, at: kind === 'name' ? [a] : kind === 'near' ? [a, b, (a + 7) % N] : [a, b] };
    setQ(next); setN(n + 1); onAnswer(next, ask(SAME, next) !== ask(BEN, next));
  };
  const who = (name: string, s: Swap, mark: string) => (
    <div style={{ border: `1px solid ${theme.axis}`, borderRadius: 8, padding: '8px 12px' }}>
      <b>{name}</b><div style={{ minHeight: 28 }}>{q ? <>"{ask(s, q)}"</> : <span className="muted">waiting</span>}</div>
      {open && <div className="small muted">{mark} sees: {(q ? q.at : [0, 2, 8]).map((i, j) => <Dot key={j} i={sees(s, i)} />)}</div>}
    </div>
  );
  return (
    <>
      <p style={{ minHeight: 34, margin: '4px 0 8px', textAlign: 'center' }}>{q ? wording(q) : 'Choose a question.'}</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>{who('Ann', SAME, 'Ann')}{who('Ben', BEN, 'Ben')}</div>
      <div className="xp-controls">
        <button className="btn small" onClick={() => put('name')}>Name a color</button><button className="btn small" onClick={() => put('near')}>Compare three</button>
        {light && <button className="btn small" onClick={() => put('light')}>Which is lighter?</button>}
        <button className="btn small" aria-pressed={open} onClick={() => setOpen(!open)}>Look inside, which nobody can do</button>
      </div>
    </>
  );
}

export function AnnAndBen() {
  const [asked, setAsked] = useState({ name: false, near: false, light: false });
  return (
    <>
      <Figure caption={<>When Ben is shown red, he sees what Ann sees when she is shown cyan. Every color is swapped with the one across the ring from it. Both learned the names from the same tomatoes and the same sky.</>}>
        <h3 className="xp-panel-title">The same questions to Ann and Ben</h3>
        <Interview onAnswer={(q) => setAsked((a) => ({ ...a, [q.kind]: true }))} />
      </Figure>
      <Goal done={asked.name && asked.near}>Ask both kinds of question, and see whether their answers ever differ.</Goal>
    </>
  );
}

export function OneMore() {
  const [done, setDone] = useState(false);
  return (
    <>
      <Figure caption={<>Ann and Ben again, with one more question that you can ask.</>}>
        <h3 className="xp-panel-title">One more question</h3>
        <Interview light onAnswer={(_, differ) => { if (differ) setDone(true); }} />
      </Figure>
      <Goal done={done}>Find a question that tells Ann and Ben apart.</Goal>
    </>
  );
}

const PHYSICS = [
  { name: 'the physics of 1700', says: 'Matter is solid, and nothing gets through it. It moves only when pushed, and exactly as the laws of motion say.', then: 'Then "everything is physical" is clear, and false. There is light, there are fields, and there are particles with no mass.' },
  { name: 'today\'s physics', says: 'Whatever is in the best theories that we have now.', then: 'Then the claim is clear, and most likely false. These theories don\'t yet fit together, and every earlier set has been replaced.' },
  { name: 'the finished physics', says: 'Whatever is in the theory that turns out to be right in the end.', then: 'Then the claim is safe, and nearly empty. Nobody knows what will be in that theory. For all we know, experience will be.' },
];
export function Physical() {
  const [k, setK] = useState<number | null>(null), [seen, setSeen] = useState<number[]>([]);
  return (
    <>
      <Figure caption={k === null ? <>Choose what "physical" is to mean.</> : <b>{PHYSICS[k].then}</b>}>
        <h3 className="xp-panel-title">"Everything is physical"</h3>
        <p style={{ minHeight: 48, textAlign: 'center', margin: '4px 0 8px' }}>{k === null ? '"Physical" means what is in…' : PHYSICS[k].says}</p>
        <div className="xp-controls">{PHYSICS.map((p, i) => <button key={p.name} className="btn small" aria-pressed={k === i} onClick={() => { setK(i); setSeen((s) => (s.includes(i) ? s : [...s, i])); }}>{p.name}</button>)}</div>
      </Figure>
      <Goal done={seen.length === 3}>Try all three meanings.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'What a brain does', says: 'Seeing red is something that happens in a brain. When we understand everything that the brain does, there will be nothing left over to explain.',
    best: 'People said the same of life: that no chemistry could ever explain it. Piece by piece, the mystery went away.',
    hard: 'Heartbeats and healing were always things that anyone could watch. Who has ever watched your red?' },
  made: { name: 'A way of speaking', says: '"What red is like" is a phrase that people made up. It picks out where red belongs among the other colors, and what we do about it. There is no further thing behind it.',
    best: 'Red\'s place among the colors can be measured, and it was enough to catch Ben.',
    hard: 'You saw something on the white screen. Was that only a way of speaking?' },
  lived: { name: 'Where all this starts', says: 'Experience isn\'t one of the things that we find in the world. It is how there comes to be a world for anyone to find things in.',
    best: 'Every fact about brains was seen by someone. You can\'t get behind that and look at it from the back.',
    hard: 'There were brains before there was anyone to study them, and before that there were none. How did the starting point get started?' },
};
export const Stand = () => <BlindSpotQuestion question="What is seeing red?" views={VIEWS} />;

export function Catch() {
  const theme = useTheme(), [s, set] = useShared(PAGE, SWAPS), swap: Swap = { turn: s.turn, mirror: s.mirror === 1 }, pairs = caught(swap);
  const same = COLORS.every((_, i) => sees(swap, i) === i), [best, setBest] = useState(false);
  if (!best && !same && pairs.length <= 8) setBest(true);
  const at = (i: number, r: number) => { const a = (i / N) * 2 * Math.PI - Math.PI / 2; return [110 + r * Math.cos(a), 110 + r * Math.sin(a)]; };
  return (
    <>
      <Figure caption={<>Turn Ben's colors <Scrub label="steps around the ring" value={s.turn} onChange={set('turn')} min={0} max={11} step={1} /> steps around the ring, and{' '}
        <label style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={swap.mirror} onChange={(e) => set('mirror')(e.target.checked ? 1 : 0)} /> mirror them first</label>. {same ? <>Ben sees what everyone sees.</> : <>Of {PAIRS} pairs of colors, there are <b className="num">{pairs.length}</b> where
        Ben would plainly call the wrong one lighter{pairs.length > 0 && <>, such as {COLORS[pairs[0][0]]} and {COLORS[pairs[0][1]]}</>}.</>}</>}>
        <h3 className="xp-panel-title">What Ben is shown, and what he sees</h3>
        <svg viewBox="0 0 220 220" width="100%" style={{ display: 'block', maxWidth: 300, margin: '0 auto' }} role="img" aria-label={`Shown red, Ben sees ${COLORS[sees(swap, 0)]}`}>
          {COLORS.map((c, i) => { const [x, y] = at(i, 90), [u, v] = at(i, 54); return <g key={c}><path d={`M${x},${y} L${u},${v}`} stroke={theme.axis} strokeWidth={2} /><circle cx={x} cy={y} r={15} fill={paint(i)} /><circle cx={u} cy={v} r={11} fill={paint(sees(swap, i))} /></g>; })}
          <text x={110} y={114} textAnchor="middle" fontSize={11} fill={theme.muted}>what he sees</text>
        </svg>
        <p className="muted small" style={{ textAlign: 'center' }}>Outer ring: what he is shown. Inner ring: what he sees.</p>
        <div className="xp-controls"><ShareButton page={PAGE} state={s} /></div>
      </Figure>
      <Goal done={best} hint="It is one of the mirrored ones.">Find the swap that is hardest to catch.</Goal>
    </>
  );
}
