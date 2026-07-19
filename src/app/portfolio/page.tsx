import type { Metadata } from "next";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import BreakdownSection from "@/components/BreakdownSection";
import HeroArt from "@/components/HeroArt";
import GlobalLadder from "@/components/GlobalLadder";
import LockedValue from "@/components/LockedValue";
import PortfolioGate from "@/components/PortfolioGate";
import { assetClass, directIndirect, activePassive, geography, totals, meta, inrShort } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "My real portfolio — First Principles Money",
  description:
    "My actual portfolio, in public: asset allocation, geography, direct stocks vs funds, active vs passive — current vs target, and the reasoning behind every decision.",
};

export default function PortfolioPage() {
  return (
    <PortfolioGate>
    <div className="mx-auto flex max-w-[1400px]">
      <Sidebar />

      <main className="min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl">
          {/* Mobile section menu */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <MobileNav />
            <span className="text-sm text-fg-muted">On this page</span>
          </div>

          {/* Hero */}
          <section id="overview" className="scroll-mt-24 relative">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                backgroundImage: "radial-gradient(var(--border-strong) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 35% 0%, black, transparent)",
                maskImage: "radial-gradient(ellipse 70% 60% at 35% 0%, black, transparent)",
                opacity: 0.5,
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[38rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
            />
            <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">
                  My real portfolio · updated {meta.asOf}
                </p>
                <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-fg sm:text-5xl">
                  All in on equity.
                  <br />
                  <span
                    style={{
                      background: "linear-gradient(90deg, #10b981, #0ea5e9)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    Globally diversified.
                  </span>
                </h1>
                <p className="mt-5 text-lg leading-8 text-fg-muted">
                  Volatility is fine. Losing to inflation isn&apos;t. So I&apos;ve made one research-backed
                  bet: <span className="font-semibold text-fg">~100% equity, globally diversified, held for
                  10+ years.</span>
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <div className="hidden lg:block">
                  <HeroArt />
                </div>
                <div className="rounded-lg border border-border bg-surface px-4 py-3 shadow-[var(--shadow)]">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-medium text-fg-muted">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="translate-y-[2px] text-accent-fg">
                        <path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" />
                      </svg>
                      Net worth
                    </span>
                    <LockedValue className="inline-flex items-baseline gap-0.5 text-xl font-bold text-fg">
                      <span className="text-sm font-semibold text-fg-muted">₹</span>
                      {inrShort(totals.netWorth).replace("₹", "")}
                    </LockedValue>
                  </div>
                  <p className="mt-1 text-right text-[11px] text-fg-subtle">Tracking my market portfolio</p>
                </div>
              </div>
            </div>
          </section>

          <BreakdownSection data={assetClass} />

          <BreakdownSection data={geography} />
          <GlobalLadder />

          <BreakdownSection data={directIndirect} />
          <BreakdownSection data={activePassive} />

          {/* CTA to the gated calculator */}
          <section className="py-5">
            <div className="rounded-3xl border border-border bg-surface p-8 text-center shadow-[var(--shadow)]">
              <h2 className="text-2xl font-bold tracking-tight text-fg">Am I on track?</h2>
              <p className="mx-auto mt-2 max-w-lg text-fg-muted">
                The calculator I use to project this portfolio against my FIRE number — try it on your own
                numbers.
              </p>
              <Link
                href="/tools"
                className="mt-5 inline-block rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Open the calculator
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
    </PortfolioGate>
  );
}
