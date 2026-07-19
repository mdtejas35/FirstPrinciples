import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Learn — First Principles Money",
  description:
    "Plain-English guides to evidence-based investing: going global from India, asset allocation, factor investing, and active vs passive.",
};

const guides = [
  {
    id: "geography",
    tag: "Most asked",
    title: "Investing globally from India",
    status: "In progress",
    summary:
      "Why global diversification smooths returns better than bonds, which routes actually work from India (IndMoney vs IBKR vs Vested), what the ₹10 lakh / 20% TCS rule really costs you, and how to think about US-listed vs Irish ETFs.",
    fromPortfolio: "/portfolio#geography",
  },
  {
    id: "asset-allocation",
    tag: "Foundations",
    title: "Asset allocation, simplified",
    status: "In progress",
    summary:
      "The case for a high-equity allocation over long horizons, what a debt sleeve is actually for (goals and emergencies, not hedging), why arbitrage funds beat FDs on tax, and an honest look at gold.",
    fromPortfolio: "/portfolio#asset-class",
  },
  {
    id: "factors",
    tag: "Deep dive",
    title: "Beyond the index: factor investing",
    status: "Planned",
    summary:
      "What the Fama-French five-factor research actually says, why small + value + profitable tilts have been rewarded, and how funds like Avantis and Dimensional put the evidence to work.",
    fromPortfolio: "/portfolio#geography",
  },
  {
    id: "active-passive",
    tag: "Foundations",
    title: "Active vs passive, honestly",
    status: "Planned",
    summary:
      "Where low-cost indexing is unbeatable, the few places paying for active management can make sense, and a framework for deciding which side of the line a fund sits on.",
    fromPortfolio: "/portfolio#active-vs-passive",
  },
];

export default function LearnPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">Knowledge base</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">Learn</h1>
      <p className="mt-3 max-w-2xl leading-7 text-fg-muted">
        Plain-English guides to the questions I get asked most. Each one is educational — the why and the how,
        never a recommendation. Every guide links back to my{" "}
        <Link href="/portfolio" className="font-medium text-accent-fg hover:underline">
          real portfolio
        </Link>{" "}
        so you can see the ideas in practice.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <article
            key={g.id}
            id={g.id}
            className="scroll-mt-24 flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow)]"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-fg">
                {g.tag}
              </span>
              <span className="inline-flex rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-fg-subtle">
                Coming soon
              </span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-fg">{g.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-fg-muted">{g.summary}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <Link href={g.fromPortfolio} className="text-sm font-semibold text-accent-fg hover:underline">
                See it in my portfolio →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid items-center gap-8 rounded-3xl border border-border bg-surface p-8 shadow-[var(--shadow)] sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-fg">Get each guide as it ships</h2>
          <p className="mt-2 text-sm leading-6 text-fg-muted">
            I&apos;m writing these one by one. Subscribe and they land in your inbox first — plus you can tell
            me which question to answer next.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </main>
  );
}
