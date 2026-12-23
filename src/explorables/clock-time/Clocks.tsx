// Time as clocks have it: two flashes, two twins, the clocks that flew around the world, the open question and the trip planner.

import { useEffect, useRef, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { Key, Plot } from '../../ui/SmallPlot';
import { useTheme } from '../../ui/theme';
import { hashFor, writeHash } from '../../ui/urlState';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { FLASH, FLIGHTS, PAGE, sharedTrip, timeFor, travelYears, TRIP, type Trip } from './model';

export function Flashes() {
  const theme = useTheme();
  const [v, setV] = useState(0);
  const [seen, setSeen] = useState({ left: false, right: false });
  const change = (n: number) => { setV(n); if (Math.abs(n) > 0.05) setSeen((s) => (n > 0 ? { ...s, right: true } : { ...s, left: true })); };
  const L = timeFor(v, -FLASH, 0), R = timeFor(v, FLASH, 0), x = (t: number) => 200 + t * 15;
  const row = (y: number, name: string, l: number, r: number) => (
    <g>
      <text x={12} y={y - 22} fontSize={13} fill={theme.text2}>{name}</text>
      <path d={`M12,${y} H388`} stroke={theme.axis} />
      <circle cx={x(l)} cy={y - (l === r ? 7 : 0)} r={7} fill={theme.series[1]} /><circle cx={x(r)} cy={y + (l === r ? 7 : 0)} r={7} fill={theme.series[0]} />
    </g>
  );
  return (
    <>
      <Figure caption={<>You fly at <Scrub label="your speed" value={v} onChange={change} min={-0.8} max={0.8} step={0.05} digits={2} /> of the speed of light, to the right (or, below 0, to the left). For
        you, <b>{v === 0 ? 'the flashes come together' : `the ${v > 0 ? 'right' : 'left'} flash comes first, by ${Math.abs(R - L).toFixed(1)} years`}</b>.</>}>
        <h3 className="xp-panel-title">When two far-apart flashes happen</h3>
        <svg viewBox="0 0 400 160" width="100%" style={{ display: 'block' }} role="img" aria-label={`At home both flashes happen at once. For you the left one is at ${L.toFixed(1)} years and the right one at ${R.toFixed(1)}.`}>
          {row(48, 'for someone at home', 0, 0)}{row(120, 'for you', L, R)}
          <text x={388} y={146} textAnchor="end" fontSize={11} fill={theme.muted}>later →</text>
        </svg>
        <Key items={[{ label: `flash ${FLASH} light years to the left`, color: theme.series[1] }, { label: `flash ${FLASH} light years to the right`, color: theme.series[0] }]} />
      </Figure>
      <Goal done={seen.left && seen.right}>Make the left flash come first, and then the right one.</Goal>
    </>
  );
}

/** Two paths through space and time, with a dot for every birthday. */
function Paths({ home, v, height = 280 }: { home: number; v: number; height?: number }) {
  const theme = useTheme(), away = travelYears(home, v), far = (v * home) / 2;
  const at = (own: number): [number, number] => { const t = away ? (own / away) * home : 0; return [t <= home / 2 ? v * t : v * (home - t), t]; };
  const years = (n: number) => Array.from({ length: Math.floor(n + 1e-9) }, (_, i) => i + 1);
  return (
    <>
      <Plot height={height} xr={[-home * 0.05, home * 0.55]} yr={[0, home * 1.03]} xLabel="distance from home (light years)" yLabel="years at home" label={`The twin at home has ${home} birthdays, the traveler ${Math.floor(away)}`} deps={[home, v]}
        draw={({ line, dots }) => {
          line([[0, 0], [0, home]], theme.series[0]); line([[0, 0], [far, home / 2], [0, home]], theme.series[1]);
          dots(years(home).map((y): [number, number] => [0, y]), theme.series[0], { alpha: 1, r: 4 }); dots(years(away).map(at), theme.series[1], { alpha: 1, r: 4 });
        }} />
      <Key items={[{ label: 'birthdays at home', color: theme.series[0] }, { label: 'birthdays while traveling', color: theme.series[1] }]} />
    </>
  );
}

export function Twins() {
  const [v, setV] = useState(0.4);
  const away = travelYears(TRIP, v);
  return (
    <>
      <Figure caption={<>One twin leaves at <Scrub label="the traveler's speed" value={v} onChange={setV} min={0} max={0.98} step={0.01} /> of the speed of light, turns around, and comes home. {TRIP} years have
        passed at home, and <b className="num">{away.toFixed(1)}</b> for the traveler.</>}>
        <h3 className="xp-panel-title">Two twins, from parting to meeting</h3>
        <Paths home={TRIP} v={v} />
      </Figure>
      <Goal done={away <= TRIP / 2}>Bring the traveler home having aged half as much.</Goal>
    </>
  );
}

export function Flights() {
  const theme = useTheme(), x = (n: number) => 110 + ((n + 100) / 420) * 270;
  return (
    <Figure caption={<>Atomic clocks were flown around the world and then compared with clocks that had stayed behind. The bars show one standard deviation either way. A nanosecond is a billionth of a second.</>}>
      <h3 className="xp-panel-title">Time gained by the clocks that flew, in 1971</h3>
      <svg viewBox="0 0 400 150" width="100%" style={{ display: 'block' }} role="img" aria-label={FLIGHTS.map((f) => `${f.way}: predicted ${f.predicted}, measured ${f.measured} nanoseconds`).join('. ')}>
        <path d={`M${x(0)},10 V118`} stroke={theme.axis} strokeDasharray="4 3" />
        {FLIGHTS.map((f, i) => {
          const y = 34 + i * 50;
          return (
            <g key={f.way}>
              <text x={98} y={y + 9} textAnchor="end" fontSize={13} fill={theme.text}>{f.way}</text>
              <path d={`M${x(f.predicted - f.predictedSd)},${y} H${x(f.predicted + f.predictedSd)}`} stroke={theme.series[0]} strokeWidth={3} /><circle cx={x(f.predicted)} cy={y} r={5} fill={theme.series[0]} />
              <path d={`M${x(f.measured - f.measuredSd)},${y + 15} H${x(f.measured + f.measuredSd)}`} stroke={theme.series[1]} strokeWidth={3} /><circle cx={x(f.measured)} cy={y + 15} r={5} fill={theme.series[1]} />
            </g>
          );
        })}
        {[-100, 0, 100, 200, 300].map((n) => <text key={n} x={x(n)} y={132} textAnchor="middle" fontSize={11} fill={theme.muted}>{n}</text>)}
        <text x={380} y={147} textAnchor="end" fontSize={11} fill={theme.muted}>nanoseconds gained</text>
      </svg>
      <Key items={[{ label: 'predicted by relativity', color: theme.series[0] }, { label: 'measured', color: theme.series[1] }]} />
    </Figure>
  );
}

const VIEWS: Voices = {
  found: { name: 'Time itself', says: 'Clocks track something that was there before anyone felt it. The feeling of time passing is what our brains make of it.',
    best: 'The clocks that flew came home disagreeing, by the predicted amount. No one felt it, and it happened all the same.',
    hard: 'The equations contain earlier and later, but no now, and nothing that passes. Is that missing from the world, or only from the equations?' },
  made: { name: 'One change against another', says: 'A clock is something that repeats. Reading it compares one change with another, and that is all measured time is.',
    best: 'It is what every clock does, from water in a glass to an atom. Nothing more is needed to do physics.',
    hard: 'Somebody has to hold the last tick in mind to say that this is another one. What does that, if there are only ticks?' },
  lived: { name: 'The passing that we live', says: 'Passing comes first. We cut it into equal pieces so that we can count and share it.',
    best: 'Every reading of every clock has been made by somebody living through it. Take the passing away and a clock is a pointer in a place.',
    hard: 'The universe had a long history before anyone lived through it. Did nothing pass then?' },
};
export const Stand = () => <BlindSpotQuestion question="So what does a clock measure?" views={VIEWS} />;

export function Planner() {
  const [trip, setTrip] = useState<Trip>(() => sharedTrip() ?? { home: 30, v: 0.9, age: 25 });
  const [copied, setCopied] = useState(false);
  const touched = useRef(false);
  const set = (k: keyof Trip) => (n: number) => { touched.current = true; setCopied(false); setTrip((t) => ({ ...t, [k]: n })); };
  useEffect(() => (touched.current ? writeHash(PAGE, trip) : undefined), [trip]);
  const away = travelYears(trip.home, trip.v);
  const share = () => { void navigator.clipboard?.writeText(`${location.href.split('#')[0]}${hashFor(PAGE, trip)}`).then(() => setCopied(true), () => {}); };
  return (
    <Figure caption={<>Twins of <Scrub label="age at parting" value={trip.age} onChange={set('age')} min={0} max={60} step={1} /> part. One travels for <Scrub label="years at home" value={trip.home} onChange={set('home')} min={1} max={60} step={1} />{' '}
      years of home time at <Scrub label="speed" value={trip.v} onChange={set('v')} min={0} max={0.999} step={0.001} /> of the speed of light. When they meet, the one who stayed
      is <b className="num">{(trip.age + trip.home).toFixed(0)}</b> and the traveler is <b className="num">{(trip.age + away).toFixed(1)}</b>, having turned back <b className="num">{((trip.v * trip.home) / 2).toFixed(1)}</b> light years away.</>}>
      <h3 className="xp-panel-title">Your trip</h3>
      <Paths home={trip.home} v={trip.v} />
      <div className="xp-controls"><button className="btn" onClick={share}>{copied ? 'Link copied' : 'Copy a link to this'}</button></div>
    </Figure>
  );
}
