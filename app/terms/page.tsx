import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms governing engagements and use of the Webinfitech Solutions website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="container-x max-w-3xl py-20 md:py-28">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-4xl">Terms of service</h1>
      <p className="mt-3 text-sm text-slate-copy">Last updated: August 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-copy">
        <div>
          <h2 className="font-display text-xl text-ink">Engagements</h2>
          <p className="mt-3">
            Project work begins only after both parties agree on scope,
            timeline, and price in a signed proposal or statement of work.
            Nothing on this website constitutes a binding quote.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Intellectual property</h2>
          <p className="mt-3">
            Ownership of custom code, designs, and content delivered under a
            signed engagement transfers to the client upon final payment,
            unless otherwise agreed in writing.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Website use</h2>
          <p className="mt-3">
            This website and its content are provided as-is. You may not
            copy, resell, or misrepresent the content of this site as your
            own.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Limitation of liability</h2>
          <p className="mt-3">
            Webinfitech Solutions is not liable for indirect or consequential damages
            arising from use of this website. Liability for delivered project
            work is governed by the relevant signed agreement.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-ink">Contact</h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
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
