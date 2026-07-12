# Vedu's Hill Aura — Website

Next.js (App Router, TypeScript, Tailwind CSS v4, Framer Motion) production site for
Vedu's Hill Aura, a luxury 3BHK villa in Kodaikanal.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before going live

1. **Domain** — buy the real domain and set it in `src/lib/site-config.ts` (`domain`
   field). This value drives canonical URLs, sitemap, robots.txt, and JSON-LD.
2. **Email** — replace the placeholder `stay@vedushillaura.com` in `site-config.ts` with a
   monitored inbox.
3. **Logo** — the header currently uses a text wordmark and a generated monogram favicon
   (`src/app/icon.tsx`, `apple-icon.tsx`). To use the real circular "Vedu's Hill Aura"
   logo artwork instead: drop the file at `public/logo.png` (transparent PNG, at least
   512×512) and swap the wordmark `<span>` in `src/components/layout/Header.tsx` for an
   `<Image src="/logo.png" .../>`, and update the `logo` references in `src/lib/schema.ts`.
4. **Geo coordinates** — confirm the exact villa pin in Google Maps and update
   `geo.latitude` / `geo.longitude` in `site-config.ts`.
5. **Deploy** — Vercel is recommended for Next.js (zero-config, edge CDN, image
   optimization included). Connect the repo and point the domain's DNS at it.

See [SEO-STRATEGY.md](./SEO-STRATEGY.md) for Google Business Profile setup, review
strategy, off-page SEO, and the monthly marketing checklist.

## Project structure

```
src/
  app/                  routes, metadata, sitemap/robots, dynamic OG image & icons
  components/
    layout/             Header, Footer, StickyActions (WhatsApp/Call)
    sections/           one file per homepage section
    ui/                 Button, Reveal (scroll animation), icons
  lib/
    site-config.ts       NAP, pricing, contact — single source of truth
    content.ts            gallery, amenities, FAQ, testimonials, nearby places copy
    schema.ts              JSON-LD builders (LodgingBusiness, Organization, FAQPage, Breadcrumb)
public/images/            property photos, SEO-friendly filenames
```

## Editing content

Almost all copy (amenities, FAQ, testimonials, nearby attractions, booking steps) lives in
`src/lib/content.ts`. Pricing and contact details live in `src/lib/site-config.ts`. Edit
those two files for routine updates without touching component code.
