// Galileo's board, timed by the reader's own hand: hold the button and water runs into a glass, as in his experiment.

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { Figure, Goal, HoldButton } from '../../ui/widgets';
import { BOARD, FIRST, PARTS, rollTime, runs, type Run } from './model';
import { Plot } from '../../ui/SmallPlot';
import { RunKey } from './RunKey';
import { mineColor, runColor } from './settings';

const NAMES: Record<number, string> = { 0.25: 'a quarter', 0.5: 'half', 0.75: 'three quarters', 1: 'the whole' };
const UNIT = 29, X0 = 24;
/** Seconds between "Let go" and the ball moving, so that starting the water is part of the timing. */
const WAIT = 1;

/** The board to scale, with a ball `d` cubits down it and a stop at `stop`. */
export function Board({ height, d, stop }: { height: number; d: number; stop: number }) {
  const theme = useTheme();
  const BASE = Math.max(92, height * UNIT + 24);
  const angle = Math.asin(height / BOARD), L = BOARD * UNIT, x1 = X0 + L * Math.cos(angle), y0 = BASE - height * UNIT;
  const at = (s: number) => [X0 + s * UNIT * Math.cos(angle), y0 + s * UNIT * Math.sin(angle)];
  const [bx, by] = at(d), [sx, sy] = at(stop);
  const turn = (d * UNIT) / 7;
  return (
    <svg viewBox={`0 0 400 ${BASE + 6}`} width="100%" style={{ display: 'block' }} role="img" aria-label={`A board raised ${height} cubits at one end, with a ball ${d.toFixed(1)} cubits down it`}>
      <path d={`M8,${BASE + 1} H392`} stroke={theme.axis} />
      <path d={`M${X0},${y0} V${BASE}`} stroke={theme.axis} strokeWidth={5} />
      <path d={`M${X0},${y0} L${x1},${BASE}`} stroke={theme.text2} strokeWidth={4} strokeLinecap="round" />
      {stop < BOARD && <path d={`M${sx + 7},${sy - 14} V${sy}`} stroke={theme.text2} strokeWidth={3} />}
      <g transform={`translate(${bx + 7 * Math.sin(angle)},${by - 9})`}>
        <circle r={7} fill={runColor(theme)} />
        <path d={`M0,0 L${6 * Math.cos(turn)},${6 * Math.sin(turn)}`} stroke={theme.surface} strokeWidth={2} />
      </g>
    </svg>
  );
}

function Glass({ seconds }: { seconds: number }) {
  const theme = useTheme(), level = Math.min(58, seconds * 7.5);
  return (
    <svg viewBox="0 0 60 72" width={60} style={{ flex: 'none' }} role="img" aria-label={`A glass holding ${seconds.toFixed(1)} seconds of water`}>
      <rect x={12} y={66 - level} width={36} height={level} fill={theme.series[0]} opacity={0.45} />
      <path d="M10,6 V68 H50 V6" fill="none" stroke={theme.axis} strokeWidth={3} />
    </svg>
  );
}

const helpers = runs(FIRST, PARTS.map((p) => p * BOARD), 10, 3);

