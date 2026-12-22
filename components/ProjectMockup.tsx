import {
  Armchair,
  CheckSquare,
  Eye,
  Flame,
  Sparkles,
  Wallet,
} from "lucide-react";

type PosterMeta = {
  gradient: string;
  accent: string;
  domain: string;
  label: string;
  Icon: typeof Wallet;
};

const POSTERS: Record<string, PosterMeta> = {
  "finance-tracker": {
    gradient: "linear-gradient(135deg, #0F6664 0%, #25A4A1 100%)",
    accent: "rgba(255,255,255,0.16)",
    domain: "my-finance-trackerr.vercel.app",
    label: "Personal Finance",
    Icon: Wallet,
  },
  habitflow: {
    gradient: "linear-gradient(135deg, #47379E 0%, #7967D4 100%)",
    accent: "rgba(255,255,255,0.16)",
    domain: "habittflow.vercel.app",
    label: "Productivity",
    Icon: CheckSquare,
  },
  "prompt-manager": {
    gradient: "linear-gradient(135deg, #1E293B 0%, #4E459C 100%)",
    accent: "rgba(255,255,255,0.12)",
    domain: "my-prompt-manager.vercel.app",
    label: "AI Workspace",
    Icon: Sparkles,
  },
  "saffron-smoke": {
    gradient: "linear-gradient(135deg, #2D1F18 0%, #8C4A22 100%)",
    accent: "rgba(255,255,255,0.14)",
    domain: "saffron-smokee.vercel.app",
    label: "Hospitality",
    Icon: Flame,
  },
  "oakstead-furniture": {
    gradient: "linear-gradient(135deg, #334155 0%, #158481 100%)",
    accent: "rgba(255,255,255,0.14)",
    domain: "oak-stead-furniture.vercel.app",
    label: "E-commerce",
    Icon: Armchair,
  },
  "lumiere-eye": {
    gradient: "linear-gradient(135deg, #0E4F5E 0%, #25A4A1 58%, #6351C7 100%)",
    accent: "rgba(255,255,255,0.16)",
    domain: "lumiere-eye.vercel.app",
    label: "Healthcare",
    Icon: Eye,
  },
};

export default function ProjectMockup({
  slug,
  title,
}: {
  slug: string;
  title?: string;
  compact?: boolean;
}) {
  const meta = POSTERS[slug] ?? POSTERS["finance-tracker"];
  const Icon = meta.Icon;
  const heading = title ?? slug.replace(/-/g, " ");

  return (
    <div
      className="relative flex h-[190px] flex-col justify-between overflow-hidden p-5 text-white sm:h-[205px] sm:p-6"
      style={{ background: meta.gradient }}
    >
      {/* Subtle geometric background rings — clean, crisp, non-cluttered */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full"
        style={{ border: `24px solid ${meta.accent}` }}
      />
      <Icon
        aria-hidden="true"
        size={96}
        strokeWidth={1.1}
        className="pointer-events-none absolute -bottom-5 right-4 text-white/15 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
      />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          <Icon size={12} aria-hidden="true" />
          {meta.label}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/90">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          Live
        </span>
      </div>

      <div className="relative">
        <p className="font-display text-2xl font-bold capitalize leading-tight tracking-[-0.02em] text-white">
          {heading}
        </p>
        <p className="mt-1 truncate font-mono text-[11px] text-white/75">
          {meta.domain}
        </p>
      </div>
    </div>
  );
}
