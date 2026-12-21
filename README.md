# WebInfitech — website

A Next.js 14 (App Router) single-page-feel marketing site: Home, Services (+ 7
individual service pages), Work, About, Contact, Privacy, Terms. Built with
TypeScript, Tailwind CSS, and Framer Motion. Fraunces (display serif) +
Inter (body) + JetBrains Mono (code accents), navy/violet/teal brand system
with the circuit-trace wordmark logo.

## Requirements

- Node.js 18.18+ (20 LTS recommended)
- npm 9+ (comes with Node)

## Setup

```bash
# 1. Unzip, then move into the folder
cd webinfitech

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Open **http://localhost:3000** — that's it, the whole site is running.

## Making the contact form actually send email

Right now, submitting the contact form validates the input and logs the
message server-side (you'll see it in your terminal) — so the form fully
works end-to-end even with zero configuration.

To have it actually email you:

1. Create a free account at [resend.com](https://resend.com) and grab an API key.
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Verify `webinfitechsolutions.com` (or a sending subdomain) in Resend and add the DNS records it provides.
4. Fill in:
   ```
   RESEND_API_KEY=re_your_key_here
   CONTACT_TO_EMAIL=sales@webinfitechsolutions.com
   CONTACT_FROM_EMAIL="Webinfitech Solutions <hello@webinfitechsolutions.com>"
   ```
5. Restart `npm run dev`. Submissions now arrive in your sales inbox; replying to the message sends a reply to the visitor.

(You can swap Resend for any other provider — the only file that touches
email is `app/api/contact/route.ts`.)

## Editing content

Almost everything text-based — services, process steps, testimonials, stats,
FAQ, nav links, company email/phone — lives in one file:

```
lib/content.ts
```

Change it there and it updates everywhere the content is used, since every
page imports from this file.

## Editing the logo / brand colors

- `components/Logo.tsx` — the SVG wordmark logo (edit colors, gradient stops)
- `tailwind.config.ts` — the color tokens (`ink`, `violet`, `teal`, `paper`, etc.)
- `app/globals.css` — global styles and CSS variables
- Favicon: `public/favicon.svg`

## Project structure

```
app/
  layout.tsx          Root layout, fonts, SEO metadata, JSON-LD
  page.tsx             Home
  services/            Services list + /services/[slug] detail pages
  work/                 Portfolio / case studies
  about/                About page
  contact/              Contact page
  privacy/, terms/      Legal pages
  api/contact/          Contact form submission handler
  sitemap.ts, robots.ts SEO
components/
  Navbar.tsx, Footer.tsx, Logo.tsx, ContactForm.tsx, Terminal.tsx,
  CircuitDivider.tsx, Reveal.tsx (scroll-reveal wrapper)
  sections/             Hero, ServicesPreview, Process, WhyUs, WorkPreview,
                         Testimonials, FAQ, CTASection
lib/
  content.ts            All site copy and data — the single source of truth
```

## Building for production

```bash
npm run build
npm start
```

`npm run build` is also the fastest way to catch any typo or broken link —
it will fail loudly if something doesn't compile.

## Getting "Webinfitech Solutions" to show up on Google

The site itself is already set up correctly for this — correct title
(`Webinfitech Solutions | Software Company in Ahmedabad`), meta description,
Open Graph tags, JSON-LD business schema, `sitemap.xml`, and `robots.txt`,
all pointed at `webinfitechsolutions.com`. But none of that helps until the
site is actually **live on that domain and Google knows it exists**:

1. **Deploy it** to your domain (see below) so `https://www.webinfitechsolutions.com`
   is really live.
2. **Add it to [Google Search Console](https://search.google.com/search-console)**
   (free). Add `webinfitechsolutions.com` as a property, verify ownership
   (easiest: DNS TXT record with your domain registrar, or paste the
   verification code Google gives you into the empty `verification.google`
   field in `app/layout.tsx`), then submit `https://www.webinfitechsolutions.com/sitemap.xml`
   under Sitemaps.
3. Also add it to [Bing Webmaster Tools](https://www.bing.com/webmasters) —
   takes five minutes and covers Bing/Yahoo/DuckDuckGo results too.
4. It typically takes **a few days to a few weeks** for Google to crawl and
   rank a brand-new domain — there's no way to force it to appear instantly.
   Search Console will show you "Webinfitech Solutions" indexing progress
   under the Pages report.
5. Optional but helps a lot for a brand-name search specifically: create a
   [Google Business Profile](https://business.google.com) for the company
   in Ahmedabad — this is usually what actually makes a company name search
   show a proper result with map/address, not just the organic listing.

## Deploying

The easiest path is [Vercel](https://vercel.com) (made by the Next.js team,
free for projects like this):

1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com/new.
3. Add the same `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` env vars in the Vercel
   project settings (if you want email to work in production).
4. Deploy — you'll get a live URL immediately, and can attach your own
   domain afterward under Project → Settings → Domains.

It also runs fine on Netlify, Railway, or any Node host — it's a standard
Next.js app, nothing Vercel-specific was used.

## What's included

- Fully responsive, mobile nav with working menu
- Working, validated contact form (client + server-side validation)
- 7 individual service detail pages generated from `lib/content.ts`
- SEO: per-page metadata, Open Graph, sitemap.xml, robots.txt, JSON-LD
- Smooth scroll-reveal animations (respects `prefers-reduced-motion`)
- Custom 404 page
- Privacy Policy and Terms pages (placeholder legal text — have a lawyer
  review before you rely on it)
