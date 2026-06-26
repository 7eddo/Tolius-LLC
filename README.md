# Tolius LLC — Marketing Site

A single-page marketing site for Tolius LLC, built with Next.js 14 (App Router) and Tailwind CSS. Static-first pages with one serverless API route for the audit/contact form.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Resend for transactional email
- Deployed on Vercel

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment file and fill in real values:

   ```bash
   cp .env.example .env.local
   ```

   - `RESEND_API_KEY` — create an account at https://resend.com, verify a sending domain, and generate an API key.
   - `CONTACT_TO_EMAIL` — defaults to `marce@tolius.com`.
   - `CONTACT_FROM_EMAIL` — must be an address on a domain verified in Resend (e.g. `audit@tolius.com`).
   - `NEXT_PUBLIC_SITE_URL` — the production URL, used for canonical/OG tags.

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Visit http://localhost:3000.

## Project structure

```
app/
  layout.tsx          # Root layout, metadata, Open Graph/Twitter tags, JSON-LD
  page.tsx             # Composes all sections in order
  globals.css          # Tailwind + base styles
  api/contact/route.ts # Form handler: honeypot check, rate limiting, email send
components/            # One component per section (Nav, Hero, Ticker, Pain, etc.)
lib/rateLimit.ts       # In-memory per-IP rate limiter (3 req/hour)
public/
  robots.txt
  sitemap.xml
```

## Contact form behavior

- Client-side validation (required fields, email format) with inline orange error text.
- A hidden honeypot field (`website_confirm`) — if a bot fills it, the server returns `200 OK` but silently discards the submission.
- Server-side rate limiting: max 3 submissions per IP per hour (in-memory; see note below).
- On success, the form is replaced with a confirmation card and a secondary Calendly link.
- On failure, an inline orange error directs the user to email `marce@tolius.com` directly.

**Note on rate limiting:** the included limiter is in-memory and resets whenever the serverless function cold-starts, which is fine for light traffic but not durable across multiple concurrent Vercel instances. For production-grade rate limiting, swap `lib/rateLimit.ts` for a durable store such as Upstash Redis (`@upstash/ratelimit`).

## SEO implementation

- Title tag, meta description, canonical URL via `app/layout.tsx` metadata API.
- Open Graph + Twitter card tags (`summary_large_image`).
- JSON-LD structured data for `LocalBusiness` and `MarketingAgency` schema types.
- `public/sitemap.xml` listing the homepage and all in-page section anchors.
- `public/robots.txt` allowing all crawlers and pointing to the sitemap.
- Semantic HTML: one `<h1>` in the hero, `<h2>` per section, `<h3>` for sub-items, `<nav>`/`<header>`/`<footer>`/`<main>` landmarks.
- All meaningful SVG/graphic elements have `aria-label` or `aria-hidden` as appropriate; no raster images are used (zero stock photography), so there are no missing `alt` attributes.
- No external UI libraries — Tailwind utility classes only, no client JS beyond the nav, marquee (pure CSS animation), form, and legal accordion.

Replace `public/og-image.png` with a real 1200×630 graphic before launch (referenced in `app/layout.tsx` Open Graph/Twitter metadata).

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Go to https://vercel.com/new and import the repository.
3. Vercel auto-detects the Next.js framework from `vercel.json` — no build settings to change.
4. Add the environment variables from `.env.example` in the Vercel project settings (Settings → Environment Variables): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
5. Deploy. Vercel builds with `next build` and serves the app, including the `/api/contact` serverless function, automatically.
6. Point your custom domain (e.g. `tolius.com`) at the Vercel project under Settings → Domains, then update `NEXT_PUBLIC_SITE_URL` and `public/sitemap.xml`/`public/robots.txt` to match the final domain.

## Updating Calendly / contact details

All CTA buttons except the audit form link to `https://calendly.com/marcel-tolius/30min`. To change the link, update the `CALENDLY_URL` constant at the top of: `Nav.tsx`, `Hero.tsx`, `Qualifier.tsx`, `Guarantee.tsx`, `AuditValue.tsx`, `FinalCta.tsx`.
