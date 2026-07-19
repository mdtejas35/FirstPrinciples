import { Slice } from "@/lib/portfolio";

// Replaces the donut: one bar per category showing the CURRENT fill and a
// TARGET marker, so the gap you need to close is visible at a glance.
export default function AllocationBars({ slices }: { slices: Slice[] }) {
  const max = Math.max(...slices.map((s) => Math.max(s.currentPct, s.targetPct)), 1);

  return (
    <div className="space-y-4">
      {slices.map((s) => {
        const nowW = (s.currentPct / max) * 100;
        const tgtW = (s.targetPct / max) * 100;
        return (
          <div key={s.name}>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium text-fg">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                {s.name}
                {s.sub && <span className="text-xs text-fg-subtle">{s.sub}</span>}
              </span>
              <span className="tabular text-fg-muted">
                {s.currentPct.toFixed(1)}% <span className="text-fg-subtle">→</span>{" "}
                <span className="font-bold text-accent-fg">{s.targetPct.toFixed(1)}%</span>
              </span>
            </div>
            <div className="relative mt-2 h-3 rounded-full bg-surface-2">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
                style={{ width: `${nowW}%`, background: s.color, opacity: 0.85 }}
              />
              <div
                className="absolute inset-y-[-3px] w-[3px] rounded"
                style={{ left: `calc(${tgtW}% - 1.5px)`, background: "var(--fg)" }}
                title={`Target ${s.targetPct}%`}
              />
            </div>
          </div>
        );
      })}
      <div className="flex items-center gap-4 pt-1 text-xs text-fg-subtle">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-4 rounded-sm bg-accent opacity-85" />
          Now
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3.5 w-[3px] rounded bg-[var(--fg)]" />
          Target
        </span>
      </div>
    </div>
  );
}
