"use client";

import Gate from "@/components/Gate";
import FireSection from "@/components/FireSection";

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-fg">Tools</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Am I on track for financial independence?
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-fg-muted">
        The exact calculator I use on my own numbers: project your net worth, find your FIRE number, and see
        the year the two curves cross. Everything runs in your browser — nothing you type is stored or sent
        anywhere.
      </p>

      <div className="mt-8">
        <Gate teaser="Drop your email and the calculator unlocks instantly — plus new tools and guides as I build them.">
          <FireSection />
        </Gate>
      </div>
    </main>
  );
}
