"use client";

import { useState } from "react";

export type DonutDatum = { label: string; value: number; color: string };

function arc(cx: number, cy: number, r: number, start: number, end: number) {
  const a0 = (start - 90) * (Math.PI / 180);
  const a1 = (end - 90) * (Math.PI / 180);
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`;
}

export default function DonutChart({
  data,
  centerLabel,
}: {
  data: DonutDatum[];
  centerLabel?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 88;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;

  let angle = 0;
  const segs = data.map((d, i) => {
    const sweep = (d.value / total) * 360;
    const seg = { ...d, start: angle, end: angle + sweep, i };
    angle += sweep;
    return seg;
  });

  const focus = active != null ? segs[active] : null;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
        {segs.map((s) => (
          <path
            key={s.i}
            d={arc(cx, cy, r, s.start, s.end - 0.6)}
            fill="none"
            stroke={s.color}
            strokeWidth={active === s.i ? 26 : 20}
            strokeLinecap="round"
            className="cursor-pointer transition-[stroke-width] duration-200"
            style={{ opacity: active == null || active === s.i ? 1 : 0.3 }}
            onMouseEnter={() => setActive(s.i)}
            onMouseLeave={() => setActive(null)}
          />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" className="tabular fill-[var(--fg)]" fontSize="26" fontWeight="700">
          {focus ? `${focus.value.toFixed(1)}%` : centerLabel ?? ""}
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle" className="fill-[var(--fg-subtle)]" fontSize="11" fontWeight="500">
          {focus ? focus.label : "allocation"}
        </text>
      </svg>

      <ul className="w-full space-y-1.5">
        {segs.map((s) => (
          <li
            key={s.i}
            onMouseEnter={() => setActive(s.i)}
            onMouseLeave={() => setActive(null)}
            className="flex items-center gap-2.5 rounded-md px-2 py-1 text-sm transition-colors"
            style={{ background: active === s.i ? "var(--surface-2)" : "transparent" }}
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
            <span className="flex-1 text-fg">{s.label}</span>
            <span className="tabular font-medium text-fg-muted">{s.value.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
