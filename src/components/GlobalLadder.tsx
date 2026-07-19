import { globalLadder, inrShort } from "@/lib/portfolio";

const tierColor: Record<string, string> = {
  US: "#0ea5e9",
  "Developed ex-US": "#8b5cf6",
  Emerging: "#f59e0b",
};

export default function GlobalLadder() {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)]">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-sm font-semibold text-fg">The global sleeve, fund by fund</h3>
        <p className="mt-0.5 text-sm text-fg-muted">
          Five low-cost factor funds carry the entire global allocation. Their targets add up exactly to
          US&nbsp;20% + Developed&nbsp;15% + EM&nbsp;5% = 40% of equity.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle">
              <th className="px-5 py-3 font-medium">Fund</th>
              <th className="px-5 py-3 font-medium">Tier</th>
              <th className="px-5 py-3 text-right font-medium">Now</th>
              <th className="px-5 py-3 text-right font-medium">Value</th>
              <th className="px-5 py-3 text-right font-medium">Target</th>
            </tr>
          </thead>
          <tbody>
            {globalLadder.map((r) => (
              <tr key={r.symbol} className="border-b border-border last:border-0">
                <td className="px-5 py-3.5">
                  <div className="font-medium text-fg">{r.fund}</div>
                  <div className="tabular text-xs text-fg-subtle">{r.symbol}</div>
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium"
                    style={{ color: tierColor[r.tier], background: `color-mix(in srgb, ${tierColor[r.tier]} 12%, transparent)` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: tierColor[r.tier] }} />
                    {r.tier}
                  </span>
                </td>
                <td className="tabular px-5 py-3.5 text-right text-fg-muted">{r.currentPct.toFixed(1)}%</td>
                <td className="tabular px-5 py-3.5 text-right text-fg-muted">{inrShort(r.current)}</td>
                <td className="tabular px-5 py-3.5 text-right font-semibold text-fg">{r.targetPct.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
