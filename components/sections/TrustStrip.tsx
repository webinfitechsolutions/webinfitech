const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "React Native",
  "Shopify",
  "Tailwind CSS",
  "AWS Cloud",
  "Figma UI/UX",
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Technologies we build with"
      className="border-b border-slate-200 bg-white py-6"
    >
      <div className="container-x flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
          Built with trusted tech
        </p>

        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee-slow flex w-max items-center gap-3">
            {[...stack, ...stack].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx % 2 === 0 ? "bg-brand-teal" : "bg-brand-indigo"
                  }`}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
