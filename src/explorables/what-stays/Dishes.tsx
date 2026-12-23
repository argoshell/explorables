// The dish of chemistry: a spot to cut, a spot whose matter is followed, a dish to stir, the lists of what counts as alive, and the garden.

import { useEffect, useRef, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { ShareButton } from '../../ui/ShareButton';
import { useTheme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { alive, FEED, GARDEN, garden, LOSS, mark, N, PAGE, run, settled, spots, stir, TESTS, THINGS, total, wipe, type Dish } from './model';

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Draws a dish, runs it while it is in view, and reports back several times a second. */
function DishView({ d, on, every = 1, steps = 8, feed = FEED, loss = LOSS, marked, zoom = 1, onTick, onTap, label }: {
  d: React.RefObject<Dish>; on: boolean; label: string; feed?: number; loss?: number;
  /** One frame in this many moves the chemistry on, by this many steps. */
  every?: number; steps?: number;
  /** Shows the marked matter in a color of its own. */
  marked?: boolean; zoom?: number; onTick?: (d: Dish) => void; onTap?: (x: number, y: number) => void;
}) {
  const theme = useTheme(), box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), visible = useVisible(box);
  const tick = useRef(onTick);
  useEffect(() => { tick.current = onTick; });
  useEffect(() => {
    if (!visible) return;
    const ctx = canvas.current?.getContext('2d'); if (!ctx) return;
    const img = ctx.createImageData(N, N), a = rgb(theme.surface2), b = rgb(theme.series[0]), c = rgb(theme.series[1]);
    let raf = 0, frame = 0;
    const loop = () => {
      const s = d.current;
      if (on && frame % every === 0) run(s, steps, feed, loss);
      for (let i = 0; i < N * N; i++) {
        const v = Math.min(1, s.v[i] / 0.32), old = marked && s.v[i] > 1e-4 ? Math.min(1, s.marked[i] / s.v[i]) : 0;
        for (let k = 0; k < 3; k++) img.data[4 * i + k] = a[k] + (b[k] + (c[k] - b[k]) * old - a[k]) * v;
        img.data[4 * i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      if (frame++ % 10 === 0) tick.current?.(s);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [visible, on, every, steps, feed, loss, marked, theme, d]);
  return (
    <div ref={box} style={{ width: '100%', maxWidth: 300, aspectRatio: '1', margin: '0 auto', borderRadius: 6, border: `1px solid ${theme.axis}`, overflow: 'hidden' }}>
      <canvas ref={canvas} width={N} height={N} role="img" aria-label={label} style={{ display: 'block', width: '100%', height: '100%', transform: zoom > 1 ? `scale(${zoom})` : undefined, cursor: onTap ? 'crosshair' : undefined }}
        onClick={onTap && ((e) => { const r = e.currentTarget.getBoundingClientRect(); onTap(((e.clientX - r.left) / r.width) * N, ((e.clientY - r.top) / r.height) * N); })} />
    </div>
  );
}

export function Cut() {
  const d = useRef<Dish>(null!);
  d.current ??= settled();
  const [n, setN] = useState(1), [cut, setCut] = useState(false), [most, setMost] = useState(1);
  const tick = (s: Dish) => { const k = spots(s); setN(k); if (cut && k > most) setMost(k); };
  return (
    <>
      <Figure caption={<>There {n === 1 ? 'is' : 'are'} <b className="num">{n === 0 ? 'no' : n}</b> {n === 1 ? 'spot' : 'spots'}. Tap anywhere in the dish to cut out what is there, or use the button.</>}>
        <h3 className="xp-panel-title">A dish, seen from above</h3>
        <DishView d={d} on steps={3} onTick={tick} label={`A dish with ${n} spots`} onTap={(x, y) => { wipe(d.current, x, y, 5); setCut(true); }} />
        <div className="xp-controls">
          <button className="btn" onClick={() => { d.current = settled(); wipe(d.current, N / 2 - 6, N / 2, 6.5); setCut(true); setMost(1); }}>Cut one spot in half</button>
          <button className="btn" onClick={() => { d.current = settled(); setCut(false); setMost(1); }}>Start again with one</button>
        </div>
      </Figure>
      <Goal done={cut && most >= 4}>Get four spots out of one.</Goal>
    </>
  );
}

export function Through() {
  const theme = useTheme(), d = useRef<Dish>(null!), start = useRef(1);
  d.current ??= settled();
  const [going, setGoing] = useState(false), [now, setNow] = useState({ size: 1, old: 1 }), [done, setDone] = useState(false);
  const tick = (s: Dish) => { if (!going) return; const old = total(s.marked) / start.current; setNow({ size: total(s.v) / start.current, old }); if (old < 0.01) setDone(true); };
  const begin = () => { d.current = settled(); mark(d.current); start.current = total(d.current.v); setNow({ size: 1, old: 1 }); setGoing(true); };
  const bar = (y: number, name: string, v: number, color: string) => (
    <g><text x={8} y={y - 6} fontSize={12} fill={theme.text2}>{name}</text><rect x={8} y={y} width={320} height={12} rx={3} fill={theme.surface2} /><rect x={8} y={y} width={320 * Math.min(1, v)} height={12} rx={3} fill={color} />
      <text x={392} y={y + 11} textAnchor="end" fontSize={13} fontWeight={600} fill={theme.text}>{v < 0.01 ? 'under 1%' : `${Math.round(v * 100)}%`}</text></g>
  );
  return (
    <>
      <Figure caption={going ? <>Everything that was in the spot at the start is marked in orange. New matter, made out of food, is blue. It is slowed down so that you can see it.</> : <>Mark all the matter that the spot is made of now, and see where it goes.</>}>
        <h3 className="xp-panel-title">One spot, and what it is made of</h3>
        <DishView d={d} on={going} every={7} steps={1} zoom={4} marked={going} onTick={tick} label="One spot, with its first matter marked" />
        <svg viewBox="0 0 400 78" width="100%" style={{ display: 'block', maxWidth: 520, margin: '8px auto 0' }} role="img" aria-label={`Size ${Math.round(now.size * 100)} percent, first matter ${Math.round(now.old * 100)} percent`}>
          {bar(18, 'size of the spot', now.size, theme.series[0])}{bar(56, 'matter it had at the start', now.old, theme.series[1])}
        </svg>
        <div className="xp-controls"><button className="btn" onClick={begin}>{going ? 'Mark it again' : 'Mark its matter'}</button></div>
      </Figure>
      <Goal done={done}>Wait until less than 1% of the first matter is left.</Goal>
    </>
  );
}

const crowd = () => settled([[22, 26], [68, 20], [46, 60], [80, 72], [16, 76]]);
export function Stir() {
  const d = useRef<Dish>(null!);
  d.current ??= crowd();
  const [n, setN] = useState(5), [stirred, setStirred] = useState(false);
  return (
    <>
      <Figure caption={stirred ? <>Right after stirring, the dish held exactly what it held before. {n === 0 ? 'There are no spots now, and none come back.' : ''}</> : <>The dish has <b className="num">{n}</b> spots. Stirring takes nothing out and puts nothing in.</>}>
        <h3 className="xp-panel-title">The same dish, stirred</h3>
        <DishView d={d} on onTick={(s) => setN(spots(s))} label={`A dish with ${n} spots`} />
        <div className="xp-controls"><button className="btn" onClick={() => { stir(d.current); setStirred(true); }}>Stir</button><button className="btn" onClick={() => { d.current = crowd(); setStirred(false); }}>Start again</button></div>
      </Figure>
      <Goal done={stirred && n === 0}>Get rid of every spot without taking anything out.</Goal>
    </>
  );
}

export function Lists() {
  const [asked, setAsked] = useState(TESTS.map(() => false));
  const ins = THINGS.filter((t) => alive(t.has, asked)).map((t) => t.name), any = asked.some(Boolean);
  const done = any && ins.includes('a mule') && !ins.includes('a flame');
  return (
    <>
      <Figure caption={any ? <>By your list, these are alive: <b>{ins.join(', ') || 'none of them'}</b>.</> : <>Choose what something has to do to count as alive.</>}>
        <h3 className="xp-panel-title">Your list of what a living thing does</h3>
        <div className="xp-controls">{TESTS.map((t, i) => <button key={t} className="btn small" aria-pressed={asked[i]} onClick={() => setAsked(asked.map((v, j) => (j === i ? !v : v)))}>{t}</button>)}</div>
        <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0' }}>
          {THINGS.map((t) => { const yes = alive(t.has, asked), missing = TESTS.filter((_, i) => asked[i] && !t.has[i]); return <li key={t.name} style={{ opacity: yes ? 1 : 0.65 }}>{any ? (yes ? '✓' : '✗') : '·'} {t.name}{any && !yes && <span className="muted small"> (doesn't: {missing.join(', ')})</span>}</li>; })}
        </ul>
      </Figure>
      <Goal done={done} hint="A mule is hardly ever fertile. What does it have that a flame hasn't?">Make a list that lets in the mule and keeps out the flame.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'The parts are', says: 'There are molecules in the dish, and rules for how they react. "Spot" is our word for where some of them are crowded.',
    best: 'We ran it with nothing else. No cell of the dish was ever told about spots, and they came anyway.',
    hard: 'Every one of those molecules is soon gone, and the spot is still there. What are you talking about when you say "it"?' },
  made: { name: 'It depends who is asking', says: 'A chemist needs molecules, and somebody counting needs spots. Neither has found what is really there. Each has found what helps.',
    best: 'Nobody has ever had to choose between them in order to predict something.',
    hard: 'A cat seems to be one thing, and to mind if you cut it. Is that only our way of counting?' },
  lived: { name: 'The pattern is', says: 'What is there is the going-on. Matter passes through it, and it keeps itself in shape. We know that from the inside, because we are like that ourselves.',
    best: 'It explains what the parts list leaves out: why stirring is the end of it, though nothing has been taken away.',
    hard: 'What does the pattern do that the molecules in it aren\'t already doing?' },
};
export const Stand = () => <BlindSpotQuestion question="So what is really there?" views={VIEWS} />;

export function Garden() {
  const [s, set] = useShared(PAGE, GARDEN), d = useRef<Dish>(null!);
  d.current ??= garden(s.seed);
  const [n, setN] = useState(6);
  const again = () => { d.current = garden(s.seed); };
  return (
    <Figure caption={<>Food comes in at <Scrub label="feeding, percent" value={s.feed} onChange={set('feed')} min={1} max={8} step={0.01} digits={2} unit="%" /> each step, and V is lost at <Scrub label="loss, percent" value={s.loss} onChange={set('loss')} min={4} max={7} step={0.01} digits={2} unit="%" />{' '}
      on top of that. Dish number <Scrub label="dish number" value={s.seed} onChange={(v) => { set('seed')(v); d.current = garden(v); }} min={1} max={99} step={1} />. Separate patches: <b className="num">{n}</b>.</>}>
      <h3 className="xp-panel-title">Your own dish</h3>
      <DishView d={d} on feed={s.feed / 100} loss={s.loss / 100} onTick={(x) => setN(spots(x))} label={`A dish with ${n} patches`} onTap={(x, y) => wipe(d.current, x, y, 6)} />
      <div className="xp-controls"><button className="btn" onClick={again}>Start again</button><ShareButton page={PAGE} state={s} /></div>
    </Figure>
  );
}
