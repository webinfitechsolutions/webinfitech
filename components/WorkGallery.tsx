"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import ProjectMockup from "@/components/ProjectMockup";
import { type Project } from "@/lib/content";

const FILTERS = ["All", "Web app", "Website", "E-commerce"] as const;
type Filter = (typeof FILTERS)[number];

function matchesFilter(project: Project, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Web app") {
    return project.tags.some(
      (t) => t.toLowerCase().includes("web app") || t.toLowerCase().includes("dashboard")
    );
  }
  if (filter === "E-commerce") {
    return project.tags.some(
      (t) => t.toLowerCase().includes("commerce") || t.toLowerCase().includes("retail")
    );
  }
  return project.tags.some((t) => t.toLowerCase().includes("website"));
}

export default function WorkGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = projects.filter((p) => matchesFilter(p, filter));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "border-transparent bg-brand-gradient text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-teal hover:text-brand-teal-dark"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-slate-500 tabular-nums">
          Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => {
          const isFeatured = project.slug === "lumiere-eye" && idx === 0;
          return (
          <article
            key={project.slug}
            id={project.slug}
            className={`card-clean group scroll-mt-24 flex h-full flex-col overflow-hidden ${
              isFeatured ? "ring-2 ring-brand-teal/40" : ""
            }`}
          >
            <div className="relative">
              {isFeatured && (
                <span className="absolute left-3 bottom-3 z-10 inline-flex items-center rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-brand-teal-deep shadow-sm">
                  Featured
                </span>
              )}
              <ProjectMockup slug={project.slug} title={project.title} />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-brand-teal-dark transition-colors hover:text-brand-indigo-dark"
                >
                  Visit live site
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
