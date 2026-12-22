import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/sections/CTASection";
import { stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Webinfitech Solutions is a small, senior team of engineers and designers building web, software, and mobile products for growing businesses.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    index: "01",
    title: "Senior by default",
    body: "Every project is led by an engineer with real production experience—never handed off to someone learning on your budget.",
  },
  {
    index: "02",
    title: "Scope before code",
    body: "We write down what we're building and what it costs before a single line ships. No quiet scope creep or surprise invoices.",
  },
  {
    index: "03",
    title: "Proven where it counts",
    body: "We reach for reliable, well-supported technology for anything load-bearing. Novelty belongs in product value, not infrastructure risk.",
  },
  {
    index: "04",
    title: "Documentation included",
    body: "Every handover includes docs a future developer can actually pick up—because software always outlives its first sprint.",
  },
];

const team = [
  { initials: "AR", name: "Aarav Rao", role: "Founder & Full-Stack Engineer", focus: "Architecture · SaaS", tone: "bg-brand-teal" },
  { initials: "SM", name: "Sanya Mehta", role: "Product Designer", focus: "UI/UX · Design Systems", tone: "bg-brand-indigo" },
  { initials: "DK", name: "Dev Kapoor", role: "Backend & DevOps", focus: "APIs · Cloud", tone: "bg-ink" },
  { initials: "NP", name: "Neha Patel", role: "Mobile Engineer", focus: "iOS · Android", tone: "bg-brand-teal-dark" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F2F9F9] to-white py-14 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="section-kicker">About Webinfitech Solutions</span>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              A small team that treats your product like our own.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              We started with a simple frustration: too many software projects
              get handed to whoever happens to be free, not whoever is right.
              We built a studio around the opposite standard.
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
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <span className="section-kicker-indigo">Our Story</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink">
              Built by engineers tired of rebuilding other people&apos;s shortcuts.
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-7 text-[15px] leading-relaxed text-slate-600 shadow-card sm:p-9">
              <p>
                Before Webinfitech Solutions, our team spent years on the other
                side of the table—inheriting rushed platforms, patching security
                gaps left after launch, and helping founders untangle why
                &ldquo;quick and cheap&rdquo; had quietly cost them a year.
              </p>
              <p>
                So we built the studio we wished we could have hired: senior
                engineers who stay on a project start to finish, candid scoping
                before a contract is signed, and steady support long after the
                launch announcement. It&apos;s a calmer way to build software—and
                the only way we&apos;re willing to ship it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-kicker">Our Values</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Principles that shape every build.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => {
              const isTeal = i % 2 === 0;
              return (
                <Reveal key={v.title} delay={i * 0.04}>
                  <div
                    className={`card-clean border-t-[3px] p-7 sm:p-8 ${
                      isTeal ? "border-t-brand-teal" : "border-t-brand-indigo"
                    }`}
                  >
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                        isTeal
                          ? "bg-brand-teal-soft text-brand-teal-dark"
                          : "bg-brand-indigo-soft text-brand-indigo-dark"
                      }`}
                    >
                      {v.index}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {v.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-paper-dim py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="section-kicker-indigo">Our Team</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                The people you&apos;ll actually work with.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.04}>
                <div className="card-clean flex h-full flex-col items-center p-7 text-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-bold text-white shadow-sm ${member.tone}`}
                  >
                    {member.initials}
                  </div>
                  <p className="mt-5 font-display text-lg font-bold text-ink">
                    {member.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{member.role}</p>
                  <span className="mt-4 rounded-md bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {member.focus}
                  </span>
                </div>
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
