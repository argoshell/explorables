// Bumps that are dents, a car in fog, a ball to catch by keeping it rising steadily, and two fielders side by side.

import { useEffect, useRef, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { ShareButton } from '../../ui/ShareButton';
import { Key, Plot } from '../../ui/SmallPlot';
import { useTheme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, HoldButton, Scrub } from '../../ui/widgets';
import { ball, bell, EXPECT, EXPECT_SD, FIELD, flight, HAND_REACH, HAND_SPEED, image, lands, looks, looksSd, PAGE, PITCHES, play, rate, REACH, SLOW, STEP, TRUE, type Hit } from './model';

const UP = [1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0];
export function Bumps() {
  const [turned, setTurned] = useState(false), [used, setUsed] = useState(false);
  // A picture of gray shading, so it keeps its own grays in light and dark
  return (
    <>
      <Figure caption={<>Some of these look like bumps, and some like dents. Turn the picture around, and watch one of them.</>}>
        <h3 className="xp-panel-title">Bumps and dents</h3>
        <div style={{ overflow: 'hidden' }}>
        <svg viewBox="0 0 400 210" width="100%" style={{ display: 'block', maxWidth: 520, margin: '0 auto', transform: turned ? 'rotate(180deg)' : undefined, transition: 'transform 0.9s' }} role="img" aria-label="Twelve gray discs. Those that are lighter at the top look like bumps, the others like dents.">
          <defs>{[0, 1].map((k) => <linearGradient key={k} id={`cb-shade-${k}`} x1="0" y1={k ? 0 : 1} x2="0" y2={k ? 1 : 0}><stop offset="0" stopColor="rgb(238 238 238)" /><stop offset="1" stopColor="rgb(70 70 70)" /></linearGradient>)}</defs>
          <rect width={400} height={210} rx={8} fill="rgb(150 150 150)" />
          {UP.map((k, i) => <circle key={i} cx={65 + (i % 4) * 90} cy={42 + Math.floor(i / 4) * 63} r={24} fill={`url(#cb-shade-${k})`} />)}
        </svg>
        </div>
        <div className="xp-controls"><button className="btn" onClick={() => { setTurned(!turned); setUsed(true); }}>Turn it around</button></div>
      </Figure>
      <Goal done={used}>Turn a bump into a dent.</Goal>
    </>
  );
}

export function Fog() {
  const theme = useTheme(), [eyes, setEyes] = useState(3), seen = looks(eyes);
  return (
    <>
      <Figure caption={<>A car is 20 meters ahead. You expect cars to be about 40 meters ahead. Your eyes are good to within <Scrub label="error of the eyes in meters" value={eyes} onChange={setEyes} min={1} max={30} step={1} unit=" m" />, more in fog. So the
        car looks <b className="num">{seen.toFixed(0)}</b> meters away.</>}>
        <h3 className="xp-panel-title">How far away does the car look?</h3>
        <Plot xr={[0, 80]} yr={[0, 0.15]} bare xLabel="distance (0 to 80 meters)" yLabel="how likely it seems" label={`The car looks ${seen.toFixed(0)} meters away`} deps={[eyes]}
          draw={({ curve, line }) => {
            curve((x) => bell(x, EXPECT, EXPECT_SD), 0, 80, theme.series[0]); curve((x) => Math.min(0.15, bell(x, TRUE, eyes)), 0, 80, theme.series[1]); curve((x) => Math.min(0.15, bell(x, seen, looksSd(eyes))), 0, 80, theme.series[2], { width: 3 });
            line([[TRUE, 0], [TRUE, 0.15]], theme.muted, { dash: true, width: 1 });
          }} />
        <Key items={[{ label: 'what you expect', color: theme.series[0], line: true }, { label: 'what your eyes say', color: theme.series[1], line: true }, { label: 'what you see', color: theme.series[2], line: true }, { label: 'where it is', color: theme.muted, line: true }]} />
      </Figure>
      <Goal done={seen > 35}>Make the fog so thick that the car looks more than 35 meters away.</Goal>
    </>
  );
}

const X = (m: number) => 14 + m * 4.4, Y = (m: number) => 118 - m * 3.1;

export function ByHand() {
  const theme = useTheme(), box = useRef<HTMLDivElement>(null), visible = useVisible(box);
  const [k, setK] = useState(0), [t, setT] = useState<number | null>(null), [x, setX] = useState(PITCHES[0].start), [show, setShow] = useState(false), [won, setWon] = useState(false);
  const dir = useRef(0), pos = useRef(PITCHES[0].start), peeked = useRef(false), began = useRef(0);
  const h = PITCHES[k], T = flight(h), end = lands(h), on = t !== null && t < T, over = t !== null && t >= T, off = x - end, got = over && Math.abs(off) <= HAND_REACH;
  useEffect(() => {
    if (!on || !visible) return;
    let raf = 0, last = performance.now(), time = began.current;
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)) * SLOW; last = now;
      pos.current += dir.current * HAND_SPEED * dt; setX(pos.current);
      setT((v) => (v === null ? v : Math.min(T, v + dt)));
      time += dt;
      if (time >= T && !peeked.current && Math.abs(pos.current - end) <= HAND_REACH) setWon(true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); began.current = time; };
  }, [on, visible, T, end]);
  const start = () => { const n = t === null ? k : (k + 1) % PITCHES.length; setK(n); pos.current = PITCHES[n].start; dir.current = 0; began.current = 0; peeked.current = show; setX(pos.current); setT(0); };
  const now = t ?? 0, c = rate(h), most = c * T * 1.25, steady = c * now, high = now > 0.05 && !over ? image(h, now, x) : over ? c * T : 0, V = (v: number) => 186 - (Math.min(v, most) / most) * 170, [bx, by] = ball(h, now);
  const gap = on && now > 0.3 ? high / steady - 1 : 0;
  return (
    <>
      <Figure wide caption={<>{t === null ? <>You are the fielder, looking at the ball. The bar rises steadily. Your only job is to keep the ball on the bar.</>
        : over ? <><b>{got ? 'Caught!' : 'Missed'}</b> {got ? <>You were {Math.abs(off).toFixed(1)} meters from the spot, and nobody told you where it was.</> : <>by {Math.abs(off).toFixed(0)} meters. You were too {off > 0 ? 'far back' : 'far in'}.</>}</>
          : <>The ball is <b>{Math.abs(gap) < 0.05 ? 'on the bar' : gap > 0 ? 'above the bar: run back' : 'below the bar: run in'}</b>.</>} The ball flies at half speed. <label style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={show} onChange={(e) => { setShow(e.target.checked); if (e.target.checked) peeked.current = true; }} /> show the field</label></>}>
        <div ref={box} data-gap={gap.toFixed(3)} data-over={over} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: 16 }}>
          <div>
            <h3 className="xp-panel-title">What you see</h3>
            <svg viewBox="0 0 200 200" width="100%" style={{ display: 'block', maxWidth: 270, margin: '0 auto' }} role="img" aria-label={`The ball is ${gap > 0.05 ? 'above' : gap < -0.05 ? 'below' : 'on'} the bar`}>
              <rect x={1} y={1} width={198} height={198} rx={8} fill={theme.surface2} stroke={theme.axis} />
              <path d={`M30,${V(steady)} H170`} stroke={theme.series[0]} strokeWidth={5} strokeLinecap="round" />
              <circle cx={100} cy={V(high)} r={9} fill={theme.series[1]} stroke={theme.surface} strokeWidth={2} />
            </svg>
          </div>
          <div>
            <h3 className="xp-panel-title">The field, from the side</h3>
            <svg viewBox="0 0 400 150" width="100%" style={{ display: 'block' }} role="img" aria-label={show || over ? `You are at ${x.toFixed(0)} meters` : 'Hidden until the ball lands'}>
              <path d="M8,118 H392" stroke={theme.axis} strokeWidth={2} />
              {show || over ? <>
                <polyline points={Array.from({ length: 41 }, (_, i) => ball(h, (i / 40) * now)).map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')} fill="none" stroke={theme.series[1]} strokeWidth={1.5} strokeDasharray="3 3" />
                <circle cx={X(bx)} cy={Y(by)} r={5} fill={theme.series[1]} />
                <path d={`M${X(x)},118 v-14 M${X(x)},108 l-6,-7 M${X(x)},108 l6,-7`} stroke={theme.text} strokeWidth={2.5} strokeLinecap="round" /><circle cx={X(x)} cy={98} r={5} fill={theme.text} />
                <text x={X(x)} y={136} textAnchor="middle" fontSize={12} fill={theme.text2}>you</text>
              </> : <text x={200} y={70} textAnchor="middle" fontSize={13} fill={theme.muted}>hidden until the ball lands</text>}
            </svg>
          </div>
        </div>
        <div className="xp-controls">
          <HoldButton onHold={(d) => { dir.current = d ? -1 : 0; }}>Run in</HoldButton><HoldButton onHold={(d) => { dir.current = d ? 1 : 0; }}>Run back</HoldButton>
          <button className="btn" onClick={start} disabled={on}>{t === null ? 'Hit a ball' : 'Hit another'}</button>
        </div>
      </Figure>
      <Goal done={won} hint="Tap the buttons for short runs, and hold them only when the ball is far from the bar.">Catch a ball without looking at the field.</Goal>
    </>
  );
}

