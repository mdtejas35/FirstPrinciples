"use client";

import { ReactNode } from "react";
import { NewsletterForm, useNewsletter } from "./Newsletter";

const previewPoints = [
  "Asset allocation — current vs target, ₹ and %",
  "Geography — India, US, developed ex-US, emerging",
  "Direct stocks vs funds, active vs passive",
  "The reasoning behind every decision",
];

// Hard gate: nothing in `children` (the real portfolio page) renders or
// ships to the client until the reader has subscribed.
export default function PortfolioGate({ children }: { children: ReactNode }) {
  const { subscribed, hydrated } = useNewsletter();

  // Until localStorage has been read, render a neutral placeholder so returning
  // subscribers never see the gate flash before their unlock is detected.
  if (!hydrated) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
    );
  }

  if (subscribed) return <>{children}</>;

  return (
    <main className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-[var(--shadow-lg)] sm:p-10">
        <div
          aria-hidden
          className="drift pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
        />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-fg">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            My real portfolio
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
            One email, and it&apos;s all yours.
          </h1>
          <p className="mt-3 leading-7 text-fg-muted">
            Every holding, every target, and the reasoning behind each one — free, forever. I just ask for an
            email so I know who&apos;s reading and can send new guides as I write them.
          </p>

          <ul className="mt-6 space-y-2.5">
            {previewPoints.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-fg-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-accent-fg">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-border bg-surface-2/60 p-5">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </main>
  );
}
