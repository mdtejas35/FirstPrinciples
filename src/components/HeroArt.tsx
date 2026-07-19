// Themed hero illustration for the philosophy:
// "All in on equity, globally diversified — compounding above inflation."
// Globe = global diversification; the emerald curve (equity) pulls away from
// the muted inflation line. Self-contained SVG, theme-aware via CSS vars.
export default function HeroArt() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-lg)]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(150deg, color-mix(in srgb, var(--accent) 15%, var(--surface)) 0%, var(--surface) 60%)",
        }}
      />
      <svg viewBox="0 0 400 300" className="relative h-full w-full" fill="none">
        <defs>
          <linearGradient id="equityArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <clipPath id="globe">
            <circle cx="292" cy="120" r="86" />
          </clipPath>
        </defs>

        {/* Globe wireframe — global diversification */}
        <g clipPath="url(#globe)" stroke="var(--accent)" strokeWidth="1" opacity="0.22">
          <ellipse cx="292" cy="120" rx="30" ry="86" />
          <ellipse cx="292" cy="120" rx="60" ry="86" />
          <ellipse cx="292" cy="120" rx="86" ry="30" />
          <ellipse cx="292" cy="120" rx="86" ry="60" />
          <line x1="206" y1="120" x2="378" y2="120" />
          <line x1="292" y1="34" x2="292" y2="206" />
        </g>
        <circle cx="292" cy="120" r="86" stroke="var(--accent)" strokeWidth="1.5" opacity="0.35" />

        {/* Inflation line — the real enemy, gently rising and left behind */}
        <path
          d="M20 244 C120 236 240 224 380 208"
          stroke="var(--fg-subtle)"
          strokeWidth="2"
          strokeDasharray="4 5"
          opacity="0.7"
        />
        <text x="352" y="200" fontSize="11" className="fill-[var(--fg-subtle)]" fontWeight="500">
          Inflation
        </text>

        {/* Equity curve — compounding, pulling decisively away */}
        <path
          d="M20 240 C110 228 150 210 210 176 C260 148 300 96 380 52 L380 270 L20 270 Z"
          fill="url(#equityArea)"
        />
        <path
          d="M20 240 C110 228 150 210 210 176 C260 148 300 96 380 52"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[
          [210, 176],
          [380, 52],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="3" />
        ))}
        <text x="330" y="44" fontSize="12" className="fill-[var(--accent-fg)]" fontWeight="700">
          Equity
        </text>
      </svg>
    </div>
  );
}
