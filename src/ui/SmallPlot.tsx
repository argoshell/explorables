// A small plot: axes, a clip region, and a drawing function with helpers for dots, curves and lines. And a key to its colors.

import { useCanvas } from './hooks/useCanvas';
import { drawXAxis, drawYTicks, linear, niceTicks, type Scale } from './plot';
import { useTheme, withAlpha, type Theme } from './theme';

export interface Pen {
  ctx: CanvasRenderingContext2D; x: Scale; y: Scale; theme: Theme;
  dots: (pts: [number, number][], color: string, opts?: { r?: number; alpha?: number; ring?: boolean }) => void;
  curve: (f: (x: number) => number, from: number, to: number, color: string, opts?: { dash?: boolean; width?: number }) => void;
  line: (pts: [number, number][], color: string, opts?: { dash?: boolean; width?: number }) => void;
}

export function Plot({ xr, yr, xLabel, yLabel, label, height = 230, draw, deps, bare }: {
  xr: [number, number]; yr: [number, number]; xLabel: string; yLabel: string;
  /** What a screen reader says the plot shows. */
  label: string;
  height?: number; draw: (p: Pen) => void; deps: unknown[];
  /** Without numbers on the axes. */
  bare?: boolean;
}) {
  const theme = useTheme();
  const { boxRef, canvasRef } = useCanvas(height, (ctx, w, h) => {
    const L = 46, R = 12, T = 10, B = 38;
    const x = linear(xr[0], xr[1], L, w - R), y = linear(yr[0], yr[1], h - B, T);
    if (bare) {
      ctx.strokeStyle = theme.axis; ctx.beginPath(); ctx.moveTo(L + 0.5, T); ctx.lineTo(L + 0.5, h - B); ctx.stroke();
    } else drawYTicks(ctx, y, L - 5, niceTicks(yr[0], yr[1], 5), theme.grid, theme.muted, L, w - R);
    drawXAxis(ctx, x, h - B, L, w - R, bare ? [] : niceTicks(xr[0], xr[1], w < 360 ? 4 : 6), theme.axis, theme.muted, xLabel);
    ctx.save(); ctx.translate(11, (T + h - B) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = theme.muted; ctx.fillText(yLabel, 0, 0); ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.rect(L - 7, T - 7, w - L - R + 14, h - T - B + 14); ctx.clip();
    draw({
      ctx, x, y, theme,
      dots: (pts, color, { r = 3.5, alpha = 0.55, ring } = {}) => {
        for (const [a, b] of pts) {
          ctx.beginPath(); ctx.arc(x(a), y(b), r, 0, 7);
          if (ring) { ctx.fillStyle = theme.surface; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); }
          else { ctx.fillStyle = withAlpha(color, alpha); ctx.fill(); }
        }
      },
      curve: (f, from, to, color, { dash, width = 2 } = {}) => {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash ? [6, 4] : []); ctx.beginPath();
        for (let i = 0; i <= 160; i++) { const v = from + ((to - from) * i) / 160; ctx.lineTo(x(v), y(f(v))); }
        ctx.stroke(); ctx.setLineDash([]);
      },
      line: (pts, color, { dash, width = 2 } = {}) => {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash ? [6, 4] : []); ctx.beginPath();
        for (const [a, b] of pts) ctx.lineTo(x(a), y(b));
        ctx.stroke(); ctx.setLineDash([]);
      },
    });
    ctx.restore();
  }, [theme, xr[0], xr[1], yr[0], yr[1], xLabel, yLabel, bare, ...deps]);
  return <div ref={boxRef} className="canvas-box"><canvas ref={canvasRef} role="img" aria-label={label} /></div>;
}

/** The key to a plot's colors. */
export function Key({ items }: { items: { label: string; color: string; line?: boolean }[] }) {
  return (
    <div className="legend" style={{ marginTop: 4 }}>
      {items.map((i) => (
        <span key={i.label} className="chip">
          <span className="swatch" style={{ background: i.color, ...(i.line ? { height: 3, width: 16 } : { borderRadius: '50%' }) }} />{i.label}
        </span>
      ))}
    </div>
  );
}
