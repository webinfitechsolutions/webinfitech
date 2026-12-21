import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Webinfitech Solutions collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="container-x max-w-3xl py-20 md:py-28">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-4xl">Privacy policy</h1>
      <p className="mt-3 text-sm text-slate-copy">Last updated: August 2026</p>

      <div className="prose-content mt-10 space-y-8 text-sm leading-relaxed text-slate-copy">
        <div>
          <h2 className="font-display text-xl text-ink">Information we collect</h2>
          <p className="mt-3">
            When you submit our contact form, we collect the name, email
            address, company, and project details you provide. We do not
            collect this information through any other means on the site
            beyond standard, anonymised analytics.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">How we use it</h2>
          <p className="mt-3">
            We use the information you submit solely to respond to your
            enquiry and, if you engage us, to deliver the agreed work. We do
            not sell or rent your information to third parties.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Data retention</h2>
          <p className="mt-3">
            Contact form submissions are retained only as long as needed to
            respond to your enquiry or fulfil a signed engagement, after
            which they are deleted on request.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Your rights</h2>
          <p className="mt-3">
            You can request a copy of the information we hold about you, or
            ask us to delete it, at any time by emailing{" "}
            <a href={`mailto:${site.email}`} className="text-ink underline">
              {site.email}
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Contact</h2>
          <p className="mt-3">
            Questions about this policy can be sent to{" "}
            <a href={`mailto:${site.email}`} className="text-ink underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
