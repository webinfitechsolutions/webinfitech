import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Webinfitech Solutions collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="container-x max-w-3xl py-16 md:py-20">
      <span className="section-kicker">Legal</span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-ink">
        Privacy policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

      <div className="mt-8 space-y-6 rounded-xl border border-slate-200 bg-white p-7 text-[15px] leading-relaxed text-slate-600 shadow-card sm:p-10">
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Information we collect</h2>
          <p className="mt-2">
            When you submit our contact form, we collect the name, email
            address, company, and project details you provide. We do not
            collect this information through any other means on the site
            beyond standard, anonymised analytics.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">How we use it</h2>
          <p className="mt-2">
            We use the information you submit solely to respond to your
            enquiry and, if you engage us, to deliver the agreed work. We do
            not sell or rent your information to third parties.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Data retention</h2>
          <p className="mt-2">
            Contact form submissions are retained only as long as needed to
            respond to your enquiry or fulfil a signed engagement, after
            which they are deleted on request.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Your rights</h2>
          <p className="mt-2">
            You can request a copy of the information we hold about you, or
            ask us to delete it, at any time by emailing{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-teal-dark hover:underline">
              {site.email}
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Contact</h2>
          <p className="mt-2">
            Questions about this policy can be sent to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-teal-dark hover:underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
