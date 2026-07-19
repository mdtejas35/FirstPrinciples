import { projection, inrShort } from "@/lib/portfolio";
import AreaChart from "./AreaChart";
import Callout from "./Callout";

export default function ProjectionSection() {
  return (
    <section id="projection" className="scroll-mt-20 border-t border-border py-14">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">The plan</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg">Reaching the target</h2>
      <p className="mt-1 text-sm text-fg-subtle">
        Staying invested and letting SIPs + compounding do the work.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow)]">
          <p className="text-xs font-medium uppercase tracking-wide text-fg-subtle">Horizon</p>
          <p className="tabular mt-1 text-2xl font-bold text-fg">{projection.horizonYears} yrs</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow)]">
          <p className="text-xs font-medium uppercase tracking-wide text-fg-subtle">Assumed equity CAGR</p>
          <p className="tabular mt-1 text-2xl font-bold text-fg">{projection.assumedEquityCagr}%</p>
        </div>
        <div className="col-span-2 rounded-xl border border-border bg-accent-soft p-4 shadow-[var(--shadow)] sm:col-span-1">
          <p className="text-xs font-medium uppercase tracking-wide text-accent-fg">Projected net worth</p>
          <p className="tabular mt-1 text-2xl font-bold text-accent-fg">{inrShort(projection.endValue)}</p>
        </div>
      </div>

      <div className="mt-6">
        <AreaChart series={projection.series} />
      </div>

      <div className="mt-6">
        <Callout variant="note" title="A note on the maths">
          These are illustrative projections using simple assumed returns per asset class — not a promise.
          Markets don&apos;t compound in a straight line. The point isn&apos;t the exact number; it&apos;s that
          consistent investing into a sensible allocation, left alone for years, does the heavy lifting.
        </Callout>
      </div>
    </section>
  );
}
