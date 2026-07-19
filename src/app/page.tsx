import Link from "next/link";
import { totals, meta, assetClass, inrShort } from "@/lib/portfolio";
import { NewsletterForm } from "@/components/Newsletter";
import Principles from "@/components/Principles";
import AllocationBars from "@/components/AllocationBars";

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

const stats = [
  { label: "Tracking my market portfolio", value: inrShort(totals.netWorth), live: true },
  { label: "Target global equity", value: "40%" },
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
                <p className="tabular text-2xl font-bold text-fg">{s.value}</p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-medium text-fg-muted">
                  {s.live && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />}
                  {s.label}
                </p>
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

      {/* ============ Skin in the game — portfolio lead-in ============ */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-lg)]">
            {/* ambient glow + grid texture */}
            <div
              aria-hidden
              className="drift-slow pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(var(--border-strong) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                WebkitMaskImage: "radial-gradient(ellipse 60% 80% at 0% 50%, black, transparent)",
                maskImage: "radial-gradient(ellipse 60% 80% at 0% 50%, black, transparent)",
                opacity: 0.4,
              }}
            />

            <div className="relative grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
              {/* Narrative */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">Skin in the game</p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
                  I don&apos;t just write it.
                  <br />
                  <span className="gradient-text">I run my money on it.</span>
                </h2>
                <p className="mt-4 max-w-md leading-7 text-fg-muted">
                  My entire portfolio is public on this site — every holding, every target weight, and the
                  reasoning behind each decision. Watch the framework work in real time, gaps and all.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href="/portfolio"
                    className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-lg)] transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    Explore the portfolio
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </Link>
                  <span className="tabular inline-flex items-baseline gap-1 text-sm text-fg-muted">
                    <span className="pulse-dot mr-1 inline-block h-1.5 w-1.5 self-center rounded-full bg-accent" />
                    <span className="text-lg font-bold text-fg">{inrShort(totals.netWorth)}</span>
                    tracked live
                  </span>
                </div>
              </div>

              {/* Live allocation preview */}
              <div className="rounded-2xl border border-border bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] p-5 shadow-[var(--shadow)] backdrop-blur-sm sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-fg">Asset allocation — now vs target</p>
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-xs text-fg-subtle">
                    {meta.asOf}
                  </span>
                </div>
                <AllocationBars slices={assetClass.slices} />
              </div>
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
