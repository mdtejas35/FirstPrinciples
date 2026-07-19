"use client";

import { useState } from "react";
import { ComponentTab } from "@/lib/holdings";
import { inrShort } from "@/lib/portfolio";

const PREVIEW_ROWS = 5;

export default function HoldingsCard({ tabs, title }: { tabs: ComponentTab[]; title?: string }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  if (!tabs.length) return null;

  const tab = tabs[active];
  const total = tab.holdings.reduce((s, h) => s + h.value, 0) || 1;
  const sorted = [...tab.holdings].sort((a, b) => b.value - a.value);
  const collapsible = sorted.length > PREVIEW_ROWS;
  const visible = expanded || !collapsible ? sorted : sorted.slice(0, PREVIEW_ROWS);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)]">
      <div className="px-5 pt-4">
        <h3 className="text-sm font-semibold text-fg">{title ?? "What's inside"}</h3>
        <p className="mt-0.5 text-sm text-fg-muted">
          Every holding in this breakdown, with live numbers.{" "}
          <span className="text-xs text-fg-subtle">Personal record — not recommendations.</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-1">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              onClick={() => {
                setActive(i);
                setExpanded(false);
              }}
              className={`-mb-px whitespace-nowrap rounded-t-lg border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                i === active ? "border-accent text-accent-fg" : "border-transparent text-fg-muted hover:text-fg"
              }`}
            >
              {t.label}
              <span className="tabular ml-1.5 text-xs text-fg-subtle">{t.holdings.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border-t border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-fg-subtle">
              <th className="px-5 py-3 font-medium">Holding</th>
              <th className="px-5 py-3 text-right font-medium">Value</th>
              <th className="px-5 py-3 text-right font-medium">Weight</th>
              <th className="px-5 py-3 text-right font-medium">P&amp;L</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((h) => (
              <tr key={h.name} className="border-b border-border last:border-0">
                <td className="px-5 py-3">
                  <div className="font-medium text-fg">{h.name}</div>
                  <div className="tabular text-xs text-fg-subtle">
                    {[h.symbol, h.marketCap, h.sector].filter(Boolean).join(" · ")}
                  </div>
                </td>
                <td className="tabular px-5 py-3 text-right text-fg-muted">{inrShort(h.value)}</td>
                <td className="tabular px-5 py-3 text-right text-fg-muted">{((h.value / total) * 100).toFixed(1)}%</td>
                <td className="tabular px-5 py-3 text-right" style={{ color: h.pnlPct >= 0 ? "var(--pos)" : "var(--neg)" }}>
                  {h.pnlPct >= 0 ? "+" : ""}
                  {h.pnlPct}%
                </td>
              </tr>
            ))}
            {collapsible && (
              <tr>
                <td colSpan={4} className="px-5 py-2">
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:underline"
                  >
                    {expanded ? "Show less" : `Show all ${sorted.length} holdings`}
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </td>
              </tr>
            )}
            <tr className="bg-surface-2 font-semibold">
              <td className="px-5 py-3 text-fg">Total</td>
              <td className="tabular px-5 py-3 text-right text-fg">{inrShort(total)}</td>
              <td className="tabular px-5 py-3 text-right text-fg-subtle">100%</td>
              <td className="px-5 py-3" />
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
