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
                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-all ${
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

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            id={project.slug}
            data-cursor="Open"
            className="card-clean group scroll-mt-24 flex h-full flex-col overflow-hidden"
          >
            <ProjectMockup slug={project.slug} title={project.title} />

            <div className="flex flex-1 flex-col p-6">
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-dark transition-colors hover:text-brand-indigo-dark"
                >
                  Visit live site
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
