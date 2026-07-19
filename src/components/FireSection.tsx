"use client";

import { useMemo, useState } from "react";
import { totals, inrShort } from "@/lib/portfolio";

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-fg">{label}</label>
        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface px-2 py-1 text-sm">
          {prefix && <span className="text-fg-subtle">{prefix}</span>}
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(Number(e.target.value))}
            className="tabular w-24 bg-transparent text-right text-fg outline-none"
          />
          {suffix && <span className="text-fg-subtle">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--accent)]"
      />
    </div>
  );
}

function Stat({ label, value, accent, sub }: { label: string; value: string; accent?: boolean; sub?: string }) {
  return (
    <div className={`rounded-xl border p-4 shadow-[var(--shadow)] ${accent ? "border-transparent bg-accent-soft" : "border-border bg-surface"}`}>
      <p className={`text-xs font-medium uppercase tracking-wide ${accent ? "text-accent-fg" : "text-fg-subtle"}`}>{label}</p>
      <p className={`tabular mt-1 text-2xl font-bold ${accent ? "text-accent-fg" : "text-fg"}`}>{value}</p>
      {sub && <p className="tabular mt-0.5 text-xs text-fg-muted">{sub}</p>}
    </div>
  );
}

export default function FireSection() {
  // Growth
  const [horizon, setHorizon] = useState(20);
  const [sip, setSip] = useState(100000);
  const [stepUp, setStepUp] = useState(10);
  const [cagr, setCagr] = useState(12);
  // Retirement
  const [expense, setExpense] = useState(75000);
  const [inflation, setInflation] = useState(6);
  const [swr, setSwr] = useState(4);
  const [lastYears, setLastYears] = useState(40);

  const d = useMemo(() => {
    const start = totals.netWorth;
    const mRate = Math.pow(1 + cagr / 100, 1 / 12) - 1;
    const annualExp = expense * 12;
    const mult = 100 / swr;
    const fireToday = annualExp * mult;

    const nw: number[] = [start];
    let bal = start;
    let s = sip;
    for (let y = 1; y <= 60; y++) {
      for (let m = 0; m < 12; m++) bal = bal * (1 + mRate) + s;
      nw.push(bal);
      s = s * (1 + stepUp / 100);
    }
    const fireAt = (y: number) => annualExp * Math.pow(1 + inflation / 100, y) * mult;

    let fiYear: number | null = null;
    for (let y = 0; y <= 60; y++) {
      if (nw[y] >= fireAt(y)) {
        fiYear = y;
        break;
      }
    }

    const projected = nw[Math.min(horizon, 60)];

    let depletion: { survived: boolean; ending: number; depAt: number | null } | null = null;
    if (fiYear !== null) {
      let c = nw[fiYear];
      let w = annualExp * Math.pow(1 + inflation / 100, fiYear);
      let survived = true;
      let depAt: number | null = null;
      for (let i = 0; i < lastYears; i++) {
        c = c - w;
        if (c < 0) {
          survived = false;
          depAt = i;
          break;
        }
        c = c * (1 + cagr / 100);
        w = w * (1 + inflation / 100);
      }
      depletion = { survived, ending: c, depAt };
    }

    const chart: { y: number; nw: number; fire: number }[] = [];
    for (let y = 0; y <= horizon; y++) chart.push({ y, nw: nw[y], fire: fireAt(y) });

    return { fireToday, mult, fiYear, projected, depletion, chart, nw };
  }, [horizon, sip, stepUp, cagr, expense, inflation, swr, lastYears]);

  // Chart geometry
  const W = 680,
    H = 280,
    pad = { l: 52, r: 14, t: 14, b: 26 };
  const iw = W - pad.l - pad.r,
    ih = H - pad.t - pad.b;
  const xMax = horizon || 1;
  const yMax = Math.max(...d.chart.map((c) => Math.max(c.nw, c.fire)), 1);
  const X = (y: number) => pad.l + (y / xMax) * iw;
  const Y = (v: number) => pad.t + ih - (v / yMax) * ih;
  const nwLine = d.chart.map((c, i) => `${i ? "L" : "M"} ${X(c.y)} ${Y(c.nw)}`).join(" ");
  const nwArea = `${nwLine} L ${X(xMax)} ${pad.t + ih} L ${pad.l} ${pad.t + ih} Z`;
  const fireLine = d.chart.map((c, i) => `${i ? "L" : "M"} ${X(c.y)} ${Y(c.fire)}`).join(" ");
  const crore = (v: number) => `₹${(v / 1_00_00_000).toFixed(1)}Cr`;
  const showFiDot = d.fiYear !== null && d.fiYear <= horizon;

  return (
    <section id="projection" className="scroll-mt-24 py-5">
      <div
        className="rounded-3xl border p-5 sm:p-8"
        style={{
          borderColor: "color-mix(in srgb, #10b981 22%, var(--border))",
          background: "color-mix(in srgb, #10b981 5%, var(--bg))",
        }}
      >
        <div className="flex items-start gap-3">
          <span className="mt-1 h-7 w-1.5 shrink-0 rounded-full bg-accent" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">Reaching financial independence</h2>
            <p className="text-sm text-fg-subtle">Play with the numbers. Everything below updates live.</p>
          </div>
        </div>

        {/* Inputs */}
        <div className="mt-6 grid gap-6 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)] sm:grid-cols-2 sm:p-7">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">Growth</p>
            <Field label="Monthly SIP" value={sip} onChange={setSip} min={0} max={500000} step={5000} prefix="₹" />
            <Field label="Annual SIP step-up" value={stepUp} onChange={setStepUp} min={0} max={25} step={1} suffix="%" />
            <Field label="Assumed portfolio CAGR" value={cagr} onChange={setCagr} min={4} max={20} step={0.5} suffix="%" />
            <Field label="Projection horizon" value={horizon} onChange={setHorizon} min={1} max={50} step={1} suffix="yrs" />
          </div>
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">Retirement</p>
            <Field label="Current monthly expenses" value={expense} onChange={setExpense} min={0} max={500000} step={5000} prefix="₹" />
            <Field label="Inflation" value={inflation} onChange={setInflation} min={0} max={12} step={0.5} suffix="%" />
            <Field label="Safe withdrawal rate" value={swr} onChange={setSwr} min={2} max={8} step={0.5} suffix="%" />
            <Field label="Years the money must last" value={lastYears} onChange={setLastYears} min={10} max={60} step={1} suffix="yrs" />
          </div>
        </div>

        {/* Outputs */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat label={`Net worth in ${horizon} yrs`} value={inrShort(d.projected)} />
          <Stat label="FIRE number (today)" value={inrShort(d.fireToday)} sub={`${d.mult.toFixed(0)}× annual expenses`} />
          <Stat
            label="You reach FI in"
            value={d.fiYear === null ? "60+ yrs" : `${d.fiYear} yrs`}
            accent
            sub={d.fiYear !== null ? `around ${d.fiYear}‑year mark` : "raise SIP or CAGR"}
          />
          <Stat
            label={`Lasts ${lastYears} yrs?`}
            value={d.depletion === null ? "—" : d.depletion.survived ? "Yes" : "No"}
            sub={
              d.depletion === null
                ? "not yet at FI"
                : d.depletion.survived
                ? `~${inrShort(d.depletion.ending)} left`
                : `runs out year ${d.depletion.depAt}`
            }
          />
        </div>

        {/* Chart */}
        <div className="mt-6 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)]">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
            <defs>
              <linearGradient id="nwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 0.25, 0.5, 0.75, 1].map((f, i) => (
              <g key={i}>
                <line x1={pad.l} y1={Y(f * yMax)} x2={W - pad.r} y2={Y(f * yMax)} stroke="var(--border)" />
                <text x={pad.l - 8} y={Y(f * yMax) + 3} textAnchor="end" fontSize="10" className="tabular fill-[var(--fg-subtle)]">
                  {crore(f * yMax)}
                </text>
              </g>
            ))}
            {[0, Math.round(xMax / 2), xMax].map((yr) => (
              <text key={yr} x={X(yr)} y={H - 8} textAnchor="middle" fontSize="10" className="tabular fill-[var(--fg-subtle)]">
                Yr {yr}
              </text>
            ))}
            <path d={nwArea} fill="url(#nwFill)" />
            <path d={nwLine} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <path d={fireLine} fill="none" stroke="var(--neg)" strokeWidth="2" strokeDasharray="5 4" />
            {showFiDot && d.fiYear !== null && (
              <g>
                <line x1={X(d.fiYear)} y1={pad.t} x2={X(d.fiYear)} y2={pad.t + ih} stroke="var(--accent)" strokeDasharray="3 3" />
                <circle cx={X(d.fiYear)} cy={Y(d.nw[d.fiYear])} r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="3" />
              </g>
            )}
          </svg>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-fg-muted">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-sm bg-accent" />Net worth</span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-[var(--neg)]" />FIRE number (rising with inflation)</span>
            {showFiDot && <span className="text-accent-fg">Curves cross at year {d.fiYear} — that&apos;s when you&apos;re free.</span>}
          </div>
        </div>

        <p className="mt-4 text-xs text-fg-subtle">
          Illustrative only. The FIRE number uses the {d.mult.toFixed(0)}× rule ({swr}% safe withdrawal); the
          &ldquo;lasts&rdquo; check draws inflation-adjusted expenses while the remaining corpus keeps compounding
          at your assumed CAGR. Real markets don&apos;t move in straight lines.
        </p>
      </div>
    </section>
  );
}
