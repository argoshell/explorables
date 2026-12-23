// A round world seen from inside: its triangles, the worlds that fit a measurement, the lamp that reads its own forecast, and the sandbox.

import { useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { ShareButton } from '../../ui/ShareButton';
import { useCanvas } from '../../ui/hooks/useCanvas';
import { useTheme, withAlpha } from '../../ui/theme';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { angleSum, fits, lamp, PAGE, WORLD } from './model';

type V = [number, number, number];

/** A ball with a triangle on it, seen from straight above the triangle's middle. */
function Ball({ side, around }: { side: number; around: number }) {
  const theme = useTheme(), sum = angleSum(side, around);
  const { boxRef, canvasRef } = useCanvas(220, (ctx, w, h) => {
    const R = h / 2 - 8, cx = w / 2, cy = h / 2, s = (2 * Math.PI * side) / around, rho = Math.asin(Math.min(1, Math.sin(s / 2) / Math.sin(Math.PI / 3)));
    ctx.fillStyle = theme.surface2; ctx.strokeStyle = theme.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.stroke();
    const tilt = 0.5, turn = ([x, y, z]: V): V => [x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)];
    // Rings of latitude and longitude, only where they face us
    const ring = (f: (a: number) => V) => {
      let on = false; ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const [x, y, z] = turn(f((i / 60) * Math.PI));
        if (z < 0) { on = false; continue; }
        if (on) ctx.lineTo(cx + x * R, cy - y * R); else ctx.moveTo(cx + x * R, cy - y * R);
        on = true;
      }
      ctx.stroke();
    };
    ctx.strokeStyle = theme.axis; ctx.lineWidth = 0.7;
    for (let lat = -60; lat <= 60; lat += 30) { const a = (lat * Math.PI) / 180; ring((t) => [Math.cos(a) * Math.cos(t), Math.sin(a), Math.cos(a) * Math.sin(t)]); }
    for (let lon = 0; lon < 180; lon += 30) { const a = (lon * Math.PI) / 180; ring((t) => [Math.cos(t) * Math.cos(a), Math.sin(t), Math.cos(t) * Math.sin(a)]); }
    const corner = [90, 210, 330].map((d): V => [Math.sin(rho) * Math.cos((d * Math.PI) / 180), Math.sin(rho) * Math.sin((d * Math.PI) / 180), Math.cos(rho)]);
    ctx.beginPath();
    corner.forEach((a, i) => {
      const b = corner[(i + 1) % 3];
      for (let j = 0; j <= 24; j++) { const t = j / 24, p = Math.sin((1 - t) * s) / Math.sin(s), q = Math.sin(t * s) / Math.sin(s); ctx.lineTo(cx + (p * a[0] + q * b[0]) * R, cy - (p * a[1] + q * b[1]) * R); }
    });
    ctx.closePath(); ctx.fillStyle = withAlpha(theme.series[1], 0.2); ctx.fill(); ctx.strokeStyle = theme.series[1]; ctx.lineWidth = 2.5; ctx.stroke();
  }, [theme, side, around]);
  return <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} role="img" aria-label={`A triangle on a ball. Its angles add up to ${sum.toFixed(1)} degrees.`} /></div>;
}

export function Triangles() {
  const [around, setAround] = useState(30);
  const [done, setDone] = useState(false);
  const sum = angleSum(1, around);
  return (
    <>
      <Figure caption={<>The world is <Scrub label="days around the world" value={around} onChange={(v) => { setAround(v); if (v === 4) setDone(true); }} min={4} max={60} step={1} unit=" days" /> around, and each side of the triangle is one
        day's swim. Its three angles add up to <b className="num">{sum.toFixed(1)}</b> degrees, <b className="num">{(sum - 180).toFixed(1)}</b> more than on a flat sheet.</>}>
        <h3 className="xp-panel-title">A triangle on a round world</h3>
        <Ball side={1} around={around} />
      </Figure>
      <Goal done={done}>Find the world where the triangle has three right angles.</Goal>
    </>
  );
}

const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/, ',');
const days = (n: number) => commas(n >= 1000 ? Math.round(n / 100) * 100 : n >= 100 ? Math.round(n) : Math.round(n * 10) / 10);

