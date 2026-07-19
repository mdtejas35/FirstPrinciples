import { Slice, inrShort } from "@/lib/portfolio";

// Abstract composition, not a literal chart: each holding class orbits the
// net-worth core, node size ~ weight. Distinct from the functional bars used
// on the portfolio page — this is the "brand" visual for the teaser card.
export default function PortfolioOrbit({ slices, netWorth }: { slices: Slice[]; netWorth: number }) {
  const cx = 210,
    cy = 200;
  const radii = [150, 108, 66];
  const byOrbit = slices.slice(0, 6);

  const positioned = byOrbit.map((s, i) => {
    const orbit = radii[i % radii.length];
    const angle = (i * 137.5 + 40) * (Math.PI / 180); // golden-angle spread
    const x = cx + orbit * Math.cos(angle);
    const y = cy + orbit * Math.sin(angle) * 0.62; // squash into an ellipse
    const r = 7 + Math.sqrt(s.currentPct) * 3.2;
    return { ...s, x, y, r, orbit };
  });

  return (
    <div className="relative aspect-[21/20] w-full">
      <svg viewBox="0 0 420 400" className="h-full w-full">
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* orbit rings */}
        {radii.map((r, i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={r}
            ry={r * 0.62}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="2.5 5"
          />
        ))}

        {/* connecting spokes */}
        {positioned.map((p) => (
          <line key={`l-${p.name}`} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={p.color} strokeWidth="1" opacity="0.25" />
        ))}

        {/* core glow + node */}
        <circle cx={cx} cy={cy} r="72" fill="url(#core-glow)" />
        <circle cx={cx} cy={cy} r="30" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={cx} y={cy - 3} textAnchor="middle" className="tabular fill-[var(--fg)]" fontSize="13" fontWeight="700">
          {inrShort(netWorth)}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="fill-[var(--fg-subtle)]" fontSize="8" fontWeight="600">
          NET WORTH
        </text>

        {/* orbiting nodes */}
        {positioned.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r={p.r} fill={p.color} opacity="0.92" />
            <circle cx={p.x} cy={p.y} r={p.r + 4} fill="none" stroke={p.color} strokeWidth="1" opacity="0.3" />
          </g>
        ))}
        {positioned.map((p) => {
          const above = p.y < cy;
          return (
            <text
              key={`t-${p.name}`}
              x={p.x}
              y={above ? p.y - p.r - 8 : p.y + p.r + 14}
              textAnchor="middle"
              className="fill-[var(--fg-muted)]"
              fontSize="10"
              fontWeight="600"
            >
              {p.name}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
