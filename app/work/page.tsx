import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/sections/CTASection";
import { projects, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore live websites and web applications built by Webinfitech Solutions.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-ink py-20 text-paper">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Selected work</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
              Live products we've designed and built.
            </h1>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-paper/10 pt-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-teal-soft">{s.value}</p>
                <p className="mt-1 text-xs text-paper/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <article
                id={project.slug}
                className="scroll-mt-24 flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-ink/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs text-violet">{project.sector}</p>
                  <span className="rounded-full border border-teal/20 bg-teal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-dark">Live</span>
                </div>
                <h2 className="mt-5 font-display text-2xl leading-snug">{project.title}</h2>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-copy">{project.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-paper-dim px-2.5 py-1 text-[11px] text-slate-copy">{tag}</span>
                  ))}
                </div>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-violet">
                  View live site <ExternalLink size={15} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
