"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { resumeConfig } from "../../config/resumeConfig";
import { PageShell, PageHeader } from "../../components/ui";

type Project = {
  name: string;
  icon: ReactNode;
  desc: string;
  tech: string;
  link?: string;
};

const projects = (resumeConfig.codingPage?.projects ?? []) as Project[];

/** Derive one filter category per project from its tech list. */
function categoryOf(p: Project) {
  const tech = p.tech.toLowerCase();
  if (/react|next|vue|svelte/.test(tech)) return "Frontend";
  if (/node|python|php|sql|mongo|api/.test(tech)) return "Backend";
  return "Other";
}

const FILTERS = ["All", "Frontend", "Backend", "Other"] as const;
type Filter = (typeof FILTERS)[number];

export default function CodingPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => categoryOf(p) === filter)),
    [filter],
  );

  return (
    <PageShell>
      <PageHeader
        eyebrow="Project archive"
        icon={<Code2 size={14} aria-hidden="true" />}
        title={resumeConfig.codingPage?.title ?? "Projects"}
        subtitle={resumeConfig.codingPage?.subtitle ?? ""}
      />

      {/* Filters: plain text buttons, active underlined */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap gap-1"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-11 items-center px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed] ${
                active
                  ? "font-semibold text-[#7c3aed] underline underline-offset-4"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {f}
            </button>
          );
        })}
        <span aria-live="polite" className="sr-only">
          {visible.length} project{visible.length === 1 ? "" : "s"} shown
        </span>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {visible.map((p, i) => (
            <li key={p.name} data-reveal className="animate-rise py-8" style={{ animationDelay: `${i * 60}ms` }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                {categoryOf(p)}
              </p>
              <h2 className="mt-2 flex items-center gap-3 text-xl font-medium">
                <span className="icon-plain" aria-hidden="true">{p.icon}</span>
                {p.name}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
                {p.desc}
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                {p.tech.split(",").map((t) => t.trim()).join(" · ")}
              </p>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
                >
                  Live demo <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 border-t border-[var(--border)] pt-8">
          <h2 className="text-base font-medium">Nothing in {filter.toLowerCase()} yet</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            New builds land here as they ship. Try another category, or{" "}
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
            >
              show all
            </button>
            .
          </p>
        </div>
      )}

      <footer className="mt-14 border-t border-[var(--border)] pt-8">
        <p className="text-base">
          Have something in mind?{" "}
          <a
            href={`mailto:${resumeConfig.contact.email}`}
            className="font-medium text-[#7c3aed] underline underline-offset-4 transition-colors hover:text-[#5b21b6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
          >
            Start a project
          </a>
        </p>
        <p className="mt-6 text-sm text-[var(--muted)]">© 2026 {resumeConfig.profile.name}</p>
      </footer>
    </PageShell>
  );
}