export function Rolling() {
  const box = useRef<HTMLDivElement>(null), visible = useVisible(box);
  const [part, setPart] = useState(1);
  const [mine, setMine] = useState<Run[]>([]);
  const [helped, setHelped] = useState(false);
  const [note, setNote] = useState('');
  // Seconds since "Let go" (null: the ball is waiting), and the water: when it was turned on, and how much has run
  const [clock, setClock] = useState<number | null>(null);
  const [water, setWater] = useState(0);
  const run = useRef<{ from: number; on: number | null }>({ from: 0, on: null });

  const stop = part * BOARD, takes = rollTime(stop, FIRST.height, FIRST.rough);
  const rolled = clock === null ? 0 : Math.max(0, clock - WAIT);
  const d = Math.min(stop, stop * (rolled / takes) ** 2);
  const going = clock !== null;

  useEffect(() => {
    if (!going || !visible) return;
    let raf = 0;
    const loop = () => {
      const now = performance.now(), r = run.current;
      if (now - r.from > 1000 * (WAIT + takes + 4)) {
        r.on = null; setClock(null); setNote('The ball arrived a while ago. Let go of the water button when it does.');
        return;
      }
      setClock((now - r.from) / 1000);
      if (r.on !== null) setWater((now - r.on) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [going, visible, takes]);

  const letGo = () => { run.current = { from: performance.now(), on: null }; setClock(0); setWater(0); setNote(''); };
  const hold = (down: boolean) => {
    const now = performance.now(), r = run.current;
    if (down) { if (going) { r.on = now; setWater(0); } else setNote('Let the ball go first, then catch the water while it rolls.'); return; }
    if (r.on === null || !going) return;
    const t = (now - r.on) / 1000, end = (now - r.from) / 1000;
    r.on = null;
    if (end < WAIT + takes * 0.8) { setNote('You stopped the water before the ball arrived. Hold until it reaches the stop.'); setClock(null); return; }
    setWater(t); setMine((m) => [...m, { d: stop, t }]); setClock(null);
    setNote(`You caught ${t.toFixed(2)} seconds of water.`);
  };
  const best = (p: number) => { const v = mine.filter((r) => r.d === p * BOARD).map((r) => r.t); return v.length ? v.reduce((a, b) => a + b) / v.length : null; };
  const whole = best(1), quarter = best(0.25);
  return (
    <>
      <Figure wide caption={<>One end of the board is raised one cubit. The ball starts a moment after you let it go. Hold the water button from when it starts to when it
        reaches the stop.{helped && <> The orange dots are simulated: ten more people timing each distance, each with their own small errors.</>}</>}>
        <div ref={box} className="xp-fig-grid">
          <div>
            <h3 className="xp-panel-title">The board</h3>
            <div className="xp-controls" style={{ marginTop: 0, marginBottom: 6 }}>
              <span>Roll it</span>
              {PARTS.map((p) => <button key={p} className="btn small" aria-pressed={p === part} disabled={going} onClick={() => { setPart(p); setNote(''); }}>{NAMES[p]}</button>)}
              <span>of the board</span>
            </div>
            <Board height={FIRST.height} d={d} stop={stop} />
            <div className="xp-controls">
              <Glass seconds={water} />
              <button className="btn" onClick={letGo} disabled={going}>Let the ball go</button>
              <HoldButton onHold={hold}>Hold for water</HoldButton>
            </div>
            <p className="xp-readout" aria-live="polite" style={{ minHeight: '1.5em', margin: '6px 0 0' }}>{note}</p>
          </div>
          <div>
            <h3 className="xp-panel-title">Times</h3>
            <Plot xr={[0, 7]} yr={[0, 13]} xLabel="time (seconds)" yLabel="distance (cubits)" label="Distance rolled against time taken, for each run"
              deps={[mine, helped]} draw={({ dots, theme }) => {
                if (helped) dots(helpers.map((r) => [r.t, r.d]), runColor(theme));
                dots(mine.map((r) => [r.t, r.d]), mineColor(theme), { r: 5.5, alpha: 0.9 });
              }} />
            <RunKey items={[{ label: 'your runs', kind: 'mine' }, ...(helped ? [{ label: 'other people\'s runs', kind: 'run' as const }] : [])]} />
            <div className="xp-controls"><button className="btn small" onClick={() => setHelped(!helped)}>{helped ? 'Send the others home' : 'Ask ten others to time it too'}</button></div>
          </div>
        </div>
      </Figure>
      <Goal done={whole !== null && quarter !== null} hint="Pick the distance in the board panel, let the ball go, and hold the water button until it reaches the stop.">
        Time the whole board, and a quarter of it.
      </Goal>
      {whole !== null && quarter !== null && (
        <p>By your hand, a quarter of the board takes <b className="num">{(quarter / whole).toFixed(2)}</b> of the time of the whole.</p>
      )}
    </>
  );
}
