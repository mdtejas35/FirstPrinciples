// TEMPORARY showcase for picking a logo. Delete once chosen.
import { site } from "@/lib/site";

function Tile({ children, mono, grad }: { children: React.ReactNode; mono?: boolean; grad?: boolean }) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-[11px] ${mono ? "bg-fg text-bg" : ""} ${grad ? "text-white" : ""}`}
      style={grad ? { background: "linear-gradient(135deg, #10b981, #0ea5e9)" } : !mono ? { border: "1px solid var(--border)", background: "var(--surface)" } : undefined}
    >
      {children}
    </span>
  );
}

// 1 — F. monogram (current)
const FDot = (
  <Tile mono>
    <span className="font-bold leading-none tracking-tighter" style={{ fontSize: 24 }}>
      F<span className="text-accent">.</span>
    </span>
  </Tile>
);

// 2 — FP gradient wordmark tile
const FP = (
  <Tile grad>
    <span className="font-bold leading-none tracking-tight" style={{ fontSize: 17 }}>
      FP
    </span>
  </Tile>
);

// 3 — Therefore (∴) — the logic/first-principles symbol
const Therefore = (
  <Tile mono>
    <svg width="22" height="22" viewBox="0 0 24 24">
      <circle cx="12" cy="7" r="2.1" fill="var(--accent)" />
      <circle cx="7.5" cy="16" r="2.1" fill="currentColor" />
      <circle cx="16.5" cy="16" r="2.1" fill="currentColor" />
    </svg>
  </Tile>
);

// 4 — Prism / peak (gradient stroke)
const Prism = (
  <Tile>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="pg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <path d="M12 4 L20 19 L4 19 Z" stroke="url(#pg)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="4" r="1.6" fill="#10b981" />
    </svg>
  </Tile>
);

// 5 — Foundation bars (gradient) — building up from first principles
const Bars = (
  <Tile>
    <svg width="24" height="24" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <rect x="4" y="16" width="16" height="3" rx="1.5" fill="url(#bg1)" />
      <rect x="7" y="11" width="10" height="3" rx="1.5" fill="url(#bg1)" opacity="0.8" />
      <rect x="9.5" y="6" width="5" height="3" rx="1.5" fill="url(#bg1)" opacity="0.6" />
    </svg>
  </Tile>
);

// 6 — Node (core principle + orbit), monochrome with accent core
const Node = (
  <Tile mono>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.6" fill="var(--accent)" />
      <ellipse cx="12" cy="12" rx="9" ry="4" stroke="currentColor" strokeWidth="1.4" transform="rotate(-25 12 12)" />
      <circle cx="19" cy="8.5" r="1.4" fill="currentColor" />
    </svg>
  </Tile>
);

const options = [
  { n: 1, name: "F. monogram (current)", mark: FDot },
  { n: 2, name: "FP gradient", mark: FP },
  { n: 3, name: "∴ Therefore (logic symbol)", mark: Therefore },
  { n: 4, name: "Prism / peak", mark: Prism },
  { n: 5, name: "Foundation bars", mark: Bars },
  { n: 6, name: "Orbit node", mark: Node },
];

export default function LogosPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold text-fg">Logo options</h1>
      <p className="mt-1 text-sm text-fg-muted">Pick a number. Each shown as the mark, and in the header lockup.</p>

      <div className="mt-8 space-y-3">
        {options.map((o) => (
          <div key={o.n} className="flex items-center gap-5 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow)]">
            <span className="tabular w-5 text-sm font-bold text-fg-subtle">{o.n}</span>
            {o.mark}
            <div className="flex items-center gap-2.5">
              {o.mark}
              <span className="font-semibold tracking-tight text-fg">
                {site.name} <span className="text-xs font-normal text-fg-subtle">{site.byline}</span>
              </span>
            </div>
            <span className="ml-auto text-xs text-fg-subtle">{o.name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
