import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import type { CurveSeries, PerformancePoint } from '../data/monographData';

interface PerformanceCurveChartProps {
  curves: CurveSeries[];
  flowUnit: 'LPM' | 'M³/hr';
  title?: string;
}

function buildSmoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  if (pts.length === 2) {
    return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)}`;
  }

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function PerformanceCurveChart({
  curves,
  flowUnit,
  title = 'Hydraulic Performance Curve (Head vs. Output)',
}: PerformanceCurveChartProps) {
  const [hovered, setHovered] = useState<{
    seriesLabel: string;
    headMtrs: number;
    flow: number;
    x: number;
    y: number;
    color: string;
  } | null>(null);

  const width = 560;
  const height = 285;
  const pad = { top: 24, right: 24, bottom: 44, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const { maxFlow, maxHead, flowTicks, headTicks } = useMemo(() => {
    const allFlows = curves.flatMap((c) => c.points.map((p) => p.flow));
    const allHeads = curves.flatMap((c) => c.points.map((p) => p.headMtrs));
    const rawMaxFlow = Math.max(...allFlows, 1);
    const rawMaxHead = Math.max(...allHeads, 1);

    const niceFlow =
      flowUnit === 'M³/hr'
        ? Math.ceil(rawMaxFlow * 1.15 * 2) / 2
        : Math.ceil((rawMaxFlow * 1.12) / 10) * 10;
    const niceHead = Math.ceil((rawMaxHead * 1.1) / 5) * 5;

    const fTicks = [0, 0.25, 0.5, 0.75, 1].map((r) =>
      flowUnit === 'M³/hr' ? Number((niceFlow * r).toFixed(1)) : Math.round(niceFlow * r)
    );
    const hTicks = [0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(niceHead * r));

    return { maxFlow: niceFlow, maxHead: niceHead, flowTicks: fTicks, headTicks: hTicks };
  }, [curves, flowUnit]);

  const toX = (flow: number) => pad.left + (flow / maxFlow) * plotW;
  const toY = (head: number) => pad.top + plotH - (head / maxHead) * plotH;

  return (
    <div className="rounded-xl border border-[#141413]/10 bg-white/75 backdrop-blur-sm p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#141413]/10 pb-3.5 mb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
            VERIFIED DATASHEET SPLINE · {flowUnit} VS. METRES
          </p>
          <h4 className="font-serif text-xl font-semibold text-[#141413] mt-0.5">{title}</h4>
        </div>
        {hovered ? (
          <div className="font-mono text-xs tabular-nums text-[#FAF8F3] bg-[#141413] rounded-md px-3 py-1.5 shadow-sm">
            {hovered.seriesLabel.split('(')[0].trim()} · {hovered.headMtrs} m · {hovered.flow} {flowUnit}
          </div>
        ) : (
          <div className="font-mono text-[11px] text-[#5C5852]">
            Hover points for duty readout
          </div>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[340px] h-auto select-none"
          role="img"
          aria-label={title}
        >
          <defs>
            {curves.map((series) => (
              <linearGradient
                key={`grad-${series.id}`}
                id={`grad-${series.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={series.color} stopOpacity="0.16" />
                <stop offset="100%" stopColor={series.color} stopOpacity="0.0" />
              </linearGradient>
            ))}
          </defs>

          {/* Subtle horizontal drafting rules */}
          {headTicks.map((ht) => {
            const y = toY(ht);
            return (
              <g key={`h-${ht}`}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="#141413"
                  strokeOpacity={ht === 0 ? 0.22 : 0.07}
                  strokeDasharray={ht === 0 ? undefined : '3 4'}
                  strokeWidth={ht === 0 ? 1.1 : 0.8}
                />
                <text
                  x={pad.left - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-[#5C5852] font-mono text-[10px]"
                >
                  {ht}
                </text>
              </g>
            );
          })}

          {flowTicks.map((ft) => {
            const x = toX(ft);
            return (
              <g key={`f-${ft}`}>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={height - pad.bottom}
                  stroke="#141413"
                  strokeOpacity={ft === 0 ? 0.22 : 0.06}
                  strokeDasharray={ft === 0 ? undefined : '3 4'}
                  strokeWidth={ft === 0 ? 1.1 : 0.8}
                />
                <text
                  x={x}
                  y={height - pad.bottom + 17}
                  textAnchor="middle"
                  className="fill-[#5C5852] font-mono text-[10px]"
                >
                  {ft}
                </text>
              </g>
            );
          })}

          {/* Axis labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            className="fill-[#141413] font-mono text-[10px] uppercase tracking-[0.16em]"
          >
            Output ({flowUnit})
          </text>
          <text
            x={14}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
            className="fill-[#141413] font-mono text-[10px] uppercase tracking-[0.16em]"
          >
            Total Head (Mtrs)
          </text>

          {/* Active hover crosshair */}
          {hovered && (
            <g pointerEvents="none">
              <line
                x1={hovered.x}
                y1={pad.top}
                x2={hovered.x}
                y2={height - pad.bottom}
                stroke={hovered.color}
                strokeWidth="1"
                strokeDasharray="2 3"
                opacity="0.55"
              />
              <line
                x1={pad.left}
                y1={hovered.y}
                x2={width - pad.right}
                y2={hovered.y}
                stroke={hovered.color}
                strokeWidth="1"
                strokeDasharray="2 3"
                opacity="0.55"
              />
            </g>
          )}

          {/* Smooth Spline Curves + Gradient Area */}
          {curves.map((series) => {
            const sorted: PerformancePoint[] = [...series.points].sort((a, b) => a.flow - b.flow);
            const coords = sorted.map((p) => ({ x: toX(p.flow), y: toY(p.headMtrs), raw: p }));
            const pathD = buildSmoothPath(coords);
            const areaD =
              coords.length >= 2
                ? `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`
                : '';

            return (
              <g key={series.id}>
                {areaD && <path d={areaD} fill={`url(#grad-${series.id})`} />}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={series.color}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.2, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
                {coords.map((pt) => {
                  const isActive =
                    hovered?.seriesLabel === series.label &&
                    hovered?.headMtrs === pt.raw.headMtrs &&
                    hovered?.flow === pt.raw.flow;

                  return (
                    <circle
                      key={`${series.id}-${pt.raw.headMtrs}-${pt.raw.flow}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6 : 4}
                      fill={isActive ? series.color : '#FFFFFF'}
                      stroke={series.color}
                      strokeWidth="2"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() =>
                        setHovered({
                          seriesLabel: series.label,
                          headMtrs: pt.raw.headMtrs,
                          flow: pt.raw.flow,
                          x: pt.x,
                          y: pt.y,
                          color: series.color,
                        })
                      }
                      onMouseLeave={() => setHovered(null)}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Series legend */}
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#141413]/10 pt-3">
        {curves.map((c) => (
          <div key={c.id} className="flex items-center gap-2.5 text-xs text-[#141413]">
            <span
              className="inline-block h-[3px] w-5 rounded-full"
              style={{ backgroundColor: c.color }}
              aria-hidden="true"
            />
            <span className="font-medium">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
