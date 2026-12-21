import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/content";

export default function WorkPreview() {
  return (
    <section className="bg-ink py-24 text-paper">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
                Real products, shipped for real teams.
              </h2>
            </div>
            <Link
              href="/work"
              className="flex items-center gap-1.5 text-sm font-medium text-paper/80 hover:text-paper"
            >
              View all work
              <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-paper/10 p-7 transition-colors hover:border-teal/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs text-teal-soft">{project.sector}</p>
                  <ExternalLink size={16} className="shrink-0 text-paper/40 transition-colors group-hover:text-teal-soft" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl leading-snug">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/60">
                  {project.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-paper/15 px-2.5 py-1 text-[11px] text-paper/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
