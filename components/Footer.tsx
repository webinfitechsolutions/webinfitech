import Link from "next/link";
import { Linkedin, Instagram, Github, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { site, nav, services } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo variant="light" className="w-[196px]" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
            Websites, software, and mobile products for startups and teams who
            need something built right the first time.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Webinfitech Solutions on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-teal hover:text-teal"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Webinfitech Solutions on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-teal hover:text-teal"
            >
              <Instagram size={16} />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Webinfitech Solutions on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-teal hover:text-teal"
            >
              <Github size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow text-teal">Services</p>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-teal">Company</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-teal">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/70">
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-teal" />
              <a href={`mailto:${site.email}`} className="hover:text-paper">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-teal" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-teal" />
              <span>{site.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-paper/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-paper/80">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-paper/80">
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
