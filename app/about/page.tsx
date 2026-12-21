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
    title: "Senior by default",
    body: "Every project is led by an engineer with real production experience — not a junior learning on your budget.",
  },
  {
    title: "Scope before code",
    body: "We write down what we're building and what it costs before a single line ships. No scope creep by accident.",
  },
  {
    title: "Boring where it counts",
    body: "We reach for well-understood, well-supported technology for anything load-bearing. Novelty is for features, not foundations.",
  },
  {
    title: "Documentation isn't optional",
    body: "Every handover includes docs a new developer could actually pick up — because eventually, someone else will.",
  },
];

const team = [
  { initials: "AR", name: "Aarav Rao", role: "Founder & full-stack engineer" },
  { initials: "SM", name: "Sanya Mehta", role: "Product designer" },
  { initials: "DK", name: "Dev Kapoor", role: "Backend & DevOps" },
  { initials: "NP", name: "Neha Patel", role: "Mobile engineer" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink py-20 text-paper">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">About Webinfitech Solutions</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
              A small team that treats your product like our own.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-paper/70">
              Webinfitech Solutions started with a simple complaint: too many software
              projects get handed to whoever's free, not whoever's right. We
              built a studio around the opposite idea.
            </p>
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
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight md:text-4xl">
            Built by engineers who got tired of rebuilding other people's shortcuts.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 max-w-2xl space-y-5 leading-relaxed text-slate-copy">
            <p>
              Before Webinfitech Solutions, our founding team spent years on the other
              side of the table — inheriting half-finished platforms, patching
              security holes left by rushed launches, and explaining to
              founders why "quick and cheap" had quietly cost them a year.
            </p>
            <p>
              So we built the studio we wished we'd hired in the first place:
              senior engineers who stay on a project start to finish, honest
              scoping before a contract is signed, and support that continues
              after the invoice is paid. It's a slower way to grow an agency.
              It's also the only way we're willing to build software.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-paper-dim py-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">What we hold onto</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
              Values that shape how we scope, build, and ship.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-ink/10 bg-white p-7">
                  <h3 className="font-display text-xl">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-copy">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <Reveal>
          <p className="eyebrow">The team</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-4xl">
            The people you'll actually work with.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.06}>
              <div className="rounded-2xl border border-ink/10 bg-white p-7 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet to-teal font-display text-lg text-paper">
                  {member.initials}
                </div>
                <p className="mt-4 font-display text-lg">{member.name}</p>
                <p className="mt-1 text-xs text-slate-copy">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
