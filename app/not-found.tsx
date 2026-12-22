import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[68vh] flex-col items-center justify-center py-20 text-center">
      <span className="section-kicker-indigo">Error 404</span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-ink md:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base text-slate-600">
        The link you followed doesn&apos;t exist or may have moved. Head back to
        the homepage to continue exploring.
      </p>
      <Link href="/" className="btn-primary mt-8 px-7 py-3.5">
        Back to homepage
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
