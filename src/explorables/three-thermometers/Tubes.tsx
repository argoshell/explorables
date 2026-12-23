// Hands in bowls, and the first thermometers: making one, and putting three in the same tub.

import { useState } from 'react';
import { Key, Plot } from '../../ui/SmallPlot';
import { useTheme } from '../../ui/theme';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { feels, LIQUIDS, reading, SOAKED, type Feel, type Liquid } from './model';
import { liquidColor } from './settings';

const SAYS: Record<Feel, string> = { cold: '"It\'s cold"', warm: '"It\'s warm"', nothing: '"Neither"' };

export function TwoHands() {
  const theme = useTheme();
  const [bowl, setBowl] = useState(5);
  const [together, setTogether] = useState(false);
  const left = feels(SOAKED.left, bowl), right = feels(SOAKED.right, bowl);
  const bowls = [{ x: 70, parts: SOAKED.left }, { x: 200, parts: bowl }, { x: 330, parts: SOAKED.right }];
  const hands = [{ x: together ? 178 : 70, name: 'left', says: left }, { x: together ? 222 : 330, name: 'right', says: right }];
  return (
    <>
      <Figure caption={<>The left bowl has {SOAKED.left} parts of hot water in ten, the right bowl {SOAKED.right}. The middle bowl
        has <Scrub label="parts of hot water in the middle bowl" value={bowl} onChange={setBowl} min={0} max={10} step={1} />.</>}>
        <h3 className="xp-panel-title">Two hands, three bowls</h3>
        <svg viewBox="0 0 400 150" width="100%" style={{ display: 'block', maxWidth: 560, margin: '0 auto' }} role="img"
          aria-label={together ? `Both hands in the middle bowl. Left hand: ${left}. Right hand: ${right}.` : 'Each hand in its own bowl'}>
          {hands.map((h) => (
            <g key={h.name} style={{ transform: `translateX(${h.x}px)`, transition: 'transform 0.5s' }}>
              <path d="M-9,38 h18 v62 a9,12 0 0 1 -18,0 z" fill={theme.surface2} stroke={theme.text2} strokeWidth={2} />
              <text y={32} textAnchor={together ? (h.name === 'left' ? 'end' : 'start') : 'middle'} fontSize={12} fill={theme.muted}>{h.name} hand</text>
              <text y={14} textAnchor={together ? (h.name === 'left' ? 'end' : 'start') : 'middle'} fontSize={15} fontWeight={600} fill={theme.text}>{together ? SAYS[h.says] : ''}</text>
            </g>
          ))}
          {bowls.map((b, i) => (
            <g key={i} transform={`translate(${b.x},0)`}>
              <path d="M-52,84 h104 q-6,46 -34,46 h-36 q-28,0 -34,-46 z" fill={theme.series[0]} fillOpacity={0.35} stroke={theme.axis} strokeWidth={2} />
              <text y={146} textAnchor="middle" fontSize={12} fill={theme.muted}>{b.parts} of 10 hot</text>
            </g>
          ))}
        </svg>
        <div className="xp-controls">
          <button className="btn" onClick={() => setTogether(!together)}>{together ? 'Back to their own bowls' : 'Put both hands in the middle bowl'}</button>
        </div>
      </Figure>
      <Goal done={together && left === right} hint="Put both hands in the middle bowl, then change how much hot water it has.">Find a middle bowl that the two hands agree about.</Goal>
    </>
  );
}

// ---- one tube

const TOP = 14, BOTTOM = 150;
/** Height of the liquid for a reading, in the drawings. */
const level = (r: number) => BOTTOM - ((BOTTOM - TOP) * r) / 100;

