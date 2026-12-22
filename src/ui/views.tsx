// Shared views for explorables: a scrolling trace of a live model, and its play/pause controls.

import type { ReactNode } from 'react';
import { useCanvas } from './hooks/useCanvas';
import { drawYTicks, linear, niceTicks } from './plot';
import { useTheme, withAlpha } from './theme';
import type { Live, LiveHistory } from './useLive';

export interface TraceSeries {
  label: string;
  color: string;
  get: (h: LiveHistory) => number[];
  dashed?: boolean;
  /** Draw as an area down to zero (for inputs). */
  fill?: boolean;
}

/** The last `window` time units of a live model; "now" is at the right edge. */
export function LiveTrace({ live, series, range, height = 160, yLabel, unit = 'time units' }: {
  live: Pick<Live, 'hist' | 'time' | 'window'>; series: TraceSeries[]; range: [number, number]; height?: number; yLabel?: string; unit?: string;
}) {
  const theme = useTheme();
  const { hist, time, window: win } = live;
  const { boxRef, canvasRef } = useCanvas(height, (ctx, w, h) => {
    const L = yLabel ? 48 : 34, R = 8, T = 8, B = 20;
    const x = linear(time - win, time, L, w - R), y = linear(range[0], range[1], h - B, T);
    ctx.fillStyle = theme.surface2;
    ctx.fillRect(L, T, w - L - R, h - T - B);
    drawYTicks(ctx, y, L - 4, niceTicks(range[0], range[1], 4), theme.grid, theme.muted, L, w - R);
    // Time ticks relative to now
    ctx.fillStyle = theme.muted;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'alphabetic';
    for (let k = 0; k <= 4; k++) {
      ctx.textAlign = k === 4 ? 'right' : 'center';
      ctx.fillText(k === 4 ? 'now' : String(Number((win * (k / 4 - 1)).toFixed(1))), x(time - win + (win * k) / 4), h - 6);
    }
    if (yLabel) { ctx.save(); ctx.translate(12, (T + h - B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText(yLabel, 0, 0); ctx.restore(); }
    ctx.save();
    ctx.beginPath(); ctx.rect(L, T, w - L - R, h - T - B); ctx.clip();
    for (const s of series) {
      const d = s.get(hist);
      ctx.beginPath();
      let first = -1;
      for (let k = 0; k < hist.t.length; k++) {
        // Start with the last sample before the window, so the line reaches its edge
        if (hist.t[k + 1] < time - win) continue;
        if (first < 0) { ctx.moveTo(x(hist.t[k]), y(d[k])); first = k; } else ctx.lineTo(x(hist.t[k]), y(d[k]));
      }
      if (first < 0) continue;
      if (s.fill) {
        ctx.lineTo(x(hist.t[hist.t.length - 1]), y(0)); ctx.lineTo(x(hist.t[first]), y(0)); ctx.closePath();
        ctx.fillStyle = withAlpha(s.color, 0.18); ctx.fill();
      } else {
        ctx.strokeStyle = s.color; ctx.lineWidth = 2; ctx.setLineDash(s.dashed ? [5, 4] : []); ctx.stroke(); ctx.setLineDash([]);
      }
    }
    ctx.restore();
  }, [hist, time, theme, range, series]);
  return (
    <div>
      <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} aria-label={`Trace of ${series.map((s) => s.label).join(', ')} over the last ${win} ${unit}`} role="img" /></div>
      <div className="legend" style={{ marginTop: 4 }}>
        {series.map((s) => <span key={s.label} className="chip"><span className="swatch" style={{ background: s.color, opacity: s.fill ? 0.5 : 1 }} />{s.label}</span>)}
      </div>
    </div>
  );
}

export function LiveControls({ live, unit = '', children }: { live: Live; unit?: string; children?: ReactNode }) {
  return (
    <div className="xp-controls">
      <button className="btn small" onClick={() => live.setPlaying(!live.playing)}>{live.playing ? '❚❚ Pause' : '▶ Play'}</button>
      <button className="btn small" onClick={live.reset}>Reset</button>
      {children}
      <span className="muted small num" style={{ marginLeft: 'auto' }}>t = {live.time.toFixed(1)}{unit}</span>
    </div>
  );
}
