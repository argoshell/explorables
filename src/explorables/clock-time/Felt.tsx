// Time as it is lived: ten seconds without a clock, a tune one note at a time, and a film that may be running backwards.

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { Figure, Goal, Scrub } from '../../ui/widgets';
import { balls, FILM, hertz, place, TUNE } from './model';

export function TenSeconds() {
  const theme = useTheme();
  const from = useRef(0);
  const [running, setRunning] = useState(false);
  const [tries, setTries] = useState<number[]>([]);
  const tap = () => {
    if (running) setTries([...tries, (performance.now() - from.current) / 1000]);
    else from.current = performance.now();
    setRunning(!running);
  };
  const x = (s: number) => 20 + (Math.min(s, 20) / 20) * 360, last = tries[tries.length - 1];
  return (
    <>
      <Figure caption={last === undefined ? <>Tap to start, and tap again when you feel that ten seconds have gone. No counting, and no looking at a clock.</>
        : <>Your last ten seconds lasted <b className="num">{last.toFixed(1)}</b> by the clock. Try one while reading this page, and one doing nothing.</>}>
        <h3 className="xp-panel-title">Ten seconds, by feel</h3>
        <svg viewBox="0 0 400 62" width="100%" style={{ display: 'block' }} role="img" aria-label={`Your tries: ${tries.map((t) => t.toFixed(1)).join(', ') || 'none yet'}`}>
          <path d="M20,34 H380" stroke={theme.axis} />
          {[0, 5, 10, 15, 20].map((v) => <g key={v}><path d={`M${x(v)},30 v8`} stroke={theme.axis} /><text x={x(v)} y={53} textAnchor="middle" fontSize={11} fill={theme.muted}>{v === 20 ? '20 s' : v}</text></g>)}
          <path d={`M${x(10)},12 V34`} stroke={theme.series[0]} strokeWidth={2} />
          {tries.map((t, i) => <circle key={i} cx={x(t)} cy={24} r={6} fill={theme.series[1]} opacity={i === tries.length - 1 ? 1 : 0.45} />)}
        </svg>
        <div className="xp-controls"><button className="btn" onClick={tap} style={{ minWidth: 190 }}>{running ? 'Ten seconds have gone' : tries.length ? 'Start again' : 'Start'}</button></div>
      </Figure>
      <Goal done={tries.length >= 3}>Try it three times.</Goal>
    </>
  );
}

export function Tune() {
  const theme = useTheme();
  const box = useRef<HTMLDivElement>(null), visible = useVisible(box), audio = useRef<AudioContext | null>(null);
  const [gap, setGap] = useState(0.4);
  const [past, setPast] = useState(false);
  const [at, setAt] = useState(-1);
  const [heard, setHeard] = useState({ fast: false, slow: false });
  const playing = at >= 0;

  useEffect(() => {
    if (!playing) return;
    const ctx = audio.current;
    if (ctx && visible) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime, len = Math.min(0.55, gap * 0.9);
      o.type = 'triangle'; o.frequency.value = hertz(TUNE[at]);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.22, t + 0.015); g.gain.linearRampToValueAtTime(0, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
    }
    const id = setTimeout(() => {
      if (at >= 3) setHeard((h) => (gap <= 0.6 && !h.fast ? { ...h, fast: true } : gap >= 2.5 && !h.slow ? { ...h, slow: true } : h));
      setAt(visible && at + 1 < TUNE.length ? at + 1 : -1);
    }, gap * 1000);
    return () => clearTimeout(id);
  }, [at, playing, gap, visible]);
  useEffect(() => () => { void audio.current?.close(); }, []);

  const play = () => {
    if (playing) { setAt(-1); return; }
    audio.current ??= typeof AudioContext === 'undefined' ? null : new AudioContext();
    void audio.current?.resume();
    setAt(0);
  };
  return (
    <>
      <Figure caption={<>A new note starts every <Scrub label="seconds between notes" value={gap} onChange={setGap} min={0.2} max={4} step={0.1} unit=" s" />. The dot shows the note that is sounding, higher for a
        higher note.{' '}<label style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={past} onChange={(e) => setPast(e.target.checked)} /> keep the notes that have gone</label></>}>
        <h3 className="xp-panel-title">A tune you probably know</h3>
        <div ref={box}>
          <svg viewBox="0 0 400 90" width="100%" style={{ display: 'block' }} role="img" aria-label={playing ? `Note ${at + 1} of ${TUNE.length}` : 'No note is sounding'}>
            <rect width={400} height={90} rx={6} fill={theme.surface2} />
            {TUNE.map((n, i) => (i === at || (past && playing && i < at)) && (
              <circle key={i} cx={past ? 24 + i * 25 : 200} cy={74 - (n - 60) * 8} r={i === at ? 9 : 7} fill={theme.series[1]} opacity={i === at ? 1 : 0.35} />
            ))}
          </svg>
        </div>
        <div className="xp-controls"><button className="btn" onClick={play} style={{ minWidth: 100 }}>{playing ? 'Stop' : 'Play'}</button><span className="muted small">with sound, if yours is on</span></div>
      </Figure>
      <Goal done={heard.fast && heard.slow} hint="Tap the number of seconds in the figure's caption.">Hear at least four notes at 0.6 seconds or less, and four at 2.5 or more.</Goal>
    </>
  );
}

