// Finding a better thermometer without already having one: De Luc's mixtures and Regnault's comparisons. Then metal and wood, the open
// question, and the sandbox.

import { useEffect, useRef, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { Key, Plot } from '../../ui/SmallPlot';
import { useTheme } from '../../ui/theme';
import { hashFor, writeHash } from '../../ui/urlState';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import {
  closest, deLuc100, DE_LUC, difference, GLASSES, HAND, LIQUIDS, mixture, OTHER_GAS, readingBetween, strays, THIN_AIR, touch, type Liquid,
} from './model';
import { airColor, liquidColor, PAGE, sharedSettings, type Box } from './settings';

export function Mixtures() {
  const theme = useTheme(), color = liquidColor(theme);
  const [more, setMore] = useState(0);
  const should = mixture(more / 100), best = closest(more / 100);
  const W = 420, L = 112, ROW = 24, x = (v: number) => L + ((v - 20) / 35) * (W - L - 40);
  return (
    <>
      <Figure caption={<>Compared with near freezing, suppose the heat it takes to warm water by one degree near boiling is different by <Scrub label="difference in heat near boiling" value={more} onChange={setMore} min={-60} max={60} step={5} unit="%" />{' '}
        ({more === 0 ? 'the same' : more < 0 ? 'less' : 'more'}). Then the mixture should be at <b className="num">{should.toFixed(1)}</b>, and the best thermometer
        is <b>{best.name}</b>, which read {deLuc100(best.reads80).toFixed(1)}.</>}>
        <h3 className="xp-panel-title">De Luc's seven thermometers, in equal parts of ice-cold and boiling water</h3>
        <svg viewBox={`0 0 ${W} ${DE_LUC.length * ROW + 40}`} width="100%" style={{ display: 'block' }} role="img"
          aria-label={`Readings: ${DE_LUC.map((d) => `${d.name} ${deLuc100(d.reads80).toFixed(1)}`).join(', ')}. The mixture should be at ${should.toFixed(1)}.`}>
          <path d={`M${x(should)},16 V${DE_LUC.length * ROW + 20}`} stroke={theme.accent} strokeWidth={2} strokeDasharray="5 4" />
          <text x={x(should)} y={11} textAnchor="middle" fontSize={11} fill={theme.text2}>should be {should.toFixed(1)}</text>
          {DE_LUC.map((d, i) => {
            const y = 32 + i * ROW, v = deLuc100(d.reads80), on = d === best;
            return (
              <g key={d.name}>
                <text x={L - 12} y={y + 4} textAnchor="end" fontSize={13} fontWeight={on ? 700 : 400} fill={on ? theme.text : theme.text2}>{d.name}</text>
                <path d={`M${L},${y} H${W - 34}`} stroke={theme.grid} />
                <circle cx={x(v)} cy={y} r={on ? 7 : 5} fill={d.liquid ? color[d.liquid] : theme.mutedMark} stroke={on ? theme.text : 'none'} strokeWidth={2} />
                <text x={W - 28} y={y + 4} fontSize={12} fill={theme.muted}>{v.toFixed(1)}</text>
              </g>
            );
          })}
          <text x={W - 34} y={DE_LUC.length * ROW + 36} textAnchor="end" fontSize={11} fill={theme.muted}>reading (degrees)</text>
        </svg>
      </Figure>
      <Goal done={best.name === 'alcohol'} hint="Tap the percentage in the figure's caption, and try below 0.">Find an assumption about water that makes alcohol the best thermometer.</Goal>
    </>
  );
}

type Kind = 'mercury' | 'air' | 'gas';
const KINDS: { id: Kind; label: string }[] = [
  { id: 'mercury', label: 'mercury, in four glasses' }, { id: 'air', label: 'air, thinner' }, { id: 'gas', label: 'another gas' },
];

export function Agree() {
  const theme = useTheme();
  const [on, setOn] = useState<Kind[]>(['mercury']);
  const flip = (k: Kind) => setOn(on.includes(k) ? on.filter((o) => o !== k) : [...on, k]);
  const colors = { mercury: liquidColor(theme).mercury, air: airColor(theme), gas: theme.series[3] };
  return (
    <>
      <Figure caption={<>Each point is one of Regnault's comparisons with the same air thermometer. A thermometer that agreed with it would stay on the dashed line.
        The mercury ones differ only in the glass; the thinner air was at about three quarters of the pressure.</>}>
        <h3 className="xp-panel-title">How far each strays from an air thermometer</h3>
        <Plot height={260} xr={[90, 375]} yr={[-4, 11]} xLabel="what the air thermometer reads" yLabel="difference (degrees)" label="Differences from an air thermometer, up to 350 degrees" deps={[on]}
          draw={({ ctx, curve, dots, line, x, y }) => {
            curve(() => 0, 90, 375, theme.axis, { dash: true, width: 1.5 });
            if (on.includes('mercury')) for (const g of GLASSES) {
              const d = difference(g.points), end = d[d.length - 1];
              line(d, colors.mercury, { width: 1.5 }); dots(d, colors.mercury, { alpha: 0.9 });
              if (g.name === 'crystal' || g.name === 'ordinary glass') {
                ctx.fillStyle = theme.text2; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                ctx.fillText(g.name, x(end[0]) - 10, y(end[1]) - 6);
              }
            }
            if (on.includes('gas')) { const d = difference(OTHER_GAS); line(d, colors.gas, { width: 1.5 }); dots(d, colors.gas, { alpha: 0.9 }); }
            if (on.includes('air')) { const d = difference(THIN_AIR); line(d, colors.air, { width: 2 }); dots(d, colors.air, { alpha: 1, r: 4.5 }); }
          }} />
        <Key items={KINDS.map((k) => ({ label: k.label, color: colors[k.id] }))} />
        <div className="xp-controls">
          <span>Show</span>
          {KINDS.map((k) => <button key={k.id} className="btn small" aria-pressed={on.includes(k.id)} onClick={() => flip(k.id)}>{k.label}</button>)}
        </div>
      </Figure>
      <Goal done={on.length === 3}>Put all three kinds on the plot together.</Goal>
    </>
  );
}

const word = (skin: number) => {
  const d = skin - HAND;
  return Math.abs(d) < 0.5 ? 'neither warm nor cold' : `${Math.abs(d) > 6 ? 'very ' : Math.abs(d) < 2.5 ? 'a little ' : ''}${d > 0 ? 'warm' : 'cold'}`;
};

export function Touch() {
  const theme = useTheme();
  const [room, setRoom] = useState(20);
  const metal = touch('metal', room), wood = touch('wood', room);
  const bar = (what: string, skin: number, i: number) => {
    const y = 26 + i * 50, x = (v: number) => 92 + (v / 46) * 268;
    return (
      <g key={what}>
        <text x={80} y={y + 5} textAnchor="end" fontSize={14} fill={theme.text}>{what}</text>
        <path d={`M92,${y} H360`} stroke={theme.grid} strokeWidth={2} />
        <path d={`M${x(HAND)},${y} H${x(skin)}`} stroke={theme.accent} strokeWidth={5} />
        <circle cx={x(room)} cy={y} r={6} fill={theme.surface} stroke={theme.text2} strokeWidth={2} />
        <circle cx={x(skin)} cy={y} r={6} fill={theme.accent} />
        <text x={x(skin)} y={y - 12} textAnchor="middle" fontSize={12} fill={theme.text2}>{skin.toFixed(0)}</text>
        <path d={`M${x(HAND)},${y - 8} v16`} stroke={theme.text} strokeWidth={2} />
      </g>
    );
  };
  return (
    <>
      <Figure caption={<>The room, the metal and the wood are all at <Scrub label="room temperature" value={room} onChange={setRoom} min={0} max={45} step={1} unit=" degrees" />, and every
        thermometer agrees about that. Your hand is at {HAND}. The metal feels <b>{word(metal)}</b>, the wood <b>{word(wood)}</b>.</>}>
        <h3 className="xp-panel-title">Where the skin ends up, just after touching</h3>
        <svg viewBox="0 0 400 112" width="100%" style={{ display: 'block', maxWidth: 560, margin: '0 auto' }} role="img" aria-label={`Touching metal brings the skin to ${metal.toFixed(0)} degrees, touching wood to ${wood.toFixed(0)}`}>
          {bar('metal', metal, 0)}{bar('wood', wood, 1)}
        </svg>
        <div className="legend">
          <span className="chip"><span className="swatch" style={{ background: theme.accent, borderRadius: '50%' }} />skin after touching</span>
          <span className="chip"><span className="swatch" style={{ border: `2px solid ${theme.text2}`, borderRadius: '50%' }} />metal, wood and room</span>
          <span className="chip"><span className="swatch" style={{ background: theme.text, width: 3 }} />hand before</span>
        </div>
      </Figure>
      <Goal done={Math.abs(metal - wood) < 0.5} hint="Tap the room's temperature in the figure's caption.">Find the room in which metal and wood feel the same.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'Something in the tub', says: 'There was a right answer all along. Each better thermometer came closer to it.',
    best: 'Air at different pressures agreed with itself, though nobody arranged for it to. It is hard to see why it would if there were nothing there to agree about.',
    hard: 'You never compared a thermometer with the temperature itself, only with other thermometers. How would you know that you were coming closer?' },
  made: { name: 'A rule we agreed on', says: 'We chose the liquid, the two marks and the even steps. Fifty is what our rule gives.',
    best: 'Each of the three thermometers looked right once you trusted it. Something had to be chosen before anything could be measured.',
    hard: 'Mercury in one glass disagreed with mercury in another, and no rule of ours could stop it. If we make the rules, what was it that said no?' },
  lived: { name: 'A steadier kind of feeling', says: 'A thermometer does what hands do, in a way that people can share and check.',
    best: 'Hands came first. They told you which tub was warmer before there was a scale, and somebody still has to look at the tube.',
    hard: 'The scale goes where no hand can, and it overruled the hands about the middle bowl. How can feeling be the basis of something that corrects it?' },
};
export const Stand = () => <BlindSpotQuestion question="So what is temperature?" views={VIEWS} />;

export function Sandbox() {
  const theme = useTheme(), color = liquidColor(theme);
  const [box, setBox] = useState<Box>(() => sharedSettings() ?? { lo: 0, hi: 100, trust: 'mercury' });
  const [copied, setCopied] = useState(false);
  const touched = useRef(false);
  const set = (b: Partial<Box>) => { touched.current = true; setCopied(false); setBox((o) => ({ ...o, ...b })); };
  useEffect(() => (touched.current ? writeHash(PAGE, box) : undefined), [box]);
  const at = (l: Liquid, T: number) => readingBetween(l, T, box.lo, box.hi);
  const tubs = Array.from({ length: 101 }, (_, i) => i), xs = tubs.map((T) => at(box.trust, T));
  const gaps = LIQUIDS.map((l) => tubs.map((T): [number, number] => [at(box.trust, T), at(l, T) - at(box.trust, T)]));
  const all = gaps.flat().map((g) => g[1]), lo = Math.min(-5, ...all), hi = Math.max(5, ...all), pad = (hi - lo) * 0.05;
  const far = strays(box.trust, box.lo, box.hi);
  const share = () => {
    const url = `${location.href.split('#')[0]}${hashFor(PAGE, box)}`;
    void navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {});
  };
  return (
    <>
    <Figure caption={<>Mark all three in one tub at <Scrub label="lower mark" value={box.lo} onChange={(v) => set({ lo: v })} min={0} max={45} step={1} /> and another
      at <Scrub label="upper mark" value={box.hi} onChange={(v) => set({ hi: v })} min={55} max={100} step={1} />, on today's scale. Between the marks, they stray from
      the {box.trust} by up to <b className="num">{far.between.toFixed(1)}</b> degrees. Over all the tubs from ice to boiling, by up to <b className="num">{far.anywhere.toFixed(1)}</b>.</>}>
      <h3 className="xp-panel-title">How far each strays from the {box.trust}</h3>
      <Plot height={260} xr={[Math.min(...xs), Math.max(...xs)]} yr={[lo - pad, hi + pad]} xLabel={`what the ${box.trust} reads`} yLabel="difference (degrees)" label={`Differences from the ${box.trust} thermometer`} deps={[box]}
        draw={({ ctx, line, x, y }) => {
          for (const m of [box.lo, box.hi]) { ctx.strokeStyle = theme.axis; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(x(m), y(lo - pad)); ctx.lineTo(x(m), y(hi + pad)); ctx.stroke(); ctx.setLineDash([]); }
          LIQUIDS.forEach((l, i) => line(gaps[i], color[l], { width: l === box.trust ? 3.5 : 2 }));
        }} />
      <Key items={LIQUIDS.map((l) => ({ label: l, color: color[l], line: true }))} />
      <div className="xp-controls">
        <span>Trust the</span>
        {LIQUIDS.map((l) => <button key={l} className="btn small" aria-pressed={box.trust === l} onClick={() => set({ trust: l })}>{l}</button>)}
        <button className="btn" onClick={share}>{copied ? 'Link copied' : 'Copy a link to this'}</button>
      </div>
    </Figure>
    <Goal done={box.trust === 'mercury' && far.anywhere < 13} hint="Very close marks don't do it. Try moving each a little way in from the end.">Trusting the mercury, choose marks that keep the others within 13 degrees of it in every tub.</Goal>
    </>
  );
}
