// Four stories about what happened between the source and the screen, and the game that no hidden answers can win.

import { useMemo, useState } from 'react';
import { BlindSpotQuestion, type Voices } from '../BlindSpotQuestion';
import { useCanvas } from '../../ui/hooks/useCanvas';
import { useTheme, withAlpha } from '../../ui/theme';
import { Figure, Goal } from '../../ui/widgets';
import { END, MEASURED, MEASURED_SD, path, QUANTUM, QUESTIONS, score, starts, wave, wins, type Plan } from './model';

type Story = 'bohr' | 'paths' | 'worlds' | 'bets';
const STORIES: { id: Story; name: string; tells: string; costs: string }[] = [
  { id: 'bohr', name: 'Copenhagen', tells: 'The wave belongs to the electron and the apparatus together. Ask what the electron does when nothing is there to register it, and there is no answer.', costs: 'It doesn\'t say what counts as a measurement, or why measuring is different from everything else.' },
  { id: 'paths', name: 'Hidden variables', tells: 'Every electron takes one path all the way. A real wave goes down both and steers it. We just can\'t tell which path it is on without disturbing it.', costs: 'The steering works at once over any distance, and nobody can ever see it happen.' },
  { id: 'worlds', name: 'Many worlds', tells: 'The wave is all there is, and nothing ever picks one place. The electron lands everywhere the wave reaches, each time in a branch of its own, with its own you.', costs: 'All the other branches, which can\'t be seen. And it has to explain what odds mean if everything happens.' },
  { id: 'bets', name: 'QBism', tells: 'The wave is not out there. It is your own set of odds for what you will meet when you look. The dot is an experience, and it updates your odds.', costs: 'It gives up on describing what is there when nobody is betting.' },
];
const W = 16;

export function FourStories() {
  const theme = useTheme();
  const [story, setStory] = useState<Story>('bohr');
  const [seen, setSeen] = useState<Story[]>(['bohr']);
  const s = STORIES.find((x) => x.id === story)!;
  const paths = useMemo(() => (story === 'paths' ? starts(18).map((x) => path(x)) : []), [story]);
  const { boxRef, canvasRef } = useCanvas(300, (ctx, w, h) => {
    const top = 34, base = h - 30, X = (x: number) => ((x + W) / (2 * W)) * w, Y = (t: number) => base - (t / END) * (base - top);
    ctx.font = '12px system-ui'; ctx.fillStyle = theme.surface2; ctx.fillRect(0, top, w, base - top);
    if (story === 'paths' || story === 'worlds') {
      const nx = 110, ny = 60;
      for (let j = 0; j < ny; j++) {
        const t = ((j + 0.5) / ny) * END, row = Array.from({ length: nx }, (_, i) => wave(-W + ((i + 0.5) / nx) * 2 * W, t).density), most = Math.max(...row);
        ctx.fillStyle = theme.series[0];
        const y0 = Math.round(Y(((j + 1) / ny) * END)), y1 = Math.round(Y((j / ny) * END));
        row.forEach((d, i) => { const x0 = Math.round((i / nx) * w); ctx.globalAlpha = 0.55 * (d / most); ctx.fillRect(x0, y0, Math.round(((i + 1) / nx) * w) - x0, y1 - y0); });
      }
      ctx.globalAlpha = 1;
    }
    const mark = (x: number, alpha: number) => { ctx.fillStyle = withAlpha(theme.series[1], alpha); ctx.beginPath(); ctx.arc(X(x), top, 6, 0, 7); ctx.fill(); };
    const landed = 2 * Math.PI * END / 10; // the first band beside the middle
    if (story === 'paths') {
      const off = (p: [number, number][]) => Math.abs(p.at(-1)![0] - landed), one = paths.indexOf([...paths].sort((a, b) => off(a) - off(b))[0]);
      paths.forEach((p, i) => { const mine = i === one; ctx.strokeStyle = mine ? theme.series[1] : withAlpha(theme.text, 0.4); ctx.lineWidth = mine ? 3 : 1; ctx.beginPath(); for (const [x, t] of p) ctx.lineTo(X(x), Y(t)); ctx.stroke(); });
      mark(paths[one].at(-1)![0], 1);
    } else if (story === 'worlds') for (let k = -3; k <= 3; k++) mark(k * landed, k === 1 ? 1 : 0.45);
    else {
      ctx.textAlign = 'center';
      if (story === 'bets') {
        const most = 4; ctx.strokeStyle = theme.series[0]; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= 300; i++) { const x = -W + (i / 300) * 2 * W, d = wave(x, END).density / wave(0, END).density; ctx.lineTo(X(x), top + 78 - (d * most * 14)); }
        ctx.stroke(); ctx.fillStyle = theme.text2; ctx.fillText('your odds, before you look', w / 2, top + 98);
      } else { ctx.fillStyle = theme.text2; ctx.fillText('no question to ask here', w / 2, (top + base) / 2); }
      mark(landed, 1);
    }
    ctx.lineWidth = 2; ctx.strokeStyle = theme.axis; ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(w, top); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = theme.muted; ctx.fillText('screen', 0, 16); ctx.textAlign = 'center';
    for (const c of [-5, 5]) { ctx.fillStyle = theme.text2; ctx.fillRect(X(c) - 7, base, 14, 5); }
    ctx.fillStyle = theme.muted; ctx.fillText('the two paths begin here', w / 2, h - 8);
  }, [theme, story, paths]);
  const pick = (id: Story) => { setStory(id); setSeen((x) => (x.includes(id) ? x : [...x, id])); };
  return (
    <>
      <Figure caption={<>{s.tells} <b>What it costs:</b> {s.costs}</>}>
        <h3 className="xp-panel-title">The same dot, by {s.name === 'QBism' || s.name === 'Copenhagen' ? s.name : s.name.toLowerCase()}</h3>
        <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} role="img" aria-label={s.tells} /></div>
        <div className="xp-controls">{STORIES.map((x) => <button key={x.id} className="btn small" aria-pressed={x.id === story} onClick={() => pick(x.id)}>{x.name}</button>)}</div>
      </Figure>
      <Goal done={seen.length === 4}>Hear all four stories.</Goal>
    </>
  );
}

