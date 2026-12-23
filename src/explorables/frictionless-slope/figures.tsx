// The figures after the reader's own runs: smoothing the board, the steps from runs to law, the objections, and the sandbox.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { hashFor, writeHash } from '../../ui/urlState';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import {
  averages, BOARD, excess, FIRST, GRIP_HEIGHT, gripNeeded, gripTime, lawDistance, lawTime, mean, PARTS, runs, SMOOTH, smoothed, UNTRIED,
  type Run,
} from './model';
import { Key, Plot } from './Plot';
import { Board } from './Rolling';
import { lawColor, PAGE, runColor, sharedSettings, type Box } from './settings';

const DISTANCES = PARTS.map((p) => p * BOARD);
const LEVELS = [0.001, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04];
const pct = (v: number) => `${Math.abs(100 * v).toFixed(1)}% ${v >= 0 ? 'longer' : 'shorter'}`;

export function Smoothing() {
  const [rough, setRough] = useState(SMOOTH.start);
  const here = useMemo(() => runs({ ...SMOOTH, rough }, DISTANCES, 8, 4), [rough]);
  const whole = useMemo(() => runs({ ...SMOOTH, rough }, [BOARD], SMOOTH.n, SMOOTH.seed), [rough]);
  const others = useMemo(() => LEVELS.flatMap((c) => runs({ ...SMOOTH, rough: c }, [BOARD], 8, 4).map((r): [number, number] => [c * 100, r.t])), []);
  const off = excess(rough), law = lawTime(BOARD, SMOOTH.height);
  return (
    <>
      <Figure wide caption={<>The roughness is <Scrub label="roughness" value={rough * 100} onChange={(v) => setRough(v / 100)} min={SMOOTH.min * 100} max={SMOOTH.max * 100} step={0.1} unit="%" />.
        The slider stops at {SMOOTH.min * 100}%. Over {SMOOTH.n} runs down the whole board, the average time is <b className="num">{pct(off)}</b>{' '}
        than the ideal.</>}>
        <div className="xp-fig-grid">
          <div>
            <h3 className="xp-panel-title">Runs on this board</h3>
            <Plot xr={[0, 6]} yr={[0, 13]} xLabel="time (seconds)" yLabel="distance (cubits)" label="Runs on this board beside the ideal curve" deps={[here]}
              draw={({ dots, curve, theme }) => {
                curve((t) => lawDistance(t, SMOOTH.height), 0, 6, lawColor(theme), { dash: true });
                dots(here.map((r) => [r.t, r.d]), runColor(theme));
              }} />
          </div>
          <div>
            <h3 className="xp-panel-title">The whole board, at every roughness</h3>
            <Plot xr={[0, 4.2]} yr={[3, 6]} xLabel="roughness (%)" yLabel="time (seconds)" label="Time down the whole board, falling toward the ideal as roughness falls" deps={[whole, others, rough]}
              draw={({ dots, curve, theme }) => {
                curve(() => law, 0, 4.2, lawColor(theme), { dash: true });
                dots(others, runColor(theme), { alpha: 0.3 });
                dots(whole.map((r) => [rough * 100, r.t]), runColor(theme), { alpha: 0.8 });
                dots([[0, law]], lawColor(theme), { r: 6, ring: true });
              }} />
          </div>
        </div>
        <Key items={[{ label: 'runs', kind: 'run' }, { label: 'the ideal: nothing holds the ball back', kind: 'law', line: true }]} />
      </Figure>
      <Goal done={Math.abs(off) < 0.02} hint="Tap the roughness in the figure's caption, and bring it down.">Get the average within 2% of the ideal.</Goal>
    </>
  );
}

