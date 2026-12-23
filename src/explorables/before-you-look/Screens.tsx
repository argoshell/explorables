// The screen where electrons land: one at a time, with a detector on the paths, and the bench at the end.

import { useMemo, useState } from 'react';
import { ShareButton } from '../../ui/ShareButton';
import { useCanvas } from '../../ui/hooks/useCanvas';
import { useTheme, withAlpha } from '../../ui/theme';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { BENCH, BINS, clearness, histogram, land, PAGE } from './model';

/** The dots, and under them how many landed in each strip. */
function Screen({ pts, label }: { pts: [number, number][]; label: string }) {
  const theme = useTheme();
  const { boxRef, canvasRef } = useCanvas(230, (ctx, w) => {
    const top = 140, base = 224, h = histogram(pts), most = Math.max(4, ...h);
    ctx.fillStyle = theme.surface2; ctx.fillRect(0, 0, w, top);
    ctx.fillStyle = withAlpha(theme.series[0], pts.length > 1500 ? 0.5 : 0.8);
    for (const [x, y] of pts) { ctx.beginPath(); ctx.arc(((x + 1) / 2) * w, 5 + y * (top - 10), pts.length < 60 ? 3 : 1.6, 0, 7); ctx.fill(); }
    ctx.fillStyle = theme.series[0];
    h.forEach((n, i) => { const t = (n / most) * (base - top - 14); ctx.fillRect((i / BINS) * w + 0.5, base - t, w / BINS - 1, t); });
    ctx.strokeStyle = theme.axis; ctx.beginPath(); ctx.moveTo(0, base + 0.5); ctx.lineTo(w, base + 0.5); ctx.stroke();
  }, [theme, pts]);
  return <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} role="img" aria-label={label} /></div>;
}

export function OneAtATime() {
  const [n, setN] = useState(0);
  const all = useMemo(() => land(3000, 1, 6, 4), []), pts = useMemo(() => all.slice(0, n), [all, n]);
  const add = (k: number) => setN(Math.min(3000, n + k));
  return (
    <>
      <Figure caption={<>{n === 0 ? 'Nothing has been sent yet.' : <><b className="num">{n}</b> {n === 1 ? 'electron has' : 'electrons have'} landed.</>} Each one makes a single dot. The bars count the dots in each strip of the screen.</>}>
        <h3 className="xp-panel-title">Where the electrons landed</h3>
        <Screen pts={pts} label={`${n} electrons on the screen`} />
        <div className="xp-controls">
          <button className="btn" onClick={() => add(1)}>Send one</button><button className="btn" onClick={() => add(100)}>Send 100, one by one</button><button className="btn" onClick={() => setN(0)}>Clear</button>
        </div>
      </Figure>
      <Goal done={n >= 1000}>Send a thousand electrons.</Goal>
    </>
  );
}

export function WhichPath() {
  const [right, setRight] = useState(50);
  const [seen, setSeen] = useState(false);
  const clear = clearness(right / 100), pts = useMemo(() => land(1500, clear, 6, 9), [clear]);
  const change = (v: number) => { setRight(v); if (v >= 93 && v < 100) setSeen(true); };
  return (
    <>
      <Figure caption={<>A detector on the paths names the right one <Scrub label="how often the detector is right" value={right} onChange={change} min={50} max={100} step={1} unit="%" /> of the time. At 50%, it is only
        guessing. The bands have <b className="num">{(clear * 100).toFixed(0)}%</b> of their full contrast.</>}>
        <h3 className="xp-panel-title">1500 electrons, with a detector on the paths</h3>
        <Screen pts={pts} label={`Bands at ${(clear * 100).toFixed(0)} percent of full contrast`} />
      </Figure>
      <Goal done={seen}>Find a detector good enough to cost the bands half or more of their contrast, but still wrong now and then.</Goal>
    </>
  );
}

export function Bench() {
  const [s, set] = useShared(PAGE, BENCH);
  const pts = useMemo(() => land(s.n, clearness(s.right / 100), s.gap, 11), [s]);
  return (
    <Figure caption={<>Send <Scrub label="electrons" value={s.n} onChange={set('n')} min={10} max={3000} step={10} /> electrons down paths that are <Scrub label="distance between the paths" value={s.gap} onChange={set('gap')} min={1} max={12} step={0.5} digits={1} />{' '}
      apart, past a detector that is right <Scrub label="how often the detector is right" value={s.right} onChange={set('right')} min={50} max={100} step={1} unit="%" /> of the time. Distances are in units of our own.</>}>
      <h3 className="xp-panel-title">Your own two paths</h3>
      <Screen pts={pts} label={`${s.n} electrons on the screen`} />
      <div className="xp-controls"><ShareButton page={PAGE} state={s} /></div>
    </Figure>
  );
}
