import { Slice } from "@/lib/portfolio";

// Abstract "glass ledger": one floating translucent card per asset class,
// width scaled by weight, gently tilted and drifting. Brand art, not a chart.
export default function AllocationStack({ slices }: { slices: Slice[] }) {
  const max = Math.max(...slices.map((s) => s.currentPct), 1);

  return (
    <div className="relative mx-auto h-[400px] w-full max-w-md select-none sm:h-[420px]">
      {/* backdrop: concentric hairlines + glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 22%, transparent), transparent)" }}
      />
      {[300, 420].map((d) => (
        <div
          key={d}
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
          style={{ width: d, height: d, opacity: 0.45 }}
        />
      ))}

      {slices.map((s, i) => {
        const w = 46 + (s.currentPct / max) * 50; // 46%..96% width
        const tilt = [-5, 4, -3, 5, -4][i % 5];
        const top = 8 + i * 19; // percent
        const left = i % 2 === 0 ? 2 + i * 2 : 12 - i;
        return (
          <div
            key={s.name}
            className="float-soft absolute rounded-2xl border border-border p-4 shadow-[var(--shadow-lg)] backdrop-blur-md"
            style={{
              width: `${w}%`,
              top: `${top}%`,
              left: `${left}%`,
              zIndex: 10 - i,
              ["--tilt" as string]: `${tilt}deg`,
              transform: `rotate(${tilt}deg)`,
              animationDelay: `${i * 0.7}s`,
              background: `linear-gradient(120deg, color-mix(in srgb, ${s.color} 16%, var(--surface)) 0%, color-mix(in srgb, var(--surface) 82%, transparent) 65%)`,
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} />
                <span className="truncate text-sm font-semibold text-fg">{s.name}</span>
              </span>
              <span className="tabular text-sm font-bold" style={{ color: s.color }}>
                {s.currentPct.toFixed(0)}%
              </span>
            </div>
            {/* hairline weight bar */}
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--fg)_8%,transparent)]">
              <div
                className="h-full rounded-full"
                style={{ width: `${(s.currentPct / max) * 100}%`, background: s.color, opacity: 0.8 }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