const STEPS: { name: string; set: ReactNode }[] = [
  { name: 'Every run', set: <>Already set aside: the sound of the ball, the feel of the board, who was watching. What is left is a distance and a time.</> },
  { name: 'Averages', set: <>Set aside: the differences between one run and the next.</> },
  { name: 'Smoothed', set: <>Set aside: the roughness of this board. Each average is moved to where it would be if nothing held the ball back.</> },
  { name: 'A curve', set: <>Set aside: which distances anyone timed. The curve passes through places where no ball was ever stopped.</> },
  { name: 'The law', set: <>Set aside: this ball, this board, this slope, this day. What is left is a shape: distance grows as the square of the time.</> },
];

export function Ladder() {
  const [step, setStep] = useState(0);
  const all = useMemo(() => runs(FIRST, DISTANCES, 10, 3), []);
  const avg = useMemo(() => averages(all, DISTANCES), [all]);
  const smooth = useMemo(() => avg.map((r) => smoothed(r, FIRST.height, FIRST.rough)), [avg]);
  const xy = (rs: Run[]) => rs.map((r): [number, number] => [r.t, r.d]);
  return (
    <>
      <Figure caption={<><b>{STEPS[step].name}.</b> {STEPS[step].set}</>}>
        <h3 className="xp-panel-title">From the runs to the law, step {step + 1} of {STEPS.length}</h3>
        <Plot xr={[0, 7]} yr={[0, 13]} bare={step === 4} xLabel={step === 4 ? 'time' : 'time (seconds)'} yLabel={step === 4 ? 'distance' : 'distance (cubits)'}
          label={`Distance against time: ${STEPS[step].name}`} deps={[step]} draw={({ dots, curve, theme }) => {
            if (step >= 3) curve((t) => lawDistance(t, FIRST.height), 0, 7, lawColor(theme), { width: 3 });
            if (step === 0) dots(xy(all), runColor(theme));
            if (step === 1) dots(xy(avg), runColor(theme), { r: 6, alpha: 0.95 });
            if (step === 2) dots(xy(smooth), lawColor(theme), { r: 6, ring: true });
          }} />
        <Key items={[step < 2 ? { label: step === 0 ? 'runs' : 'averages of runs', kind: 'run' } : { label: 'the ideal', kind: 'law', line: step > 2 }]} />
        <div className="xp-controls">
          <button className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Step back</button>
          <button className="btn" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>Next step →</button>
        </div>
      </Figure>
      <Goal done={step === STEPS.length - 1}>Climb all the way to the law. Then step back down, and watch what returns.</Goal>
    </>
  );
}

export function Untried() {
  const [height, setHeight] = useState(4);
  const [tried, setTried] = useState<Record<number, Run[]>>({});
  const at = (h: number) => runs({ height: h, rough: UNTRIED.rough, timing: UNTRIED.timing }, [BOARD], UNTRIED.n, Math.round(h * 10));
  const known = useMemo(() => UNTRIED.known.flatMap((h) => at(h).map((r): [number, number] => [h, r.t])), []);
  const mine = tried[height], says = lawTime(BOARD, height);
  const seen = UNTRIED.known.includes(height);
  return (
    <>
      <Figure caption={<>Raise the end by <Scrub label="height of the raised end" value={height} onChange={setHeight} min={1} max={6} step={0.5} unit=" cubits" />. The law
        says <b className="num">{says.toFixed(2)} seconds</b>.{mine && <> Ten runs average <b className="num">{mean(mine.map((r) => r.t)).toFixed(2)} seconds</b>.</>}</>}>
        <h3 className="xp-panel-title">Time down the whole board, by steepness</h3>
        <Plot xr={[0.5, 6.3]} yr={[0, 6]} xLabel="height of the raised end (cubits)" yLabel="time (seconds)" label="Time down the board against the height of its raised end: the law and the runs"
          deps={[known, tried, height]} draw={({ ctx, dots, curve, theme, x, y }) => {
            ctx.strokeStyle = theme.axis; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(x(height), y(0)); ctx.lineTo(x(height), y(6)); ctx.stroke(); ctx.setLineDash([]);
            curve((h) => lawTime(BOARD, h), 0.6, 6.3, lawColor(theme));
            dots([[height, says]], lawColor(theme), { r: 8, ring: true });
            dots(known, runColor(theme));
            for (const [h, rs] of Object.entries(tried)) dots(rs.map((r) => [Number(h), r.t]), runColor(theme));
          }} />
        <Key items={[{ label: 'runs', kind: 'run' }, { label: 'what the law says', kind: 'law', line: true }]} />
        <div className="xp-controls">
          <button className="btn" disabled={seen || !!mine} onClick={() => setTried({ ...tried, [height]: at(height) })}>Roll ten balls at {height} cubits</button>
        </div>
      </Figure>
      <Goal done={Object.keys(tried).length > 0}>Try the law on a slope nobody has rolled yet.</Goal>
    </>
  );
}

