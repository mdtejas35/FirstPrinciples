import { Slice } from "@/lib/portfolio";

// Abstract "glass ledger": one floating translucent card per asset class,
// width scaled by weight, gently tilted and drifting. Brand art, not a chart.
// Layout is bounded so cards never overflow on narrow screens.
export default function AllocationStack({ slices }: { slices: Slice[] }) {
  const max = Math.max(...slices.map((s) => s.currentPct), 1);
  const rows = slices.slice(0, 5);

  // Small, alternating offsets that keep left + width <= ~98% at any size.
  const lefts = [2, 7, 1, 6, 3];
  const tilts = [-3, 2.5, -2, 3, -1.5];

  return (
    <div className="relative mx-auto w-full max-w-sm select-none px-1">
      {/* soft glow behind the stack */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 22%, transparent), transparent)" }}
      />

      <div className="flex flex-col gap-3 py-2">
        {rows.map((s, i) => {
          const w = 62 + (s.currentPct / max) * 34; // 62%..96%
          return (
            <div
              key={s.name}
              className="float-soft rounded-2xl border border-border p-4 shadow-[var(--shadow-lg)] backdrop-blur-md"
              style={{
                width: `${w}%`,
                marginLeft: `${lefts[i]}%`,
                ["--tilt" as string]: `${tilts[i]}deg`,
                transform: `rotate(${tilts[i]}deg)`,
                animationDelay: `${i * 0.6}s`,
                background: `linear-gradient(120deg, color-mix(in srgb, ${s.color} 16%, var(--surface)) 0%, color-mix(in srgb, var(--surface) 82%, transparent) 68%)`,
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
    </div>
  );
}
