import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/content";

export default function CTASection() {
  return (
    <section className="bg-white pb-16 sm:pb-20 md:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="spot-card spot-card--dark relative overflow-hidden rounded-2xl bg-brand-gradient px-6 py-11 text-white shadow-float sm:px-10 sm:py-14 md:px-14 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
            />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/85">
                  Ready to start?
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight sm:text-4xl">
                  Let&apos;s build something you&apos;ll be proud to share.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
                  Tell us about your idea or existing product. You&apos;ll get a
                  clear recommendation, timeline, and honest quote within one
                  working day.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
                <Link
                  href="/contact"
                  className="btn-light min-h-[48px] w-full whitespace-nowrap px-7 py-3.5 sm:w-auto"
                >
                  Start a project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="btn-ghost-light min-h-[48px] w-full whitespace-nowrap px-6 py-3.5 tabular-nums sm:w-auto"
                >
                  <Phone size={16} aria-hidden="true" />
                  Call us
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="btn-ghost-light min-h-[48px] w-full whitespace-nowrap px-6 py-3.5 sm:w-auto"
                >
                  <Mail size={16} aria-hidden="true" />
                  Email us
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