export function MakeOne() {
  const theme = useTheme();
  const [bath, setBath] = useState<'room' | 'ice' | 'boil'>('room');
  const [marks, setMarks] = useState({ ice: false, boil: false });
  const both = marks.ice && marks.boil, r = { room: 17, ice: 0, boil: 100 }[bath];
  return (
    <>
      <Figure caption={both ? <>Two marks, and a hundred equal steps between them. Anyone who looks can read off a number.</>
        : bath === 'room' ? <>A bulb and a thin tube of colored liquid, with no marks yet. Put it in melting ice, then in boiling water.</>
          : <>Wait for the liquid to stop, then mark where it stands.</>}>
        <h3 className="xp-panel-title">A tube with no numbers</h3>
        <svg viewBox="0 0 220 200" width="100%" style={{ display: 'block', maxWidth: 300, margin: '0 auto' }} role="img" aria-label={both ? 'A tube marked from 0 to 100' : 'A tube of liquid'}>
          <rect x={92} y={6} width={16} height={158} rx={8} fill={theme.surface2} stroke={theme.axis} strokeWidth={2} />
          <circle cx={100} cy={176} r={16} fill={theme.series[7]} stroke={theme.axis} strokeWidth={2} />
          <rect x={96} y={TOP} width={8} height={BOTTOM - TOP + 16} fill={theme.series[7]}
            style={{ transformOrigin: `0 ${BOTTOM + 16}px`, transform: `scaleY(${(BOTTOM + 16 - level(r)) / (BOTTOM + 16 - TOP)})`, transition: 'transform 0.9s' }} />
          {marks.ice && <g><path d={`M108,${level(0)} h14`} stroke={theme.text} strokeWidth={2} /><text x={127} y={level(0) + 5} fontSize={14} fill={theme.text}>0</text></g>}
          {marks.boil && <g><path d={`M108,${level(100)} h14`} stroke={theme.text} strokeWidth={2} /><text x={127} y={level(100) + 5} fontSize={14} fill={theme.text}>100</text></g>}
          {both && [10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => <path key={v} d={`M108,${level(v)} h${v === 50 ? 12 : 7}`} stroke={theme.text2} strokeWidth={1.5} />)}
          {bath !== 'room' && <text x={76} y={181} textAnchor="end" fontSize={11} fill={theme.muted}>{bath === 'ice' ? 'melting ice' : 'boiling water'}</text>}
        </svg>
        <div className="xp-controls" style={{ justifyContent: 'center' }}>
          <button className="btn" aria-pressed={bath === 'ice'} onClick={() => setBath('ice')}>Melting ice</button>
          <button className="btn" aria-pressed={bath === 'boil'} onClick={() => setBath('boil')}>Boiling water</button>
          <button className="btn primary" disabled={bath === 'room' || marks[bath]} onClick={() => { if (bath !== 'room') setMarks({ ...marks, [bath]: true }); }}>
            {bath === 'boil' ? 'Mark it 100' : 'Mark it 0'}</button>
        </div>
      </Figure>
      <Goal done={both}>Mark your thermometer at both ends.</Goal>
    </>
  );
}

// ---- three tubes in one tub

/** Tubs from melting ice to boiling, for the curves. */
const TUBS = Array.from({ length: 101 }, (_, i) => i);