const WHO = ['Ann, asked red', 'Ann, asked blue', 'Ben, asked red', 'Ben, asked blue'];
export function Game() {
  const theme = useTheme();
  const [plan, setPlan] = useState<Plan>([true, true, false, false]);
  const [best, setBest] = useState(false);
  const flip = (i: number) => { const p = plan.map((v, j) => (j === i ? !v : v)) as Plan; setPlan(p); if (score(p) >= 0.75) setBest(true); };
  const x = (v: number) => 20 + v * 360, s = score(plan), q = ['red', 'blue'];
  return (
    <>
      <Figure caption={<>Your plan wins <b className="num">{s * 100}%</b> of the rounds. The tall line is the most that any plan can win. The measured bar shows one standard deviation either way.</>}>
        <h3 className="xp-panel-title">Your plan for Ann and Ben</h3>
        <div className="xp-controls">{WHO.map((n, i) => <button key={n} className="btn" onClick={() => flip(i)}>{n}: <b>{plan[i] ? 'yes' : 'no'}</b></button>)}</div>
        <ul className="xp-plain" style={{ listStyle: 'none', padding: 0, margin: '8px 0' }}>
          {QUESTIONS.map(([a, b]) => <li key={`${a}${b}`}>{wins(plan, [a, b]) ? '✓ win' : '✗ lose'}: {q[a]} and {q[b]}, so they need {a && b ? 'different answers' : 'the same answer'}</li>)}
        </ul>
        <svg viewBox="0 0 400 92" width="100%" style={{ display: 'block' }} role="img" aria-label={`Your plan ${s * 100} percent, any plan at most 75, electrons measured at ${(MEASURED * 100).toFixed(0)}, quantum limit ${(QUANTUM * 100).toFixed(0)}`}>
          <path d="M20,52 H380" stroke={theme.axis} />
          {[0, 25, 50, 75, 100].map((v) => <text key={v} x={x(v / 100)} y={70} textAnchor="middle" fontSize={11} fill={theme.muted}>{v}%</text>)}
          <text x={380} y={86} textAnchor="end" fontSize={11} fill={theme.muted}>rounds won</text>
          <path d={`M${x(0.75)},18 V52`} stroke={theme.text} strokeWidth={2} />
          <path d={`M${x(QUANTUM)},24 V52`} stroke={theme.series[0]} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={x(s)} cy={43} r={7} fill={theme.series[2]} />
          <path d={`M${x(MEASURED - MEASURED_SD)},30 H${x(MEASURED + MEASURED_SD)}`} stroke={theme.series[1]} strokeWidth={3} /><circle cx={x(MEASURED)} cy={30} r={5} fill={theme.series[1]} />
        </svg>
        <div className="muted small" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
          {([['your plan', 2], ['electrons, measured in 2015', 1], ['the most quantum theory allows', 0]] as const).map(([t, i]) => <span key={t}><span style={{ color: theme.series[i] }}>●</span> {t}</span>)}
        </div>
      </Figure>
      <Goal done={best}>Find a plan that wins three rounds in four.</Goal>
    </>
  );
}

const VIEWS: Voices = {
  found: { name: 'What is there', says: 'The wave, or something behind it, is what matter is. It is there and doing what it does whether or not anyone looks.',
    best: 'Two of the four stories show that it can be done. And the detector does its work when nobody reads it.',
    hard: 'The pictures disagree about nearly everything except the dots. If the dots can\'t decide between them, what makes one of them true?' },
  made: { name: 'What to expect', says: 'The wave is a guide for whoever uses it: what to expect if you do this or that. It isn\'t a picture of anything.',
    best: 'The puzzle of the wave that suddenly changes goes away. When you learn something, your odds change, and that is all.',
    hard: 'Everyone who uses the theory well ends up with the same odds. Why, if they aren\'t about something we share?' },
  lived: { name: 'What happens between', says: 'Physics describes what matter does in the situations we put it in. Leave out the situation and nothing definite is left to describe.',
    best: 'What you find depends on what you set up, in an exact and tested way. It is hard to get that from something that was simply there.',
    hard: 'Stars shone before anyone set anything up. What situation were they in?' },
};
export const Stand = () => <BlindSpotQuestion question="So what does the wave describe?" views={VIEWS} />;
