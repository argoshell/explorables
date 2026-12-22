// A small worked example that uses each part of the kit once, following docs/explorables.md. Copy its shape for a new page.

import { useMemo, useRef, useState } from 'react';
import { Article, Section } from '../../ui/Article';
import { useCanvas } from '../../ui/hooks/useCanvas';
import { useJob } from '../../ui/hooks/useJob';
import { drawXAxis, drawYTicks, linear, niceTicks } from '../../ui/plot';
import { Sources, type Work } from '../../ui/Sources';
import { useTheme, withAlpha } from '../../ui/theme';
import { useLive, type LiveHistory } from '../../ui/useLive';
import { LiveControls, LiveTrace } from '../../ui/views';
import { Act, Aside, Figure, Goal, Predict, Scrub, Sym, WhenNear } from '../../ui/widgets';
import { cool, DT, HOT, START, timeTo } from './model';

const SECTIONS = [{ id: 'cup', title: 'Watch it cool' }, { id: 'rate', title: 'What decides how long?' }];

const WORKS: Work[] = [{
  authors: 'I. Newton', year: '1701', title: 'Scala graduum caloris', venue: '*Philosophical Transactions of the Royal Society* 22(270): 824–829',
  url: 'https://doi.org/10.1098/rstl.1700.0082',
}];

const K_RANGE: [number, number] = [0.02, 0.3];
const KS = Array.from({ length: 15 }, (_, i) => 0.02 * (i + 1));
const RANGE: [number, number] = [0, 100];
const temperature = (h: LiveHistory) => h.x[0];

export function Example() {
  const [k, setK] = useState(0.1);
  const [room, setRoom] = useState(20);
  return (
    <Article id="example" sections={SECTIONS}>
      <p className="xp-lede">You pour a cup of tea and forget about it. How long do you have before it is no longer hot?</p>
      <Section id="cup" n={1} title="Watch it cool">
        <p>The cup starts at {START} °C. The further it is above the room, the faster it loses heat.</p>
        <CupFigure k={k} room={room} setRoom={setRoom} />
        <Predict question="In a 20 °C room, a cup takes 7 minutes to fall from 90 to 55 °C. How long does it take to fall from 55 to 37.5 °C?"
          options={[{ label: 'Less than 7 minutes' }, { label: '7 minutes', correct: true }, { label: 'More than 7 minutes' }]}>
          Each time, the cup loses half of what separates it from the room: 70 degrees become 35, then 17.5. Halving always takes the same time.
        </Predict>
        <Aside title="The equation">
          <p className="xp-eq">d<Sym>T</Sym>/d<Sym>t</Sym> = −<Sym>k</Sym> (<Sym>T</Sym> − room)</p>
          <p>The figure steps it with Euler's method, {DT} minutes at a time.</p>
        </Aside>
      </Section>
      <Section id="rate" n={2} title="What decides how long?">
        <p>A lid or a thicker cup lowers the cooling rate <Sym>k</Sym>, now {k.toFixed(2)} per minute. Try <Act onClick={() => setK(0.25)}>a thin open cup</Act>,
          then find a better one.</p>
        <WhenNear minHeight={320}><HotFigure k={k} setK={setK} room={room} /></WhenNear>
        <Goal done={timeTo(HOT, { k, room }) >= 10} hint="Lower the cooling rate in the figure's caption.">Keep the tea above {HOT} °C for at least 10 minutes.</Goal>
        <Sources works={WORKS} />
      </Section>
    </Article>
  );
}