/** The ball's path, and where each fielder runs. */
function Paths({ h }: { h: Hit }) {
  const theme = useTheme(), T = flight(h), a = play(h, 'watches'), b = play(h, 'works it out'), end = lands(h), far = Math.max(end, h.start, ...a, ...b) + 4;
  const hid = Math.min(h.hidden, T), pts = (from: number, to: number) => Array.from({ length: 41 }, (_, i): [number, number] => ball(h, from + ((to - from) * i) / 40));
  return (
    <>
      <Plot height={210} xr={[0, far]} yr={[0, Math.max(16, (h.up ** 2 / 19.62) * 1.08)]} xLabel="meters from the batter" yLabel="height (meters)" label={`The ball lands at ${end.toFixed(0)} meters`} deps={[h]}
        draw={({ line }) => { line(pts(0, hid), theme.series[1]); if (hid < T) line(pts(hid, T), theme.series[1], { dash: true, width: 1 }); }} />
      <Plot height={190} xr={[0, far]} yr={[0, T]} xLabel="meters from the batter" yLabel="time (seconds)" label={`Watching ends at ${a.at(-1)!.toFixed(0)}, working it out at ${b.at(-1)!.toFixed(0)} meters`} deps={[h]}
        draw={({ line, dots }) => {
          const run = (xs: number[]) => xs.filter((_, i) => i % 16 === 0 || i === xs.length - 1).map((x, i, all): [number, number] => [x, i === all.length - 1 ? T : i * 16 * STEP]);
          line(run(b), theme.series[2]); line(run(a), theme.series[0]); dots([[end, T]], theme.series[1], { r: 6, alpha: 1 });
        }} />
      <Key items={[{ label: 'the ball', color: theme.series[1], line: true }, { label: 'the one who watches', color: theme.series[0], line: true }, { label: 'the one who works it out', color: theme.series[2], line: true }]} />
    </>
  );
}
const result = (h: Hit, who: 'watches' | 'works it out') => { const m = Math.abs(play(h, who).at(-1)! - lands(h)); return m <= REACH ? <b>catches it</b> : <><b>misses</b> by {m.toFixed(0)} {m.toFixed(0) === '1' ? 'meter' : 'meters'}</>; };
const good = (h: Hit, who: 'watches' | 'works it out') => Math.abs(play(h, who).at(-1)! - lands(h)) <= REACH;

