"use client";

import { useState } from "react";
import { nav } from "./Sidebar";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const groups = Array.from(new Set(nav.map((n) => n.group)));

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-fg-muted lg:hidden"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto border-r border-border bg-bg p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold text-fg">Contents</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-8 w-8 place-items-center rounded-lg text-fg-muted hover:bg-surface-2"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="space-y-5">
              {groups.map((g) => (
                <div key={g}>
                  <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-widest text-fg-subtle">{g}</p>
                  <ul className="space-y-0.5">
                    {nav
                      .filter((n) => n.group === g)
                      .map((n) => (
                        <li key={n.id}>
                          <a
                            href={`#${n.id}`}
                            onClick={() => setOpen(false)}
                            className="block rounded-md px-2 py-1.5 text-sm text-fg-muted hover:bg-surface-2 hover:text-fg"
                          >
                            {n.label}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