function CupFigure({ k, room, setRoom }: { k: number; room: number; setRoom: (v: number) => void }) {
  const theme = useTheme(), box = useRef<HTMLDivElement>(null);
  const step = useMemo(() => (x: readonly number[], dt: number) => [cool(x[0], { k, room }, dt)], [k, room]);
  const live = useLive(step, { x0: [START], speed: 2, dt: DT, window: 30, every: 2, box });
  const T = live.x[0];
  const series = useMemo(() => [
    { label: 'cup', color: theme.series[1], get: temperature },
    { label: 'room', color: theme.series[0], dashed: true, get: (h: LiveHistory) => h.t.map(() => room) },
  ], [theme, room]);
  return (
    <Figure caption={<>The room is at <Scrub label="room temperature" value={room} onChange={setRoom} min={0} max={40} step={1} unit=" °C" color={theme.series[0]} />.
      It sets where the cup ends up.</>}>
      <div ref={box} className="xp-fig-grid side">
        <div>
          <h3 className="xp-panel-title">The cup</h3>
          <svg viewBox="0 0 120 100" width="100%" style={{ maxWidth: 200, display: 'block', margin: '0 auto' }} role="img" aria-label={`A cup of tea at ${T.toFixed(0)} degrees`}>
            <path d="M88 38 h8 a12 12 0 0 1 0 26 h-10" fill="none" stroke={theme.axis} strokeWidth={5} />
            <path d="M20 26 h70 l-7 56 h-56 z" fill={withAlpha(theme.series[1], T / 160)} stroke={theme.axis} strokeWidth={3} strokeLinejoin="round" />
            <text x={55} y={60} textAnchor="middle" fontSize={17} fontWeight={600} className="num" fill={theme.text}>{T.toFixed(0)} °C</text>
          </svg>
        </div>
        <div>
          <h3 className="xp-panel-title">Temperature over the last 30 minutes</h3>
          <LiveTrace live={live} series={series} range={RANGE} yLabel="°C" unit="minutes" />
        </div>
      </div>
      <LiveControls live={live} unit=" min" />
    </Figure>
  );
}

function HotFigure({ k, setK, room }: { k: number; setK: (v: number) => void; room: number }) {
  const theme = useTheme();
  const args = useMemo(() => ({ room, ks: KS }), [room]);
  const sim = useJob('example.hotTimes', args);
  const { boxRef, canvasRef } = useCanvas(230, (ctx, w, h) => {
    const L = 34, R = 12, T = 10, B = 38;
    const x = linear(K_RANGE[0], K_RANGE[1], L, w - R), y = linear(0, 40, h - B, T);
    drawYTicks(ctx, y, L - 4, niceTicks(0, 40, 4), theme.grid, theme.muted, L, w - R);
    drawXAxis(ctx, x, h - B, L, w - R, niceTicks(...K_RANGE, 5), theme.axis, theme.muted, 'cooling rate k (per minute)');
    ctx.save();
    ctx.beginPath(); ctx.rect(L - 6, 0, w - L - R + 12, h - B); ctx.clip();
    ctx.strokeStyle = theme.series[1]; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 120; i++) { const q = K_RANGE[0] + ((K_RANGE[1] - K_RANGE[0]) * i) / 120; ctx.lineTo(x(q), y(timeTo(HOT, { k: q, room }))); }
    ctx.stroke();
    ctx.strokeStyle = theme.text2; ctx.lineWidth = 1.5; ctx.globalAlpha = sim.pending ? 0.4 : 1;
    sim.value?.forEach((t, i) => { ctx.beginPath(); ctx.arc(x(KS[i]), y(t), 3.5, 0, 7); ctx.stroke(); });
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.accent; ctx.beginPath(); ctx.arc(x(k), y(timeTo(HOT, { k, room })), 6, 0, 7); ctx.fill();
    ctx.restore();
  }, [theme, k, room, sim.value, sim.pending]);
  return (
    <Figure caption={<>With <Sym>k</Sym> = <Scrub label="cooling rate" value={k} onChange={setK} min={K_RANGE[0]} max={K_RANGE[1]} step={0.01} /> per minute the tea stays
      above {HOT} °C for <b className="num">{timeTo(HOT, { k, room }).toFixed(1)} minutes</b>. The curve is the exact solution; the open circles are simulations, run in the
      background, that check it.</>}>
      <h3 className="xp-panel-title">Minutes above {HOT} °C</h3>
      <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} role="img" aria-label="Minutes above 60 degrees, falling as the cooling rate rises" /></div>
    </Figure>
  );
}
