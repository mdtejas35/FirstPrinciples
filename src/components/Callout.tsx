import { ReactNode } from "react";

type Variant = "note" | "tip" | "target";

const styles: Record<Variant, { ring: string; icon: ReactNode; label: string }> = {
  note: {
    ring: "border-border bg-surface-2",
    label: "Note",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
  tip: {
    ring: "border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-accent-soft",
    label: "The thinking",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1h6c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
  target: {
    ring: "border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-accent-soft",
    label: "How I'll close the gap",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
};

export default function Callout({
  variant = "note",
  title,
  children,
}: {
  variant?: Variant;
  title?: string;
  children: ReactNode;
}) {
  const s = styles[variant];
  const accented = variant !== "note";
  return (
    <div className={`rounded-xl border ${s.ring} p-4 sm:p-5`}>
      <div className="flex items-center gap-2">
        <span className={accented ? "text-accent-fg" : "text-fg-subtle"}>{s.icon}</span>
        <span className={`text-xs font-semibold uppercase tracking-wide ${accented ? "text-accent-fg" : "text-fg-subtle"}`}>
          {title ?? s.label}
        </span>
      </div>
      <div className="mt-2 text-[15px] leading-7 text-fg-muted">{children}</div>
    </div>
  );
}
