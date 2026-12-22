// The reader maps the blind spot of their right eye: a dot drifts away from a cross, and they tap when it vanishes and again
// when it comes back. Nothing here can be checked by the page: only the reader sees it.

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../ui/theme';
import { useVisible } from '../../ui/useLive';
import { Figure } from '../../ui/widgets';
import { STRIP } from './model';

const { W, CROSS, FROM, TO, DROP } = STRIP, H = 190, SPEED = 38;

type Phase = 'ready' | 'seen' | 'gone' | 'done' | 'missed';

export function BlindSpot() {
  const theme = useTheme(), box = useRef<HTMLDivElement>(null), visible = useVisible(box);
  const [phase, setPhase] = useState<Phase>('ready');
  const [x, setX] = useState(FROM);
  const at = useRef(FROM);
  const [gap, setGap] = useState<[number, number] | null>(null);
  const [striped, setStriped] = useState(false);
  const moving = phase === 'seen' || phase === 'gone';

  useEffect(() => {
    if (!moving || !visible) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      at.current += SPEED * Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      // The end of the strip, without both taps
      if (at.current >= TO) { setX(TO); setPhase('missed'); return; }
      setX(at.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [moving, visible]);

  const tap = () => {
    if (phase === 'seen') { setGap([x, x]); setPhase('gone'); }
    else if (phase === 'gone') { setGap((g) => [g![0], x]); setPhase('done'); }
    else { at.current = FROM; setX(FROM); setGap(null); setPhase('seen'); }
  };
  const button = { ready: 'Start the dot', seen: 'It vanished', gone: 'It came back', done: 'Try again', missed: 'Try again' }[phase];
  const showGap = phase === 'done' && gap;
  return (
    <Figure caption={<>
      {phase === 'done' ? <>The shaded stretch is where the dot was and you saw nothing. <b>What did you see there instead?</b> Most people see no hole, just more of the background.</>
        : phase === 'missed' ? <>The dot reached the end. Try again with your eye a little closer or further away, and keep it on the cross.</>
          : <>Close your <b>left</b> eye and look at the cross with your right. Put your eye about two and a half times as far from the screen as this strip is
            wide (on a phone, turn it sideways first). Start the dot, keep looking at the cross, and tap when the dot vanishes and again when it comes back.</>}{' '}
      <label style={{ whiteSpace: 'nowrap' }}><input type="checkbox" checked={striped} onChange={(e) => setStriped(e.target.checked)} /> stripes behind the dot</label></>}>
      <h3 className="xp-panel-title">Your right eye's blind spot</h3>
      <div ref={box} onPointerDown={() => { if (moving) tap(); }} style={{ touchAction: 'manipulation', cursor: moving ? 'pointer' : undefined }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }} role="img" aria-label="A cross, and a dot that drifts away from it">
          <rect width={W} height={H} rx={6} fill={theme.surface2} />
          {striped && Array.from({ length: 13 }, (_, i) => <rect key={i} y={8 + i * 14} width={W} height={5} fill={theme.mutedMark} />)}
          {showGap && <rect x={gap[0]} y={0} width={Math.max(2, gap[1] - gap[0])} height={H} fill={theme.series[2]} opacity={0.25} />}
          <path d={`M${CROSS - 11},${H / 2} h22 M${CROSS},${H / 2 - 11} v22`} stroke={theme.text} strokeWidth={4} />
          <circle cx={x} cy={H / 2 + DROP} r={11} fill={theme.series[7]} />
        </svg>
      </div>
      <div className="xp-controls">
        <button className="btn" onClick={tap} style={{ minWidth: 130 }}>{button}</button>
        {showGap && <span className="muted small">You lost sight of it for {Math.round((100 * (gap[1] - gap[0])) / W)}% of the strip.</span>}
      </div>
    </Figure>
  );
}
