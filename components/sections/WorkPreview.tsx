import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectMockup from "@/components/ProjectMockup";
import { projects } from "@/lib/content";

export default function WorkPreview() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="section-kicker-indigo">Selected Work</span>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Recent websites &amp; web apps we shipped.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-dark transition-colors hover:text-brand-indigo-dark"
            >
              Browse portfolio &amp; case studies
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.04}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="card-clean group flex h-full flex-col overflow-hidden"
              >
                <ProjectMockup slug={project.slug} title={project.title} />

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-slate-600 flex-1">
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

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-brand-teal-dark">
                    <span>Visit live project</span>
                    <ExternalLink
                      size={15}
                      className="text-slate-400 transition-colors group-hover:text-brand-teal-dark"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