/** Every world that fits, on a scale where each mark is ten times the last. */
function Fits({ side, around, error }: { side: number; around: number; error: number }) {
  const theme = useTheme(), { least, most } = fits(side, around, error), top = 10000;
  const x = (c: number) => 20 + (Math.log(Math.min(c, top) / 3) / Math.log(top / 3)) * 300;
  return (
    <>
      <svg viewBox="0 0 400 78" width="100%" style={{ display: 'block' }} role="img" aria-label={`Worlds from ${days(least)} days around ${most === Infinity ? 'to endless' : `to ${days(most)}`} fit`}>
        <path d="M20,40 H330" stroke={theme.axis} />
        {[10, 100, 1000, top].map((v) => <g key={v}><path d={`M${x(v)},36 v8`} stroke={theme.axis} /><text x={x(v)} y={58} textAnchor="middle" fontSize={11} fill={theme.muted}>{commas(v)}</text></g>)}
        <text x={364} y={58} textAnchor="middle" fontSize={11} fill={theme.muted}>endless</text>
        <text x={320} y={74} textAnchor="end" fontSize={11} fill={theme.muted}>days around</text>
        <path d={`M${x(least)},28 H${most === Infinity ? 330 : Math.max(x(most), x(least) + 6)}`} stroke={theme.series[0]} strokeWidth={14} />
        {most === Infinity && <path d="M330,28 H378 M378,28 l-9,-7 M378,28 l-9,7" stroke={theme.series[0]} strokeWidth={3} fill="none" />}
        <circle cx={x(around)} cy={28} r={4} fill={theme.series[1]} stroke={theme.surface} strokeWidth={1} />
      </svg>
      <div className="muted small" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
        <span><span style={{ color: theme.series[0] }}>■</span> worlds that fit the measurement</span><span><span style={{ color: theme.series[1] }}>●</span> the true world</span>
      </div>
    </>
  );
}

const verdict = (least: number, most: number) => (most === Infinity
  ? <>it can't be smaller than <b className="num">{days(least)}</b> days around, and <b>it may be flat and go on for ever</b></>
  : <>it is <b>round</b>, and between <b className="num">{days(least)}</b> and <b className="num">{days(most)}</b> days around</>);

export function HowFlat() {
  const [around, setAround] = useState(50), [error, setError] = useState(1);
  const { least, most } = fits(1, around, error);
  return (
    <>
      <Figure caption={<>The true world is <Scrub label="days around the true world" value={around} onChange={setAround} min={4} max={200} step={1} unit=" days" /> around. The fish measures the sum of the angles to within{' '}
        <Scrub label="error in degrees" value={error} onChange={setError} min={0.01} max={2} step={0.01} digits={2} unit="°" />. All it can say about its world is that {verdict(least, most)}.</>}>
        <h3 className="xp-panel-title">Every world that fits</h3>
        <Fits side={1} around={around} error={error} />
      </Figure>
      <Goal done={around >= 50 && most < Infinity} hint="The bigger the world, the closer the angles are to 180, and the better the measurement has to be.">Prove that a world at least 50 days around is round.</Goal>
    </>
  );
}