export function TwoFielders() {
  const [wind, setWind] = useState(0), [hidden, setHidden] = useState(6), [seen, setSeen] = useState({ wind: false, dark: false });
  const hit = (w: number, d: number): Hit => ({ out: 12, up: 20, start: 38, wind: w, hidden: d }), h = hit(wind, hidden);
  const look = (w: number, d: number) => { setWind(w); setHidden(d); const n = hit(w, d); setSeen((s) => ({ wind: s.wind || (good(n, 'watches') && !good(n, 'works it out')), dark: s.dark || (!good(n, 'watches') && !good(n, 'works it out')) })); };
  return (
    <>
      <Figure caption={<>After one second, a wind begins to push the ball, at <Scrub label="wind" value={wind} onChange={(v) => look(v, hidden)} min={-4} max={4} step={0.5} digits={1} /> meters per second faster every second (below 0 is back toward the batter). The ball can be seen for the
        first <Scrub label="seconds in sight" value={hidden} onChange={(v) => look(wind, v)} min={0.5} max={6} step={0.5} digits={1} unit=" s" />. The one who watches {result(h, 'watches')}. The one who works it out {result(h, 'works it out')}.</>}>
        <h3 className="xp-panel-title">One ball and two fielders</h3>
        <Paths h={h} />
      </Figure>
      <Goal done={seen.wind}>Find a wind in which only the one who watches makes the catch.</Goal>
      <Goal done={seen.dark} hint="What does the one who watches depend on?">Now make both of them miss.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'In the head', says: 'The mind is what the brain does. The body and the world send it signals and take its orders.',
    best: 'You can lie still in the dark and still think, dream and remember. Damage to the brain changes the mind as damage to a leg doesn\'t.',
    hard: 'When a fielder catches a ball by keeping it on the bar, which part of the catching was in the head?' },
  made: { name: 'Between us', says: 'Minds are made with other minds. Words, numbers, and the idea of a brain all came from living together.',
    best: 'Science itself needs it: nobody ever found out anything about brains alone.',
    hard: 'A pain is yours, even with nobody near. How could that be between people?' },
  lived: { name: 'In the loop', says: 'The mind is something that a whole living body does with what is around it. The brain is one part of that.',
    best: 'The fielder needs no picture of the field. The running and the looking do together what neither could do alone.',
    hard: 'If the loop goes out through the ball, where does it stop? Is the batter part of your mind?' },
};
export const Stand = () => <BlindSpotQuestion question="Where is your mind?" views={VIEWS} />;

export function OwnField() {
  const [s, set] = useShared(PAGE, FIELD);
  return (
    <Figure caption={<>The ball leaves at <Scrub label="speed outward" value={s.out} onChange={set('out')} min={5} max={18} step={0.5} digits={1} /> meters per second outward and <Scrub label="speed upward" value={s.up} onChange={set('up')} min={12} max={26} step={0.5} digits={1} /> upward. Both fielders
      start <Scrub label="where they start" value={s.start} onChange={set('start')} min={20} max={80} step={1} unit=" m" /> out. The wind adds <Scrub label="wind" value={s.wind} onChange={set('wind')} min={-5} max={5} step={0.5} digits={1} />, and the ball is in sight
      for <Scrub label="seconds in sight" value={s.hidden} onChange={set('hidden')} min={0.5} max={6} step={0.5} digits={1} unit=" s" />. The one who watches {result(s, 'watches')}. The one who works it out {result(s, 'works it out')}.</>}>
      <h3 className="xp-panel-title">Your own hit</h3>
      <Paths h={s} />
      <div className="xp-controls"><ShareButton page={PAGE} state={s} /></div>
    </Figure>
  );
}
