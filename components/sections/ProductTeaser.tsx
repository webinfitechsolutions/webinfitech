import Link from "next/link";
import { ArrowRight, Bell, Rocket, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ProductTeaser() {
  return (
    <section
      aria-label="Upcoming product announcement"
      className="bg-white pb-16 sm:pb-20 md:pb-24"
    >
      <div className="container-x">
        <Reveal>
          <div className="spot-card spot-card--dark relative overflow-hidden rounded-2xl border border-slate-700/60 bg-ink text-white shadow-float">
            {/* Signature logo Teal → Indigo top bar */}
            <div className="h-1.5 w-full bg-brand-rule" aria-hidden="true" />

            {/* Subtle background geometry */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[32px] border-brand-teal/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full border-[24px] border-brand-indigo/15"
            />

            <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/40 bg-brand-teal/15 px-3 py-1 text-xs font-semibold text-teal-soft">
                    <span className="h-2 w-2 rounded-full bg-brand-teal-bright" aria-hidden="true" />
                    Coming Soon
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Sparkles size={13} className="text-violet-soft" aria-hidden="true" />
                    Webinfitech Labs
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
                  We&apos;re launching our own product soon.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  Alongside our client builds, our team has been quietly crafting
                  an in-house product designed to make everyday work simpler for
                  growing businesses. Want a first look when early access opens?
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Rocket size={13} className="text-brand-teal-bright" aria-hidden="true" />
                    In active development
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bell size={13} className="text-violet-soft" aria-hidden="true" />
                    Early-access invites opening soon
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <Link
                  href="/contact?project=Early%20access%20to%20your%20upcoming%20product"
                  className="btn-primary min-h-[48px] w-full whitespace-nowrap px-7 py-3.5 text-sm sm:w-auto lg:w-full"
                >
                  Request early access
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <p className="text-center text-xs text-slate-400 sm:self-center lg:w-full lg:text-center">
                  No spam—just one note when we launch.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
