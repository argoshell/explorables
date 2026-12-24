// What a clock gives you to read: a lamp burns for two hours beside a clock of your choice, and then beside one in a world that runs at another speed.

import { useEffect, useRef, useState } from 'react';
import { useTheme, type Theme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { CLOCKS, LAMP_SHOWN, reads, type ClockId } from './model';

/** Runs from 0 to 1 in so many seconds after start(), and holds still while out of sight. */
function useRun(seconds: number, onEnd: () => void) {
  const box = useRef<HTMLDivElement>(null), visible = useVisible(box), end = useRef(onEnd);
  const [p, setP] = useState<number | null>(null);
  useEffect(() => { end.current = onEnd; });
  const running = p !== null && p < 1;
  useEffect(() => {
    if (!running || !visible) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
      setP((v) => (v === null ? v : Math.min(1, v + dt / seconds)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, visible, seconds]);
  useEffect(() => { if (p === 1) end.current(); }, [p]);
  return { box, p, running, start: () => setP(0), clear: () => setP(null) };
}

const around = (cx: number, cy: number, r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; };

/** One clock, `done` of the way through the lamp's two hours. What has changed since the start is in the accent color. */
function Clock({ id, done, theme }: { id: ClockId; done: number; theme: Theme }) {
  const mark = theme.series[1], n = reads(id, 1) * done;
  if (id === 'candle' || id === 'water') {
    // 15 pixels to the centimeter
    const base = 150, start = id === 'candle' ? 100 : 15, now = id === 'candle' ? start - n * 15 : start + n * 15;
    return (
      <g>
        {id === 'candle' ? <>
          <rect x={255} y={base - now} width={34} height={now} fill={theme.surface} stroke={theme.text2} strokeWidth={1.5} />
          <ellipse cx={272} cy={base - now - 11} rx={4.5} ry={9} fill={theme.series[3]} />
        </> : <>
          <rect x={240} y={base - now} width={64} height={now} fill={theme.series[0]} opacity={0.35} />
          <path d={`M240,35 V${base} H304 V35`} fill="none" stroke={theme.text2} strokeWidth={1.5} />
        </>}
        <path d={`M322,${base - start} H336 M322,${base - now} H336 M329,${base - start} V${base - now}`} stroke={mark} strokeWidth={2.5} />
        <path d={`M215,${base} H350`} stroke={theme.axis} />
      </g>
    );
  }
  const cx = 280, dial = id === 'sundial', cy = dial ? 140 : 88, r = dial ? 105 : 66, from = dial ? -45 : 0, len = dial ? 95 : 40;
  return (
    <g>
      {dial ? <path d={`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Z`} fill={theme.surface} stroke={theme.text2} strokeWidth={1.5} /> : <circle cx={cx} cy={cy} r={r} fill={theme.surface} stroke={theme.text2} strokeWidth={1.5} />}
      {Array.from({ length: dial ? 13 : 12 }, (_, i) => <path key={i} d={`M${around(cx, cy, r - 7, dial ? i * 15 - 90 : i * 30)} L${around(cx, cy, r, dial ? i * 15 - 90 : i * 30)}`} stroke={theme.muted} />)}
      {n > 0 && <path d={`M${cx},${cy} L${around(cx, cy, len, from)} A${len},${len} 0 0 1 ${around(cx, cy, len, from + n)} Z`} fill={mark} opacity={0.3} />}
      {!dial && <path d={`M${cx},${cy} L${around(cx, cy, 57, done * 720)}`} stroke={theme.muted} strokeWidth={1.5} />}
      <path d={`M${cx},${cy} L${around(cx, cy, len, from + n)}`} stroke={theme.text} strokeWidth={dial ? 5 : 4} strokeLinecap="round" />
    </g>
  );
}

function Scene({ id, p }: { id: ClockId; p: number | null }) {
  const theme = useTheme(), on = p !== null && p < 1, c = CLOCKS[id];
  return (
    <svg viewBox="0 0 400 170" width="100%" style={{ display: 'block' }} role="img" aria-label={`A lamp that is ${on ? 'on' : 'off'}, beside ${c.name}. ${p === null ? '' : `So far: ${(reads(id, 1) * p).toFixed(1)} ${c.unit} ${c.of}.`}`}>
      <rect width={400} height={170} rx={6} fill={theme.surface2} />
      {on && <circle cx={95} cy={66} r={46} fill={theme.series[3]} opacity={0.22} />}
      <circle cx={95} cy={66} r={25} fill={on ? theme.series[3] : theme.surface} stroke={theme.text2} strokeWidth={1.5} />
      <path d="M85,91 h20 v12 h-20 z M95,103 V150 M70,150 H120" fill="none" stroke={theme.text2} strokeWidth={1.5} />
      <Clock id={id} done={p ?? 0} theme={theme} />
    </svg>
  );
}

const IDS = Object.keys(CLOCKS) as ClockId[];

export function MeasureIt() {
  const theme = useTheme();
  const [id, setId] = useState<ClockId>('candle');
  const [keep, setKeep] = useState(false);
  const [used, setUsed] = useState<ClockId[]>([]);
  const { box, p, running, start, clear } = useRun(LAMP_SHOWN, () => setUsed((u) => (u.includes(id) ? u : [...u, id])));
  const c = CLOCKS[id], steps = 12, at = p === null ? -1 : Math.floor(p * steps + 1e-9), x = (i: number) => 20 + i * 30;
  return (
    <>
      <Figure caption={p === null ? <>The lamp will be on for a while. Use {c.name} to find out how long.</> : running ? <>The lamp is on.</>
        : <>The lamp was on for <b className="num">{reads(id, 1)} {c.unit}</b> {c.of}. That is what you read.</>}>
        <h3 className="xp-panel-title">How long is the lamp on?</h3>
        <div ref={box}><Scene id={id} p={p} /></div>
        <svg viewBox="0 0 400 34" width="100%" style={{ display: 'block' }} role="img" aria-label={keep ? 'A dot on a line for every ten minutes that has gone' : 'One dot on a line, for now'}>
          <path d="M20,17 H380" stroke={theme.axis} />
          {Array.from({ length: steps + 1 }, (_, i) => (i === at || (keep && i < at)) && <circle key={i} cx={x(i)} cy={17} r={i === at ? 7 : 5} fill={theme.series[1]} opacity={i === at ? 1 : 0.5} />)}
        </svg>
        <div className="xp-controls">
          {IDS.map((k) => <button key={k} className="btn small" aria-pressed={k === id} onClick={() => { setId(k); clear(); }}>{CLOCKS[k].short}</button>)}
          <button className="btn" onClick={start} disabled={running}>{p === null ? 'Light the lamp' : 'Light it again'}</button>
          <label style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} /> keep the moments that have gone</label>
        </div>
      </Figure>
      <Goal done={used.length >= 3}>Measure the lamp with three different clocks.</Goal>
    </>
  );
}

export function FasterWorld() {
  const [speed, setSpeed] = useState(1);
  const [seen, setSeen] = useState({ usual: false, fast: false });
  const { box, p, running, start, clear } = useRun(LAMP_SHOWN / speed, () => setSeen((s) => ({ usual: s.usual || speed === 1, fast: s.fast || speed >= 2 })));
  return (
    <>
      <Figure caption={<>Everything in this world runs <Scrub label="speed of the whole world" value={speed} onChange={(v) => { setSpeed(v); clear(); }} min={0.5} max={4} step={0.5} digits={1} /> times as fast as usual: the lamp,
        the candle, and anyone living there. {p === 1 ? <>The lamp was on for <b className="num">{reads('candle', speed)} centimeters</b> of candle.</> : running ? 'The lamp is on.' : 'Light the lamp.'}</>}>
        <h3 className="xp-panel-title">A world at another speed</h3>
        <div ref={box}><Scene id="candle" p={p} /></div>
        <div className="xp-controls"><button className="btn" onClick={start} disabled={running}>{p === null ? 'Light the lamp' : 'Light it again'}</button></div>
      </Figure>
      <Goal done={seen.usual && seen.fast}>Read the candle at the usual speed, and again at twice that or more.</Goal>
    </>
  );
}
