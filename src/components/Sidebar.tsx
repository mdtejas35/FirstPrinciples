"use client";

import { useEffect, useState } from "react";

export const nav = [
  { id: "overview", label: "Overview", group: "Start" },
  { id: "asset-class", label: "Asset allocation", group: "Breakdowns" },
  { id: "geography", label: "Geography", group: "Breakdowns" },
  { id: "direct-vs-mf", label: "Direct vs Funds", group: "Breakdowns" },
  { id: "active-vs-passive", label: "Active vs Passive", group: "Breakdowns" },
];

export default function Sidebar() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const groups = Array.from(new Set(nav.map((n) => n.group)));

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto border-r border-border px-4 py-8 lg:block">
      <nav className="space-y-6">
        {groups.map((g) => (
          <div key={g}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-fg-subtle">{g}</p>
            <ul className="space-y-0.5">
              {nav
                .filter((n) => n.group === g)
                .map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                        active === n.id
                          ? "bg-accent-soft font-medium text-accent-fg"
                          : "text-fg-muted hover:bg-surface-2 hover:text-fg"
                      }`}
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
