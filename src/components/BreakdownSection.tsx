import { Breakdown } from "@/lib/portfolio";
import { componentsFor } from "@/lib/holdings";
import AllocationBars from "./AllocationBars";
import Callout from "./Callout";
import VideoEmbed from "./VideoEmbed";
import HoldingsCard from "./HoldingsCard";
import Collapsible from "./Collapsible";

export default function BreakdownSection({ data }: { data: Breakdown }) {
  const theme = data.theme;

  const gapCallout = (
    <Callout variant="target">
      <ol className="space-y-2.5">
        {data.gap.map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="tabular grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_20%,transparent)] text-[11px] font-bold leading-none text-accent-fg">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </Callout>
  );

  return (
    <section id={data.id} className="scroll-mt-24 py-5">
      <div
        className="rounded-3xl border p-5 sm:p-8"
        style={{
          borderColor: `color-mix(in srgb, ${theme} 22%, var(--border))`,
          background: `color-mix(in srgb, ${theme} 5%, var(--bg))`,
          ["--fade-bg" as string]: `color-mix(in srgb, ${theme} 5%, var(--bg))`,
        }}
      >
        {/* Header */}
        <div className="flex items-start gap-3">
          <span className="mt-1 h-7 w-1.5 shrink-0 rounded-full" style={{ background: theme }} />
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">{data.title}</h2>
            <p className="text-sm text-fg-subtle">Measured as {data.basis}.</p>
          </div>
        </div>

        {/* The thinking */}
        <div className="mt-6">
          <Callout variant="tip">{data.insight}</Callout>
        </div>

        {/* Current → Target bars */}
        <div className="mt-6 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)] sm:p-7">
          <AllocationBars slices={data.slices} />
        </div>

        {/* What's inside — every holding */}
        <HoldingsCard tabs={componentsFor(data.id)} />

        {/* The reasoning — the personal "why" */}
        {data.reasoning && (
          <div className="mt-9">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">The reasoning</h3>
            <Collapsible collapsedHeight={380} moreLabel="Read the full reasoning">
            <div className="mt-4 space-y-7">
              {data.reasoning.map((r, i) => (
                <div key={i}>
                  <h4 className="text-lg font-semibold text-fg">{r.heading}</h4>
                  {(Array.isArray(r.body) ? r.body : r.body.split("\n\n")).map((para, k) => (
                    <p key={k} className={`text-[15px] leading-7 text-fg-muted ${k === 0 ? "mt-1.5" : "mt-3"}`}>
                      {para}
                    </p>
                  ))}
                  {r.bullets && (
                    <ul className="mt-3 space-y-2">
                      {r.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2.5 text-[15px] leading-7 text-fg-muted">
                          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {r.links && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {r.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-accent-fg transition-colors hover:border-border-strong"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <path d="M15 3h6v6M10 14 21 3" />
                          </svg>
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                  {r.video && <VideoEmbed id={r.video.id} title={r.video.title} />}
                </div>
              ))}

              {/* How I'll close the gap — revealed with the full reasoning */}
              {gapCallout}
            </div>
            </Collapsible>
          </div>
        )}

        {/* No reasoning yet → show the gap plan directly */}
        {!data.reasoning && <div className="mt-9">{gapCallout}</div>}
      </div>
    </section>
  );
}