export function Lamp() {
  const theme = useTheme();
  const [says, setSays] = useState<'on' | 'off'>('on'), [hidden, setHidden] = useState(false);
  const [seen, setSeen] = useState({ right: false, wrong: true });
  const go = (f: 'on' | 'off', h: boolean) => { setSays(f); setHidden(h); if (lamp(h ? null : f) === f) setSeen((s) => ({ ...s, right: true })); };
  const is = lamp(hidden ? null : says), right = is === says;
  return (
    <>
      <Figure caption={<>The forecast is that the lamp will be <b>{says}</b>. The lamp {hidden ? 'can\'t see it' : 'sees it'}, and it is <b>{is}</b>. The forecast was <b>{right ? 'right' : 'wrong'}</b>.</>}>
        <h3 className="xp-panel-title">A lamp that does the opposite of its forecast</h3>
        <svg viewBox="0 0 400 130" width="100%" style={{ display: 'block', maxWidth: 520, margin: '0 auto' }} role="img" aria-label={`The forecast says ${says}, the lamp is ${is}`}>
          <rect x={40} y={35} width={120} height={60} rx={6} fill={theme.surface2} stroke={theme.axis} strokeWidth={2} />
          <text x={100} y={28} textAnchor="middle" fontSize={12} fill={theme.muted}>forecast</text><text x={100} y={73} textAnchor="middle" fontSize={22} fontWeight={600} fill={theme.text}>{says}</text>
          {hidden ? <path d="M215,25 V105" stroke={theme.text} strokeWidth={6} /> : <path d="M175,65 H260 M260,65 l-9,-6 M260,65 l-9,6" stroke={theme.muted} strokeWidth={2} fill="none" />}
          <circle cx={310} cy={60} r={30} fill={is === 'on' ? theme.series[2] : theme.surface2} stroke={theme.axis} strokeWidth={2} /><rect x={298} y={90} width={24} height={12} fill={theme.axis} />
          <text x={310} y={121} textAnchor="middle" fontSize={12} fill={theme.muted}>the lamp is {is}</text>
        </svg>
        <div className="xp-controls">
          <button className="btn small" aria-pressed={says === 'on'} onClick={() => go('on', hidden)}>Forecast: on</button><button className="btn small" aria-pressed={says === 'off'} onClick={() => go('off', hidden)}>Forecast: off</button>
          <button className="btn small" aria-pressed={hidden} onClick={() => go(says, !hidden)}>Hide the forecast from the lamp</button>
        </div>
      </Figure>
      <Goal done={seen.right} hint="With the lamp looking, try both. Then think about what else you can change.">Make a forecast that comes true.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'Yes, and we have the start of one', says: 'The universe is what there is, and it follows laws. We are a small part of it, and small parts can work out large things.',
    best: 'The fish can measure its world without leaving it. We have measured the curve of ours, to a few tenths of a percent.',
    hard: 'What you have measured is the part that you can see. How would you find out that the rest is anything like it?' },
  made: { name: 'Only of what we can see', says: 'A theory is a model that people build and test against what they can observe. Of that part there is a very good one. Beyond it, "the whole" is a name for something that no measurement reaches.',
    best: 'It keeps everything that has been tested and claims nothing else.',
    hard: 'Is a galaxy just past the edge of what we can see less real than one just inside it?' },
  lived: { name: 'No, the whole isn\'t a thing', says: 'A theory describes something from outside it. There is no outside here. "The universe" isn\'t one more object, only very large.',
    best: 'A complete description would have to include whoever is giving it, and what they do because of it.',
    hard: 'People gave reasons like this for what we could never know about the stars. What makes this "never" better than theirs?' },
};
export const Stand = () => <BlindSpotQuestion question="Can there be a theory of everything there is?" views={VIEWS} />;

export function OwnWorld() {
  const [s, set] = useShared(PAGE, WORLD);
  const side = Math.min(s.side, s.around / 4), { least, most } = fits(side, s.around, s.error);
  return (
    <Figure caption={<>A world <Scrub label="days around" value={s.around} onChange={set('around')} min={4} max={200} step={1} unit=" days" /> around, a triangle with sides
      of <Scrub label="days along each side" value={s.side} onChange={set('side')} min={0.5} max={10} step={0.5} digits={1} unit=" days" />{side < s.side && <> (cut to {side}, a quarter of the way around)</>}, and an error
      of <Scrub label="error in degrees" value={s.error} onChange={set('error')} min={0.01} max={2} step={0.01} digits={2} unit="°" />. The angles add up to <b className="num">{angleSum(side, s.around).toFixed(2)}</b>. So
      {' '}{verdict(least, most)}.</>}>
      <h3 className="xp-panel-title">Your own world</h3>
      <Ball side={side} around={s.around} />
      <Fits side={side} around={s.around} error={s.error} />
      <div className="xp-controls"><ShareButton page={PAGE} state={s} /></div>
    </Figure>
  );
}
