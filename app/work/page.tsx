import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import WorkGallery from "@/components/WorkGallery";
import CTASection from "@/components/sections/CTASection";
import { caseStudies, projects, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore live websites, web applications, and engineering case studies built by Webinfitech Solutions.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] to-white py-14 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="section-kicker">Portfolio &amp; Case Studies</span>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Live products built to perform and scale.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Web apps, e-commerce storefronts, and marketing sites designed and
              shipped by our senior team.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`rounded-xl border border-slate-200 border-t-[3px] bg-white p-5 shadow-sm ${
                  i % 2 === 0 ? "border-t-brand-teal" : "border-t-brand-indigo"
                }`}
              >
                <p className="font-display text-2xl font-extrabold text-ink tabular-nums sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-dim py-16 md:py-20">
        <div className="container-x">
          <WorkGallery projects={projects} />
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-24">
        <div className="container-x">
          <Reveal>
            <span className="section-kicker-dark">Case Studies</span>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
              Inside a few complex client builds.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 0.05}>
                <article className="spot-card spot-card--dark flex h-full flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-ink-soft">
                  <div
                    className={`h-1 w-full ${
                      i % 2 === 0 ? "bg-brand-teal" : "bg-brand-indigo"
                    }`}
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-soft">
                      {cs.client} · {cs.sector}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                      {cs.title}
                    </h3>

                    <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300 flex-1">
                      <p>
                        <strong className="font-semibold text-white">Challenge:</strong>{" "}
                        {cs.challenge}
                      </p>
                      <p>
                        <strong className="font-semibold text-white">Result:</strong>{" "}
                        {cs.result}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-700 pt-5">
                      {cs.stats.map((st) => (
                        <div key={st.label}>
                          <p className="font-display text-lg font-extrabold text-brand-teal-bright tabular-nums">
                            {st.value}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-tight text-slate-400">
                            {st.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CTASection />
      </div>
    </>
  );
}
