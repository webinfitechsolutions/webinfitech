import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/content";

export default function CTASection() {
  return (
    <section className="bg-white pb-20 md:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="spot-card spot-card--dark relative overflow-hidden rounded-2xl bg-brand-gradient px-7 py-12 text-white shadow-float sm:px-12 md:px-14 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
            />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
                  Ready to build?
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  Let&apos;s turn your idea into software that lasts.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  Share your goals and timeline. You&apos;ll receive a practical
                  recommendation and honest estimate within one working day.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href="/contact" className="btn-light whitespace-nowrap px-7 py-3.5">
                  Start a project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="btn-ghost-light whitespace-nowrap px-6 py-3.5"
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
