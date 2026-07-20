"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { site } from "@/lib/site";

const KEY = "fpm-subscribed";

type Ctx = {
  subscribed: boolean;
  hydrated: boolean; // false until localStorage has been read on the client
  modalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  markSubscribed: () => void;
};

const NewsletterCtx = createContext<Ctx | null>(null);

export function useNewsletter() {
  const ctx = useContext(NewsletterCtx);
  if (!ctx) throw new Error("useNewsletter outside provider");
  return ctx;
}

export function NewsletterProvider({ children }: { children: ReactNode }) {
  const [subscribed, setSubscribed] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") setSubscribed(true);
    } catch {}
    setHydrated(true);
  }, []);

  const markSubscribed = () => {
    setSubscribed(true);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <NewsletterCtx.Provider
      value={{
        subscribed,
        hydrated,
        modalOpen,
        openModal: () => setModalOpen(true),
        closeModal: () => setModalOpen(false),
        markSubscribed,
      }}
    >
      {children}
      {modalOpen && <NewsletterModal />}
    </NewsletterCtx.Provider>
  );
}

export function NewsletterForm({
  compact,
  onDone,
}: {
  compact?: boolean;
  onDone?: () => void;
}) {
  const { markSubscribed } = useNewsletter();
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "invalid" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      setState("invalid");
      return;
    }
    setState("busy");
    try {
      if (site.kitFormUrl) {
        const body = new FormData();
        body.append("email_address", email);
        if (note) body.append("fields[note]", note);
        // Mirror Kit's own client: these fields matter for the submission to
        // be accepted, and a normal (non "no-cors") request is required so we
        // can actually read whether it succeeded instead of guessing.
        body.append("referrer", document.referrer);
        body.append("host", document.location.href);
        body.append("search", document.location.search);
        body.append("ckjs_version", "6");

        const res = await fetch(site.kitFormUrl, {
          method: "POST",
          body,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`Kit responded with ${res.status}`);
      }
      markSubscribed();
      setState("done");
      onDone?.();
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="rounded-lg bg-accent-soft px-4 py-3 text-sm font-medium text-accent-fg">
        You&apos;re in — thank you! Content unlocked.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2.5">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-accent"
      />
      {!compact && (
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything you'd like me to write about? (optional)"
          rows={2}
          className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-accent"
        />
      )}
      <button
        type="submit"
        disabled={state === "busy"}
        className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === "busy" ? "Subscribing…" : "Subscribe free"}
      </button>
      {state === "invalid" && <p className="text-xs text-neg">Please enter a valid email.</p>}
      {state === "error" && (
        <p className="text-xs text-neg">Something went wrong sending that — please try again in a moment.</p>
      )}
      <p className="text-xs text-fg-subtle">Occasional emails on evidence-based investing. No spam, unsubscribe anytime.</p>
    </form>
  );
}

function NewsletterModal() {
  const { closeModal } = useNewsletter();
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal} />
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-bg p-6 shadow-[var(--shadow-lg)]">
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-fg-muted hover:bg-surface-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <h3 className="text-lg font-bold text-fg">Join the newsletter</h3>
        <p className="mt-1 text-sm text-fg-muted">
          Evidence-based investing, explained from first principles.
        </p>
        <div className="mt-4">
          <NewsletterForm onDone={() => setTimeout(closeModal, 1200)} />
        </div>
      </div>
    </div>
  );
}
