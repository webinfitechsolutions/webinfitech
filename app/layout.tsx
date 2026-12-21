import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectChat from "@/components/ProjectChat";
import { site } from "@/lib/content";

const DEFAULT_TITLE = `${site.name} | Software Company in Ahmedabad`;
const DEFAULT_DESCRIPTION =
  "Webinfitech Solutions is a software company in Ahmedabad building websites, custom software, SaaS products, and mobile apps for startups and growing businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${site.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: site.name,
  keywords: [
    "Webinfitech Solutions",
    "software company in Ahmedabad",
    "web development company Ahmedabad",
    "custom software development",
    "SaaS development",
    "mobile app development",
    "e-commerce development",
    "IT company Ahmedabad",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    // Paste the content value from Google Search Console
    // (Settings → Ownership verification → HTML tag) here once you add
    // the property for webinfitechsolutions.com.
    google: "",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: `https://${site.domain}`,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: site.shortName,
    description: DEFAULT_DESCRIPTION,
    url: `https://${site.domain}`,
    logo: `https://${site.domain}/webinfitech-solutions-logo-transparent.png`,
    image: `https://${site.domain}/webinfitech-solutions-logo-transparent.png`,
    email: site.email,
    telephone: site.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    areaServed: ["Ahmedabad", "Gujarat", "India", "Worldwide"],
    sameAs: [site.linkedin, site.instagram, site.github],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <ProjectChat />
      </body>
    </html>
  );
}
