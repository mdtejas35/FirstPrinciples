"use client";

import { ReactNode } from "react";
import { NewsletterForm, useNewsletter } from "./Newsletter";

// Soft gate: children render blurred + non-interactive until the reader
// subscribes (localStorage flag). Lead capture, not security.
export default function Gate({
  children,
  teaser,
}: {
  children: ReactNode;
  teaser?: string;
}) {
  const { subscribed } = useNewsletter();

  if (subscribed) return <>{children}</>;

  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none select-none blur-md" style={{ minHeight: 260 }}>
        {children}
      </div>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-border bg-bg p-6 shadow-[var(--shadow-lg)]">
          <h3 className="text-lg font-bold text-fg">Read the full breakdown</h3>
          <p className="mt-1 text-sm text-fg-muted">
            {teaser ?? "Drop your email and the rest unlocks instantly — plus you'll get new guides as I write them."}
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