export function Grip() {
  const [grip, setGrip] = useState(8);
  const need = gripNeeded(GRIP_HEIGHT) * 100, t = gripTime(GRIP_HEIGHT, grip / 100), roll = lawTime(BOARD, GRIP_HEIGHT);
  return (
    <>
      <Figure caption={<>The end is raised by {GRIP_HEIGHT} cubits, and nothing holds the ball back. The surface's grip is <Scrub label="grip" value={grip} onChange={setGrip} min={0} max={10} step={0.1} unit="%" />.{' '}
        {grip >= need ? <>That is enough to turn the ball: it <b>rolls</b>, and arrives after <b className="num">{t.toFixed(2)} seconds</b>.</>
          : grip > 0 ? <>Turning the ball fully takes about {Math.round(need)}% on this slope, so it <b>slips</b>, and arrives after <b className="num">{t.toFixed(2)} seconds</b>.</>
            : <>Nothing turns the ball: it <b>slides</b> without rolling, and arrives after <b className="num">{t.toFixed(2)} seconds</b>, {Math.round(100 * (1 - t / roll))}% sooner than the ball that rolls.</>}</>}>
        <h3 className="xp-panel-title">Two kinds of "no friction"</h3>
        <Plot xr={[0, 10]} yr={[2.4, 3.8]} xLabel="grip (%)" yLabel="time (seconds)" label="Time down the board against grip: flat while the ball rolls, shorter once it slips" deps={[grip]}
          draw={({ ctx, dots, curve, theme, x, y }) => {
            curve((g) => gripTime(GRIP_HEIGHT, g / 100), 0, 10, lawColor(theme));
            dots([[grip, t]], lawColor(theme), { r: 6, alpha: 1 });
            ctx.fillStyle = theme.text2; ctx.font = '13px system-ui, sans-serif'; ctx.textBaseline = 'alphabetic';
            ctx.textAlign = 'center'; ctx.fillText('rolls', x(7.5), y(roll) - 10);
            ctx.textAlign = 'left'; ctx.fillText('slips', x(2.7), y(gripTime(GRIP_HEIGHT, 0.027)) + 18);
          }} />
      </Figure>
      <Goal done={grip === 0}>Take away all the grip.</Goal>
    </>
  );
}

const VIEWS: { name: string; says: string; best: string; hard: string }[] = [
  { name: 'Something real that friction hides', says: 'The law was true of the slope all along. Smoothing the board uncovers it.',
    best: 'It told you the time on a slope nobody had tried. It is hard to see how it could if it had nothing to do with how the world is.',
    hard: 'Which law? With no resistance the ball rolls; with no grip it slides. If friction hides one thing, why are there two?' },
  { name: 'A limit that real slopes approach', says: 'No slope obeys the law, but smoother ones come as close as you like.',
    best: 'You watched it happen, and could say how far off each board was.',
    hard: 'Everything you saw was a rough board and a shaky hand. What makes the place they point to more than a mark on your page?' },
  { name: 'A tool people made for predicting', says: 'The law is something we built from runs like yours, and it is good because it works.',
    best: 'You built it: you can name what was set aside at every step, and it is always checked by somebody looking.',
    hard: 'Many tools could have been built. Why does this one work, and on slopes it was never fitted to?' },
];

