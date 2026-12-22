import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Eye } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectMockup from "@/components/ProjectMockup";
import { projects } from "@/lib/content";

export default function WorkPreview() {
  const featured = projects[0]; // Lumiere Eye
  const nextThree = projects.slice(1, 4);

  return (
    <section className="bg-white py-16 sm:py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="section-kicker-indigo">Featured Work</span>
              <h2 className="mt-3 max-w-2xl font-display text-2xl font-extrabold text-ink sm:text-4xl">
                Real products shipped for real businesses.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-dark transition-colors hover:text-brand-indigo-dark"
            >
              See all 6 projects &amp; case studies
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Flagship Spotlight Card — Lumiere Eye first */}
        <Reveal delay={0.04}>
          <div className="spot-card mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card-hover lg:mt-12 lg:grid lg:grid-cols-12">
            <a
              href={featured.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[240px] flex-col justify-between overflow-hidden p-7 text-white sm:p-9 lg:col-span-6 lg:min-h-[320px]"
              style={{
                background:
                  "linear-gradient(135deg, #0D5663 0%, #25A4A1 55%, #6351C7 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border-[28px] border-white/15"
              />
              <Eye
                aria-hidden="true"
                size={132}
                strokeWidth={1.05}
                className="pointer-events-none absolute -bottom-6 right-5 text-white/15 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="relative flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  #1 Featured Project
                </span>
                <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white/90">
                  {featured.sector}
                </span>
              </div>
              <div className="relative mt-10">
                <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {featured.title}
                </p>
                <p className="mt-1.5 font-mono text-xs text-white/80 break-all sm:break-normal">
                  lumiere-eye.vercel.app
                </p>
              </div>
            </a>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 lg:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-teal-dark">
                  Healthcare · Flagship Website
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  Calm, trustworthy eye-care experience built to convert.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {featured.summary} Crafted with clear visual hierarchy,
                  fast mobile performance, and effortless patient navigation
                  across phones, tablets, and desktops.
                </p>

                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {[
                    "Clean, reassuring healthcare branding",
                    "Mobile-first responsive layout & fast load",
                    "Clear service navigation for instant trust",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary min-h-[46px] w-full sm:w-auto"
                >
                  Visit Lumiere Eye live
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/contact?project=Website%20development"
                  className="btn-secondary min-h-[46px] w-full sm:w-auto"
                >
                  Request a similar site
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Balanced 3-column row */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nextThree.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="card-clean group flex h-full flex-col overflow-hidden"
              >
                <ProjectMockup slug={project.slug} title={project.title} />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex-1 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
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

        <div className="mt-8 text-center">
          <Link
            href="/work"
            className="btn-secondary min-h-[46px] w-full sm:w-auto"
          >
            View all 6 live projects &amp; case studies
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
