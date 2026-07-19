import { site, disclaimer } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <Logo size={28} />
            <div>
              <p className="font-semibold text-fg">
                {site.name} <span className="text-xs font-normal text-fg-subtle">{site.byline}</span>
              </p>
              <p className="mt-1 text-sm text-fg-muted">{site.tagline}</p>
            </div>
          </div>
          <a href={`mailto:${site.email}`} className="text-sm font-medium text-accent-fg hover:underline">
            {site.email}
          </a>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-6 text-fg-subtle">
          <span className="font-semibold uppercase tracking-wide">Disclaimer:</span> {disclaimer}
        </p>
      </div>
    </footer>
  );
}
