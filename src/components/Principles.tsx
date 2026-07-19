"use client";

import { useRef } from "react";

// Premium principle cards: frosted surface, hairline border that lights up,
// and a soft spotlight that follows the cursor (Stripe-style).
const beliefs = [
  {
    n: "01",
    title: "Risk is missing your goals",
    g: ["#10b981", "#06b6d4"],
    body: "Not a red year. Real risk is a portfolio that quietly fails to grow enough to fund your life.",
    icon: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 8v4l3 3" />,
  },
  {
    n: "02",
    title: "Inflation is the enemy",
    g: ["#f59e0b", "#f43f5e"],
    body: "Volatility is uncomfortable. Losing to inflation is fatal. I optimise against the second one.",
    icon: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  },
  {
    n: "03",
    title: "Equity, globally",
    g: ["#0ea5e9", "#6366f1"],
    body: "~100% equity, spread across the world. Domestic and global stocks smooth each other better than bonds do.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2c3 3.5 3 16.5 0 20-3-3.5-3-16.5 0-20" />
      </>
    ),
  },
  {
    n: "04",
    title: "Evidence over emotion",
    g: ["#8b5cf6", "#0ea5e9"],
    body: "Decades of research — not tips, trends, or gut feel — decide how every rupee is allocated.",
    icon: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />,
  },
  {
    n: "05",
    title: "10+ year horizon",
    g: ["#14b8a6", "#10b981"],
    body: "Compounding needs time. Every equity decision here assumes a decade or more of patience.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l2.5 2.5" />
      </>
    ),
  },
  {
    n: "06",
    title: "Shown, not sold",
    g: ["#d946ef", "#8b5cf6"],
    body: "My real portfolio is public — every allocation, every reason. Not advice; a working example to learn from.",
    icon: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

function Card({ b, delay }: { b: (typeof beliefs)[number]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="rise group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] hover:shadow-[var(--shadow-lg)]"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* static gradient art — unique per card */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-90"
        style={{ background: `radial-gradient(closest-side, ${b.g[0]}, transparent)`, opacity: 0.3 }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-8 -top-6 h-20 w-20 rounded-full blur-2xl"
        style={{ background: `radial-gradient(closest-side, ${b.g[1]}, transparent)`, opacity: 0.22 }}
      />
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 9%, transparent), transparent 65%)",
        }}
      />
      {/* faint numeral watermark */}
      <span
        aria-hidden
        className="tabular pointer-events-none absolute -right-1 -top-3 select-none text-[76px] font-bold leading-none text-fg"
        style={{ opacity: 0.045 }}
      >
        {b.n}
      </span>

      <div className="relative">
        <span
          className="inline-grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2/70 backdrop-blur-sm transition-colors duration-300"
          style={{ color: b.g[0], borderColor: `color-mix(in srgb, ${b.g[0]} 30%, var(--border))` }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {b.icon}
          </svg>
        </span>
        <h3 className="mt-4 font-semibold tracking-tight text-fg">{b.title}</h3>
        <p className="mt-1.5 text-sm leading-6 text-fg-muted">{b.body}</p>
      </div>
    </div>
  );
}

export default function Principles() {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {beliefs.map((b, i) => (
        <Card key={b.n} b={b} delay={i * 60} />
      ))}
    </div>
  );
}
