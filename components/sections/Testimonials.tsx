import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/content";

const avatarStyles = [
  "bg-brand-teal text-white",
  "bg-brand-indigo text-white",
  "bg-ink text-white",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section className="border-y border-slate-200 bg-paper-dim py-20 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-kicker">Client Reviews</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Trusted by founders and operations teams.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <figure className="card-clean flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={15}
                        className="fill-brand-teal text-brand-teal"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-700">
                    “{t.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                      avatarStyles[i % avatarStyles.length]
                    }`}
                  >
                    {getInitials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