function Tub({ T }: { T: number }) {
  const theme = useTheme(), color = liquidColor(theme);
  return (
    <svg viewBox="0 0 300 206" width="100%" style={{ display: 'block', maxWidth: 420, margin: '0 auto' }} role="img"
      aria-label={LIQUIDS.map((l) => `${l} reads ${reading(l, T).toFixed(0)}`).join(', ')}>
      <path d="M8,150 V200 H292 V150" fill={theme.series[0]} fillOpacity={0.15} stroke={theme.axis} strokeWidth={2} />
      {LIQUIDS.map((l, i) => {
        const x = 50 + i * 95, y = level(Math.max(-4, reading(l, T)));
        return (
          <g key={l}>
            <rect x={x - 6} y={8} width={12} height={156} rx={6} fill={theme.surface2} stroke={theme.axis} strokeWidth={1.5} />
            <circle cx={x} cy={170} r={12} fill={color[l]} />
            <rect x={x - 3} y={y} width={6} height={166 - y} fill={color[l]} />
            {[0, 50, 100].map((v) => <g key={v}><path d={`M${x + 7},${level(v)} h6`} stroke={theme.muted} /><text x={x + 16} y={level(v) + 4} fontSize={10} fill={theme.muted}>{v}</text></g>)}
            <text x={x} y={196} textAnchor="middle" fontSize={12} fill={theme.text2}>{l}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function SameTub() {
  const theme = useTheme(), color = liquidColor(theme);
  const [T, setT] = useState(20);
  const [trust, setTrust] = useState<Liquid>('mercury');
  const [tried, setTried] = useState<Liquid[]>([]);
  return (
    <>
      <Figure wide caption={<>In this tub the mercury reads <b className="num">{reading('mercury', T).toFixed(0)}</b>, the alcohol <b className="num">{reading('alcohol', T).toFixed(0)}</b> and
        the water <b className="num">{(Math.round(reading('water', T)) || 0).toFixed(0)}</b>. The plot shows all three against the one you trust, which is always a straight line.</>}>
        <div className="xp-fig-grid">
          <div>
            <h3 className="xp-panel-title">One tub, three thermometers</h3>
            <Tub T={T} />
            <label className="xp-controls" style={{ flexWrap: 'nowrap' }}>
              <span>ice</span>
              <input type="range" aria-label="Warm the tub" aria-valuetext={`mercury reads ${T.toFixed(0)}`} min={0} max={100} step={0.5} value={T} onChange={(e) => setT(Number(e.target.value))}
                style={{ flex: 1, minWidth: 0, height: 32, accentColor: 'var(--accent)' }} />
              <span>boiling</span>
            </label>
          </div>
          <div>
            <h3 className="xp-panel-title">If you trust the {trust}</h3>
            <Plot xr={[trust === 'water' ? -2 : 0, 100]} yr={[0, 100]} xLabel={`what the ${trust} reads`} yLabel="what each reads" label={`All three thermometers against the ${trust} one`} deps={[T, trust]}
              draw={({ ctx, dots, line, x, y }) => {
                const at = reading(trust, T);
                ctx.strokeStyle = theme.axis; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(x(at), y(0)); ctx.lineTo(x(at), y(100)); ctx.stroke(); ctx.setLineDash([]);
                for (const l of LIQUIDS) line(TUBS.map((t) => [reading(trust, t), reading(l, t)]), color[l], { width: l === trust ? 3.5 : 2 });
                for (const l of LIQUIDS) dots([[at, reading(l, T)]], color[l], { r: 5, alpha: 1 });
              }} />
            <Key items={LIQUIDS.map((l) => ({ label: l, color: color[l], line: true }))} />
            <div className="xp-controls">
              <span>Trust the</span>
              {LIQUIDS.map((l) => <button key={l} className="btn small" aria-pressed={trust === l} onClick={() => { setTrust(l); setTried([...new Set([...tried, trust, l])]); }}>{l}</button>)}
            </div>
          </div>
        </div>
      </Figure>
      <Goal done={tried.length === 3} hint="Use the buttons under the plot.">Trust each of the three in turn, and see what it says about the other two.</Goal>
    </>
  );
}

export function NearIce() {
  const theme = useTheme(), color = liquidColor(theme);
  const [T, setT] = useState(0);
  const r = reading('water', T);
  return (
    <>
      <Figure caption={<>The tub starts as ice water and slowly warms. The water thermometer reads <b className="num">{r.toFixed(1).replace('-0.0', '0.0').replace('-', '−')}</b>. A hand that was in the ice water
        says: <b>{T < 1 ? 'the same' : 'warmer'}</b>.</>}>
        <h3 className="xp-panel-title">The water thermometer, just above ice</h3>
        <Plot height={190} xr={[0, 15]} yr={[-1, 2]} xLabel="what the mercury reads" yLabel="water reads" label="The water thermometer falls and then rises as the tub warms from ice" deps={[T]}
          draw={({ curve, dots }) => {
            curve(() => 0, 0, 15, theme.axis, { dash: true, width: 1 });
            curve((t) => reading('water', t), 0, 15, color.water);
            dots([[T, r]], color.water, { r: 6, alpha: 1 });
          }} />
        <label className="xp-controls" style={{ flexWrap: 'nowrap' }}>
          <span>ice water</span>
          <input type="range" aria-label="Warm the tub a little" aria-valuetext={`water reads ${r.toFixed(1)}`} min={0} max={15} step={0.1} value={T} onChange={(e) => setT(Number(e.target.value))}
            style={{ flex: 1, minWidth: 0, height: 32, accentColor: 'var(--accent)' }} />
          <span>warmer</span>
        </label>
      </Figure>
      <Goal done={T > 10 && Math.abs(r) < 0.06} hint="Warm the tub well past the lowest point.">Find a tub that is plainly warmer than ice water, but that this thermometer calls 0.</Goal>
    </>
  );
}
