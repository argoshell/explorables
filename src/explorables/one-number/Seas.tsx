// Twenty seas under one rule, the planet of daisies, and the rule that listens.

import { useMemo, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { ShareButton } from '../../ui/ShareButton';
import { Key, Plot } from '../../ui/SmallPlot';
import { useTheme, withAlpha } from '../../ui/theme';
import { useShared } from '../../ui/useShared';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { BRIGHT, DIM, OWN, PAGE, SEAS, seas, sweep, YEARS, type Outcome } from './model';

function Runs({ out }: { out: Outcome }) {
  const theme = useTheme();
  return (
    <>
      <Plot xr={[0, YEARS]} yr={[0, 110]} xLabel="years" yLabel="fish, in percent of a full sea" label={`${out.empty} of ${SEAS} seas end up empty`} deps={[out]}
        draw={({ line }) => { for (const r of out.runs) line(r.map((y, i): [number, number] => [i, y]), withAlpha(r[YEARS] === 0 ? theme.series[1] : theme.series[0], 0.6), { width: 1.3 }); }} />
      <Key items={[{ label: 'seas that last', color: theme.series[0], line: true }, { label: 'seas that end up empty', color: theme.series[1], line: true }]} />
    </>
  );
}
const Count = ({ out }: { out: Outcome }) => <><b className="num">{out.empty}</b> of {SEAS} seas end up empty, and the catch over the {YEARS} years comes to <b className="num">{out.yearly.toFixed(1)}</b> a year</>;

export function OneAmount() {
  const [take, setTake] = useState(7.5), [safe, setSafe] = useState(false), out = useMemo(() => seas({ kind: 'amount', take, swing: 100, over: 0 }), [take]);
  const set = (v: number) => { setTake(v); if (v >= 6 && seas({ kind: 'amount', take: v, swing: 100, over: 0 }).empty === 0) setSafe(true); };
  return (
    <>
      <Figure caption={<>Every sea starts full, at 100, and every year <Scrub label="catch each year" value={take} onChange={set} min={3} max={9} step={0.5} digits={1} /> is taken out. <Count out={out} />.</>}>
        <h3 className="xp-panel-title">Twenty seas, the same catch every year</h3>
        <Runs out={out} />
      </Figure>
      <Goal done={safe}>Find the largest catch that leaves none of the seas empty.</Goal>
    </>
  );
}

export function Daisies() {
  const theme = useTheme(), planet = useMemo(() => sweep(), []), [sun, setSun] = useState(100), [seen, setSeen] = useState({ cool: false, dead: false }), p = planet[sun - DIM];
  const set = (v: number) => { setSun(v); const q = planet[v - DIM]; setSeen((s) => ({ cool: s.cool || q.bare - q.temp > 25, dead: s.dead || (v > 100 && q.white < 0.05) })); };
  const nb = Math.round(p.black * 200), nw = Math.round(p.white * 200);
  // The planet keeps its own grays, since what matters is how much light each color sends back
  return (
    <>
      <Figure caption={<>The sun shines at <Scrub label="brightness of the sun" value={sun} onChange={set} min={DIM} max={BRIGHT} step={1} unit="%" /> of its usual brightness, and has been getting there slowly. With daisies the planet is at <b className="num">{p.temp.toFixed(0)}</b> °C.
        With none it would be at <b className="num">{p.bare.toFixed(0)}</b> °C.</>}>
        <h3 className="xp-panel-title">A planet of daisies</h3>
        <svg viewBox="0 0 220 210" width="100%" style={{ display: 'block', maxWidth: 240, margin: '0 auto' }} role="img" aria-label={`${Math.round(p.black * 100)} percent black daisies and ${Math.round(p.white * 100)} percent white`}>
          <circle cx={110} cy={105} r={98} fill="rgb(140 140 140)" stroke={theme.axis} strokeWidth={1.5} />
          {Array.from({ length: 200 }, (_, i) => {
            const k = (i * 83) % 200; if (k >= nb && k < 200 - nw) return null;
            const r = 92 * Math.sqrt((i + 0.5) / 200), a = i * 2.39996;
            return <circle key={i} cx={(110 + r * Math.cos(a)).toFixed(1)} cy={(105 + r * Math.sin(a)).toFixed(1)} r={5} fill={k < nb ? 'rgb(25 25 25)' : 'rgb(250 250 250)'} />;
          })}
        </svg>
        <h3 className="xp-panel-title">How warm it is</h3>
        <Plot height={220} xr={[DIM, BRIGHT]} yr={[-15, 75]} xLabel="brightness of the sun (%)" yLabel="temperature (°C)" label={`${p.temp.toFixed(0)} degrees with daisies, ${p.bare.toFixed(0)} without`} deps={[sun]}
          draw={({ line, dots }) => { line(planet.map((q) => [q.sun, q.bare]), theme.muted); line(planet.map((q) => [q.sun, q.temp]), theme.series[2], { width: 2.5 }); dots([[sun, p.temp]], theme.series[2], { r: 6, alpha: 1 }); }} />
        <Key items={[{ label: 'with daisies', color: theme.series[2], line: true }, { label: 'without', color: theme.muted, line: true }]} />
      </Figure>
      <Goal done={seen.cool}>Find a sun under which the daisies keep the planet more than 25 degrees cooler than it would be.</Goal>
      <Goal done={seen.dead}>Then find out how much they can take.</Goal>
    </>
  );
}

export function AShare() {
  const [take, setTake] = useState(5), [over, setOver] = useState(0), [seen, setSeen] = useState({ more: false, wrong: false });
  const out = useMemo(() => seas({ kind: 'share', take, swing: 100, over }), [take, over]);
  const set = (t: number, o: number) => { setTake(t); setOver(o); const q = seas({ kind: 'share', take: t, swing: 100, over: o }); setSeen((s) => ({ more: s.more || (o === 0 && q.empty === 0 && q.yearly > 7), wrong: s.wrong || (o > 0 && q.empty > 0) })); };
  return (
    <>
      <Figure caption={<>Every year the fish are counted, and <Scrub label="percent taken each year" value={take} onChange={(v) => set(v, over)} min={5} max={30} step={1} unit="%" /> of the count is taken. The count is <Scrub label="percent too high" value={over} onChange={(v) => set(take, v)} min={0} max={150} step={10} unit="%" /> too
        high. <Count out={out} />.</>}>
        <h3 className="xp-panel-title">Twenty seas, the same share every year</h3>
        <Runs out={out} />
      </Figure>
      <Goal done={seen.more}>With an honest count, catch more than 7 a year and lose no sea.</Goal>
      <Goal done={seen.wrong} hint="Try a share of 15%.">Now empty some seas by counting wrongly.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'Better managers', says: 'How the sea and the planet work is there to be found out. Measure more, allow for mistakes, make the rules stick, and we can look after them.',
    best: 'It has worked. Many fish stocks that are watched and managed with care are growing, and the ozone layer is healing.',
    hard: 'Who decides what the planet is being managed for? And what else is there that nobody has thought to measure?' },
  made: { name: 'Power, not ideas', says: 'The rules were made by people, and mostly by those who gain from taking. They will pick whatever philosophy excuses it. Change who makes the rules.',
    best: 'In Newfoundland the scientists asked for a deep cut in the catch years before the end. They were not short of an idea.',
    hard: 'Why did "the fish will keep coming" sound like a good excuse to so many people?' },
  lived: { name: 'A different idea of nature', says: 'We ruin what we take to be a store of goods. Until we see ourselves as part of the living world, each fix will only make room for the next disaster.',
    best: 'Rules get bent when nobody cares about what they protect. People look after what they feel they belong to.',
    hard: 'Suppose that everyone\'s idea of nature changed tonight. What would be done tomorrow, and would it be done without numbers?' },
};
export const Stand = () => <BlindSpotQuestion question="What would it take to live well on the Earth?" views={VIEWS} />;

export function OwnRule() {
  const [s, set] = useShared(PAGE, OWN), kind = s.share === 1 ? 'share' as const : 'amount' as const, out = useMemo(() => seas({ kind, take: s.take, swing: s.swing, over: s.over }), [kind, s.take, s.swing, s.over]);
  return (
    <Figure caption={<>{kind === 'share' ? <>Every year, <Scrub label="percent taken each year" value={s.take} onChange={set('take')} min={1} max={40} step={0.5} digits={1} unit="%" /> of the count is taken, and the count is <Scrub label="percent too high" value={s.over} onChange={set('over')} min={0} max={150} step={10} unit="%" /> too high.</>
      : <>Every year, <Scrub label="catch each year" value={s.take} onChange={set('take')} min={1} max={40} step={0.5} digits={1} /> is taken.</>} Growth swings up and down by up to <Scrub label="swing between years" value={s.swing} onChange={set('swing')} min={0} max={100} step={10} unit="%" />. <Count out={out} />.</>}>
      <h3 className="xp-panel-title">Your own rule</h3>
      <Runs out={out} />
      <div className="xp-controls">
        <button className="btn small" aria-pressed={kind === 'amount'} onClick={() => set('share')(0)}>the same amount</button><button className="btn small" aria-pressed={kind === 'share'} onClick={() => set('share')(1)}>the same share</button>
        <ShareButton page={PAGE} state={s} />
      </div>
    </Figure>
  );
}
