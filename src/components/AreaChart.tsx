"use client";

import { useState } from "react";

export default function AreaChart({ series }: { series: [number, number][] }) {
  const [hover, setHover] = useState<number | null>(null);

  const W = 640;
  const H = 280;
  const pad = { l: 46, r: 16, t: 16, b: 28 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;

  const xs = series.map((d) => d[0]);
  const ys = series.map((d) => d[1]);
  const xMax = Math.max(...xs);
  const yMax = Math.max(...ys);

  const x = (v: number) => pad.l + (v / xMax) * iw;
  const y = (v: number) => pad.t + ih - (v / yMax) * ih;

  const pts = series.map(([yr, val]) => [x(yr), y(val)] as const);
  const line = pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  const area = `${line} L ${pad.l + iw} ${pad.t + ih} L ${pad.l} ${pad.t + ih} Z`;

  const crore = (v: number) => `₹${(v / 1_00_00_000).toFixed(1)}Cr`;
  const gridVals = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);

  const active = hover != null ? series[hover] : null;

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)]">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * W;
          const yr = Math.round(((px - pad.l) / iw) * xMax);
          const idx = series.findIndex((d) => d[0] === Math.max(0, Math.min(xMax, yr)));
          if (idx >= 0) setHover(idx);
        }}
      >
        <defs>
          <linearGradient id="proj" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridVals.map((v, i) => (
          <g key={i}>
            <line x1={pad.l} y1={y(v)} x2={W - pad.r} y2={y(v)} stroke="var(--border)" strokeWidth="1" />
            <text x={pad.l - 8} y={y(v) + 3} textAnchor="end" fontSize="10" className="tabular fill-[var(--fg-subtle)]">
              {crore(v)}
            </text>
          </g>
        ))}

        {[0, 5, 10, 15].map((yr) => (
          <text key={yr} x={x(yr)} y={H - 8} textAnchor="middle" fontSize="10" className="tabular fill-[var(--fg-subtle)]">
            Yr {yr}
          </text>
        ))}

        <path d={area} fill="url(#proj)" />
        <path d={line} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />

        {active && (
          <g>
            <line x1={x(active[0])} y1={pad.t} x2={x(active[0])} y2={pad.t + ih} stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={x(active[0])} cy={y(active[1])} r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="3" />
          </g>
        )}
      </svg>

      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-fg-muted">
          {active ? `Year ${active[0]}` : "Hover the curve"}
        </span>
        <span className="tabular font-semibold text-fg">
          {active ? `₹${(active[1] / 1_00_00_000).toFixed(2)} Cr` : ""}
        </span>
      </div>
    </div>
  );
}
