import Link from "next/link";
import { ArrowRight, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, services, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* Crisp brand gradient top bar matching the logo */}
      <div className="h-1 w-full bg-brand-rule" aria-hidden="true" />

      <div className="container-x py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" className="w-[178px]" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-300">
              Websites, custom software, SaaS platforms, and mobile apps built
              by senior engineers in Ahmedabad for growing businesses.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Webinfitech Solutions on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 text-slate-300 transition-colors hover:border-brand-teal hover:bg-brand-teal hover:text-white"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Webinfitech Solutions on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 text-slate-300 transition-colors hover:border-brand-indigo hover:bg-brand-indigo hover:text-white"
              >
                <Instagram size={16} />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Webinfitech Solutions on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/60 text-slate-300 transition-colors hover:border-brand-teal hover:bg-brand-teal hover:text-white"
              >
                <Github size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-teal-soft">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-teal-soft">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-teal-soft">
              Contact us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand-teal-bright" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-white sm:break-normal">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-brand-teal-bright" aria-hidden="true" />
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-teal-bright" aria-hidden="true" />
                <span>{site.location}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-bright transition-colors hover:text-white"
            >
              Start a project
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