export function Stand() {
  const [k, setK] = useState<number | null>(null);
  return (
    <div className="xp-predict" role="group" aria-label="What is the law about?">
      <div className="xp-predict-q">So what is the law about?</div>
      <div className="xp-predict-opts">
        {VIEWS.map((v, i) => <button key={v.name} className="btn" aria-pressed={k === i} style={k === i ? { borderColor: 'var(--accent)', boxShadow: 'inset 0 0 0 1px var(--accent)' } : undefined} onClick={() => setK(i)}>{v.name}</button>)}
      </div>
      <div className="xp-predict-a" aria-live="polite">
        {k === null ? <span className="muted">None of these is marked right. Try each one.</span> : <>
          <p>{VIEWS[k].says}</p>
          <p><b>For it:</b> {VIEWS[k].best}</p>
          <p style={{ marginBottom: 0 }}><b>Harder to answer:</b> {VIEWS[k].hard}</p></>}
      </div>
    </div>
  );
}

export function Sandbox() {
  const [box, setBox] = useState<Box>(() => sharedSettings() ?? { ...FIRST, n: 10 });
  const [seed, setSeed] = useState(1);
  const [copied, setCopied] = useState(false);
  const touched = useRef(false);
  const set = (k: keyof Box) => (v: number) => { touched.current = true; setCopied(false); setBox((b) => ({ ...b, [k]: v })); };
  useEffect(() => (touched.current ? writeHash(PAGE, box) : undefined), [box]);
  const rs = useMemo(() => runs(box, DISTANCES, box.n, seed), [box, seed]);
  const end = Math.ceil(lawTime(BOARD, box.height) * 1.6);
  const off = mean(rs.filter((r) => r.d === BOARD).map((r) => r.t)) / lawTime(BOARD, box.height) - 1;
  const share = () => {
    const url = `${location.href.split('#')[0]}${hashFor(PAGE, box)}`;
    void navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {});
  };
  return (
    <Figure wide caption={<>Raise the end by <Scrub label="height" value={box.height} onChange={set('height')} min={1} max={6} step={0.5} unit=" cubits" />, with
      roughness <Scrub label="roughness" value={box.rough * 100} onChange={(v) => set('rough')(v / 100)} min={0} max={4} step={0.1} unit="%" /> and timing errors of
      about <Scrub label="timing error" value={box.timing} onChange={set('timing')} min={0} max={0.5} step={0.05} unit=" s" />. Roll <Scrub label="runs at each distance" value={box.n} onChange={set('n')} min={1} max={50} step={1} />{' '}
      balls over each distance. Down the whole board they take <b className="num">{pct(off)}</b> than the ideal on average. Here, unlike on any real board, the roughness can be 0.</>}>
      <div className="xp-fig-grid">
        <div>
          <h3 className="xp-panel-title">The board</h3>
          <Board height={box.height} d={0} stop={BOARD} />
        </div>
        <div>
          <h3 className="xp-panel-title">Runs and law</h3>
          <Plot xr={[0, end]} yr={[0, 13]} xLabel="time (seconds)" yLabel="distance (cubits)" label="Your runs beside the law" deps={[rs]} draw={({ dots, curve, theme }) => {
            curve((t) => lawDistance(t, box.height), 0, end, lawColor(theme));
            dots(rs.map((r) => [r.t, r.d]), runColor(theme));
          }} />
          <Key items={[{ label: 'runs', kind: 'run' }, { label: 'the law', kind: 'law', line: true }]} />
        </div>
      </div>
      <div className="xp-controls">
        <button className="btn" onClick={() => setSeed(seed + 1)}>Roll again</button>
        <button className="btn" onClick={share}>{copied ? 'Link copied' : 'Copy a link to this'}</button>
      </div>
    </Figure>
  );
}
