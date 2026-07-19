"use client";

import { ReactNode, useState } from "react";

// Clamps tall content with a fade-out; reader expands on demand.
export default function Collapsible({
  children,
  collapsedHeight = 360,
  moreLabel = "Read more",
  lessLabel = "Show less",
}: {
  children: ReactNode;
  collapsedHeight?: number;
  moreLabel?: string;
  lessLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div
        className="relative overflow-hidden transition-[max-height] duration-300"
        style={{ maxHeight: open ? "none" : collapsedHeight }}
      >
        {children}
        {!open && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
            style={{ background: "linear-gradient(180deg, transparent, var(--fade-bg, var(--bg)))" }}
          />
        )}
      </div>
      <button
        onClick={() => setOpen(!open)}
        className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-accent-fg transition-colors hover:border-border-strong"
      >
        {open ? lessLabel : moreLabel}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