export function Film() {
  const theme = useTheme(), box = useRef<HTMLDivElement>(null), visible = useVisible(box);
  const [many, setMany] = useState(false);
  const [film, setFilm] = useState({ seed: 1, back: false });
  const [t, setT] = useState<number | null>(null);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const [won, setWon] = useState(false);
  const running = t !== null && t < FILM;
  useEffect(() => {
    if (!running || !visible) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
      setT((v) => (v === null ? v : Math.min(FILM, v + dt)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, visible]);

  // Which film, and which way, comes from the moment of the tap
  const start = (m: boolean) => { const now = Math.floor(performance.now()); setMany(m); setFilm({ seed: (now % 9973) + 1, back: (now >> 3) % 2 === 1 }); setGuess(null); setT(0); };
  const say = (back: boolean) => {
    const right = back === film.back; setGuess(back);
    if (many) { const s = right ? streak + 1 : 0; setStreak(s); if (s >= 3) setWon(true); }
  };
  const bs = balls(many ? 40 : 1, film.seed), at = film.back ? FILM - (t ?? 0) : t ?? 0;
  return (
    <>
      <Figure caption={guess !== null ? <><b>{guess === film.back ? 'Right' : 'Wrong'}</b>: the film was running {film.back ? 'backwards' : 'forwards'}.{!many && ' With one ball, you could only guess.'}{many && !won && streak > 0 && ` ${streak} in a row.`}</>
        : t === null ? <>Every film was made with the balls bouncing around in a box. Then it may have been turned around. Choose one.</> : <>Is this film running forwards or backwards?</>}>
        <h3 className="xp-panel-title">Which way is time going?</h3>
        <div ref={box}>
          <svg viewBox="0 0 400 206" width="100%" style={{ display: 'block' }} role="img" aria-label={`A box with ${many ? 'forty balls' : 'one ball'} bouncing in it`}>
            <rect x={2} y={2} width={396} height={202} rx={4} fill={theme.surface2} stroke={theme.axis} strokeWidth={2} />
            {t !== null && bs.map((b, i) => { const [x, y] = place(b, at); return <circle key={i} cx={8 + x * 384} cy={8 + y * 380} r={many ? 5 : 8} fill={theme.series[1]} />; })}
          </svg>
        </div>
        <div className="xp-controls">
          {t !== null && guess === null ? <>
            <button className="btn" onClick={() => say(false)}>Forwards</button><button className="btn" onClick={() => say(true)}>Backwards</button>
            {!running && <button className="btn" onClick={() => setT(0)}>See it again</button>}
          </> : <><button className="btn" onClick={() => start(false)}>Film one ball</button><button className="btn" onClick={() => start(true)}>Film forty balls</button></>}
        </div>
      </Figure>
      <Goal done={won}>Call three films of forty balls correctly in a row.</Goal>
    </>
  );
}
