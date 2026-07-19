"use client";

import { ReactNode } from "react";
import { useNewsletter } from "./Newsletter";

// Net-worth tease: blurred until the reader subscribes; the lock opens the
// newsletter modal. Unlocks instantly (localStorage) after subscribing.
export default function LockedValue({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { subscribed, hydrated, openModal } = useNewsletter();

  // Reserve layout space but show nothing until we know the subscribe state,
  // so subscribed visitors don't see a blur → reveal flash.
  if (!hydrated) {
    return <span className={`tabular invisible ${className}`}>{children}</span>;
  }

  if (subscribed) {
    return <span className={`tabular ${className}`}>{children}</span>;
  }

  return (
    <button
      onClick={openModal}
      aria-label="Subscribe to reveal"
      title="Subscribe to reveal"
      className={`group inline-flex items-center gap-1.5 ${className}`}
    >
      <span aria-hidden className="tabular select-none blur-[7px] transition-[filter] group-hover:blur-[5px]">
        {children}
      </span>
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-fg transition-transform group-hover:scale-110">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      </span>
    </button>
  );
}
