import Link from "next/link";
import { totals, assetClass, inrShort } from "@/lib/portfolio";
import { NewsletterForm } from "@/components/Newsletter";
import Principles from "@/components/Principles";
import AllocationStack from "@/components/AllocationStack";
import LockedValue from "@/components/LockedValue";

const guides = [
  {
    href: "/learn#geography",
    title: "Investing globally from India",
    blurb: "Why global diversification beats bonds at smoothing returns, and the practical route: brokers, taxes, TCS, and fund choices.",
    tag: "Most asked",
  },
  {
    href: "/learn#asset-allocation",
    title: "Asset allocation, simplified",
    blurb: "Why I'm ~100% equity, what the debt sleeve is actually for, and why gold isn't pulling its weight.",
    tag: "Foundations",
  },
  {
    href: "/learn#factors",
    title: "Beyond the index: factor investing",
    blurb: "What the five-factor research says, and why my global sleeve tilts to small, cheap, profitable companies.",
    tag: "Deep dive",
  },
  {
    href: "/learn#active-passive",
    title: "Active vs passive, honestly",
    blurb: "Where low-cost indexing wins, where I still pay for active management, and how I split the difference.",
    tag: "Foundations",
  },
];

const stats: { label: string; value: string; rupee?: boolean; live?: boolean; sub?: string }[] = [
  { label: "Tracking my market portfolio", value: inrShort(totals.netWorth).replace("₹", ""), rupee: true, live: true },
  { label: "Target equity allocation", value: "85%", sub: "60% India · 40% global" },
  { label: "Investment horizon", value: "10+ yrs" },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* ============ Hero ============ */}
      <section className="relative">
        {/* dot grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: "radial-gradient(var(--border-strong) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 0%, black, transparent)",
            maskImage: "radial-gradient(ellipse 75% 65% at 50% 0%, black, transparent)",
            opacity: 0.5,
          }}
        />
        {/* drifting glow blobs */}
        <div
          aria-hidden
          className="drift pointer-events-none absolute -top-24 left-[12%] -z-10 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in srgb, #10b981 34%, transparent), transparent)" }}
        />
        <div
          aria-hidden
          className="drift-slow pointer-events-none absolute -top-10 right-[8%] -z-10 h-80 w-80 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in srgb, #0ea5e9 30%, transparent), transparent)" }}
        />

        <div className="mx-auto max-w-5xl px-6 pb-10 pt-10 text-center sm:pt-14">
          <p className="rise inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-fg-muted shadow-[var(--shadow)]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            An open notebook on evidence-based investing
          </p>
          <h1
            className="rise mx-auto mt-6 max-w-3xl text-4xl font-bold leading-[1.06] tracking-tight text-fg sm:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Money decisions from
            <br />
            <span className="gradient-text">first principles.</span>
          </h1>
          <p
            className="rise mx-auto mt-6 max-w-2xl text-lg leading-8 text-fg-muted"
            style={{ animationDelay: "160ms" }}
          >
            No tips. No predictions. I share the research behind every investing decision I make — and my real
            portfolio, in public, as the working example. Read it, question it, build your own view.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "240ms" }}>
            <Link
              href="/learn"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-lg)] transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              Start learning
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition-all hover:-translate-y-0.5 hover:border-border-strong"
            >
              See my real portfolio
            </Link>
          </div>

          {/* stat strip */}
          <div className="rise mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3" style={{ animationDelay: "320ms" }}>
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] px-4 py-4 shadow-[var(--shadow)] backdrop-blur-sm"
              >
                {s.rupee ? (
                  <LockedValue className="inline-flex items-baseline gap-0.5 text-2xl font-bold text-fg">
                    <span className="text-base font-semibold text-fg-muted">₹</span>
                    {s.value}
                  </LockedValue>
                ) : (
                  <p className="tabular text-2xl font-bold text-fg">{s.value}</p>
                )}
                <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-fg-muted">
                  {s.live && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />}
                  {s.label}
                </p>
                {s.sub && <p className="tabular mt-0.5 text-[11px] text-fg-subtle">{s.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ The first principles ============ */}
      <section className="relative border-t border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64"
          style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 4%, transparent), transparent)" }}
        />
        <div className="mx-auto max-w-5xl px-6 py-12">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-accent-fg">The framework</p>
          <h2 className="mt-2 text-center text-2xl font-bold tracking-tight text-fg sm:text-4xl">
            Six first principles
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fg-muted">
            Backed by research, stress-tested with my own money. Everything on this site follows from these.
          </p>

          <div className="mt-8">
            <Principles />
          </div>
        </div>
      </section>

      {/* ============ Portfolio lead-in — the proof ============ */}
      <section className="relative overflow-hidden border-y border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--accent) 6%, var(--bg)), var(--bg) 60%)" }}
        />
        <div
          aria-hidden
          className="drift pointer-events-none absolute -left-24 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 35%, transparent), transparent)" }}
        />
        <div
          aria-hidden
          className="drift-slow pointer-events-none absolute -right-16 top-0 -z-10 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in srgb, #0ea5e9 35%, transparent), transparent)" }}
        />

        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            {/* Narrative */}
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-fg shadow-[var(--shadow)]">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
                Live, not hypothetical
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-fg sm:text-5xl">
                The framework,
                <br />
                <span className="gradient-text">funded with my own money.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg leading-7 text-fg-muted">
                Every holding, every target weight, every gap I still need to close — updated as the real
                portfolio changes. Not a model. Not a backtest. Mine.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-lg)] transition-all hover:-translate-y-0.5 hover:opacity-95"
                >
                  Explore the full portfolio
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </div>

            {/* Abstract allocation stack */}
            <div className="relative overflow-visible">
              <AllocationStack slices={assetClass.slices} />
            </div>
          </div>
        </div>
      </section>

      {/* ============ Start here ============ */}
      <section className="border-t border-border bg-surface-2/50">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">Guides</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">Start here</h2>
              <p className="mt-2 text-fg-muted">The questions friends actually ask me, answered properly.</p>
            </div>
            <Link href="/learn" className="hidden text-sm font-semibold text-accent-fg hover:underline sm:block">
              All guides →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {guides.map((g, i) => (
              <Link
                key={g.href}
                href={g.href}
                className="rise group rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)] transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-lg)]"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-fg">
                    {g.tag}
                  </span>
                  <span className="inline-flex rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-fg-subtle">
                    Coming soon
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-fg group-hover:text-accent-fg">{g.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-fg-muted">{g.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Newsletter ============ */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-[var(--shadow)] sm:p-10">
          <div
            aria-hidden
            className="drift pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
          />
          <div className="relative grid items-center gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-fg">Learn as I learn</h2>
              <p className="mt-2 leading-7 text-fg-muted">
                New guides, portfolio updates, and the research behind them — straight to your inbox. Written for
                friends who kept asking, now open to everyone.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </main>
  );
}
