import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl md:text-6xl">
        This page didn't ship.
      </h1>
      <p className="mt-4 max-w-sm text-slate-copy">
        The page you're looking for doesn't exist or has moved. Let's get you
        back on track.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to home
        <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
