import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms governing engagements and use of the Webinfitech Solutions website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="container-x max-w-3xl py-16 md:py-20">
      <span className="section-kicker-indigo">Legal</span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-ink">
        Terms of service
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: August 2026</p>

      <div className="mt-8 space-y-6 rounded-xl border border-slate-200 bg-white p-7 text-[15px] leading-relaxed text-slate-600 shadow-card sm:p-10">
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Engagements</h2>
          <p className="mt-2">
            Project work begins only after both parties agree on scope,
            timeline, and price in a signed proposal or statement of work.
            Nothing on this website constitutes a binding quote.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Intellectual property</h2>
          <p className="mt-2">
            Ownership of custom code, designs, and content delivered under a
            signed engagement transfers to the client upon final payment,
            unless otherwise agreed in writing.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Website use</h2>
          <p className="mt-2">
            This website and its content are provided as-is. You may not
            copy, resell, or misrepresent the content of this site as your
            own.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Limitation of liability</h2>
          <p className="mt-2">
            Webinfitech Solutions is not liable for indirect or consequential damages
            arising from use of this website. Liability for delivered project
            work is governed by the relevant signed agreement.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Contact</h2>
          <p className="mt-2">
            Questions about these terms can be sent to{" "}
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
