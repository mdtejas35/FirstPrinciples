// TEMPORARY showcase for picking the ∴ logo character. Delete once chosen.
import { site } from "@/lib/site";

function Tile({ children, size = 44 }: { children: React.ReactNode; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-[11px] bg-fg text-bg"
      style={{ width: size, height: size, borderRadius: size * 0.26 }}
    >
      {children}
    </span>
  );
}

// A — Constellation: premises + conclusion, connected into a triangle
const A = (s: number) => (
  <Tile size={s}>
    <svg width={s * 0.55} height={s * 0.55} viewBox="0 0 24 24" fill="none">
      <path d="M12 7 L7.5 16 L16.5 16 Z" stroke="currentColor" strokeWidth="1" opacity="0.32" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="2.5" fill="var(--accent)" />
      <circle cx="7.5" cy="16" r="2.1" fill="currentColor" />
      <circle cx="16.5" cy="16" r="2.1" fill="currentColor" />
    </svg>
  </Tile>
);

// B — Converging: two premises resolve upward into the accent conclusion
const B = (s: number) => (
  <Tile size={s}>
    <svg width={s * 0.55} height={s * 0.55} viewBox="0 0 24 24" fill="none">
      <path d="M7.5 16 L12 7.5 M16.5 16 L12 7.5" stroke="var(--accent)" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
      <circle cx="12" cy="7" r="2.7" fill="var(--accent)" />
      <circle cx="7.5" cy="16" r="2" fill="currentColor" />
      <circle cx="16.5" cy="16" r="2" fill="currentColor" />
    </svg>
  </Tile>
);

// C — Haloed conclusion: the insight, ringed
const C = (s: number) => (
  <Tile size={s}>
    <svg width={s * 0.55} height={s * 0.55} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="7" r="4.8" stroke="var(--accent)" strokeWidth="1" opacity="0.4" />
      <circle cx="12" cy="7" r="2.6" fill="var(--accent)" />
      <circle cx="7.5" cy="16" r="2" fill="currentColor" />
      <circle cx="16.5" cy="16" r="2" fill="currentColor" />
    </svg>
  </Tile>
);

// D — Ascending: staggered sizes, a sense of building up
const D = (s: number) => (
  <Tile size={s}>
    <svg width={s * 0.55} height={s * 0.55} viewBox="0 0 24 24" fill="none">
      <circle cx="6.5" cy="17" r="1.7" fill="currentColor" opacity="0.7" />
      <circle cx="12" cy="12.5" r="2.1" fill="currentColor" />
      <circle cx="17.5" cy="7" r="2.7" fill="var(--accent)" />
    </svg>
  </Tile>
);

const options = [
  { k: "A", name: "Constellation — connected triangle", render: A },
  { k: "B", name: "Converging — premises resolve upward", render: B },
  { k: "C", name: "Haloed conclusion — the insight, ringed", render: C },
  { k: "D", name: "Ascending — building up, diagonal", render: D },
];

export default function LogosPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold text-fg">∴ with character</h1>
      <p className="mt-1 text-sm text-fg-muted">Same three-dot &ldquo;therefore&rdquo; idea, four personalities. Pick a letter.</p>

      <div className="mt-8 space-y-3">
        {options.map((o) => (
          <div key={o.k} className="flex items-center gap-6 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)]">
            <span className="tabular w-4 text-lg font-bold text-fg-subtle">{o.k}</span>
            {o.render(64)}
            <div className="flex items-center gap-2.5">
              {o.render(36)}
              <span className="font-semibold tracking-tight text-fg">
                {site.name} <span className="text-xs font-normal text-fg-subtle">{site.byline}</span>
              </span>
            </div>
            <span className="ml-auto hidden text-right text-xs text-fg-subtle sm:block">{o.name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
