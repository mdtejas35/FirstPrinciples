"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import DarkModeToggle from "./DarkModeToggle";
import { useNewsletter } from "./Newsletter";
import { site } from "@/lib/site";

// mobileLabel renders below sm; the Home link hides entirely on mobile (logo covers it).
const links = [
  { href: "/", label: "Home", mobileHidden: true },
  { href: "/portfolio", label: "My Portfolio", mobileLabel: "Portfolio" },
  { href: "/learn", label: "Learn" },
  { href: "/tools", label: "Tools" },
];

export default function TopBar() {
  const pathname = usePathname();
  const { openModal } = useNewsletter();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" />
            </svg>
          </span>
          <span className="truncate">
            <span className="font-semibold tracking-tight text-fg">{site.name}</span>
            <span className="ml-1.5 hidden text-xs text-fg-subtle sm:inline">{site.byline}</span>
          </span>
        </Link>

        <nav className="flex items-center gap-0.5 text-sm sm:gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-2 py-1.5 font-medium transition-colors sm:px-3 ${
                l.mobileHidden ? "hidden sm:block" : ""
              } ${
                (l.href === "/" ? pathname === "/" : pathname.startsWith(l.href))
                  ? "bg-accent-soft text-accent-fg"
                  : "text-fg-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              {l.mobileLabel ? (
                <>
                  <span className="sm:hidden">{l.mobileLabel}</span>
                  <span className="hidden sm:inline">{l.label}</span>
                </>
              ) : (
                l.label
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            aria-label="Contact me"
            className="hidden h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:text-fg sm:grid"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6L22 7" />
            </svg>
          </a>
          <button
            onClick={openModal}
            className="rounded-lg bg-accent px-2.5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:px-3"
          >
            Subscribe
          </button>
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}
