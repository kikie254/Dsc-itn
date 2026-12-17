# Discover Iten

Discover Iten is an independent, visitor-first discovery guide for Iten, Kenya. It helps international athletes, visitors and residents find accommodation, training options, food, essential services and local experiences.

## Product principles

- Publish real businesses only; never fabricate names, locations, hours, prices, ratings or testimonials.
- Only publish profiles after checking the business details and obtaining permission for published contact information and images.
- Display a verification date and encourage visitors to confirm time-sensitive details directly.
- Do not collect visitor personal information unless a clear purpose, privacy notice, consent and retention process are in place.

## Brand direction

- **Name:** Discover Iten
- **Tagline:** Find your place in Iten.
- **Primary:** Deep forest `#19372D`
- **Background:** Warm ivory `#F7F5EF`
- **Accent:** Warm ochre `#C49B63`
- **Typography:** DM Serif Display and Manrope
- **Design:** Editorial layouts, restrained borders, authentic local information and mobile-first usability.

## Stack

- Next.js App Router, React and TypeScript
- Bespoke CSS design system
- Static, typed directory data in `data/listings.ts`
- No visitor accounts, database, API credentials or runtime directory service

A database is deliberately not part of this MVP. Keep the catalogue small and manually curated until real operational needs justify more infrastructure. The current directory is small, and a database would add cost, configuration and security responsibilities without solving a real problem. Reconsider one only when there is a concrete need for non-developer content editing, workflow automation or a larger catalogue.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add or update a business

Edit `data/listings.ts` and add an object matching the `DirectoryListing` type. Use a unique, URL-friendly slug. Keep the profile unpublished by setting `is_verified: false` until the business is operating and its details have been checked. Only verified entries appear publicly.

Before setting `is_verified: true`:

1. Confirm the business name, category and physical location with the business.
2. Test phone, WhatsApp, website and map details.
3. Get permission to publish contact details and any photos.
4. Record the date details were checked in `verified_at`.
5. Avoid claims about prices, opening hours, services or ratings unless they are sourced and current.

Use `null` for unknown optional details. Do not guess. Use an absolute HTTPS URL for websites and image URLs. Phone numbers should include the country code; WhatsApp numbers should contain the international digits only (for Kenya, typically beginning with 254).

After editing, run the quality checks below and deploy the commit. The profile becomes available at `/explore/<slug>`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

GitHub Actions runs these checks on pushes and pull requests to `main`.

## Current status

- Responsive homepage and visitor guide pages
- Category discovery and directory search
- Static directory data and individual business profile pages
- Phone, email, website, WhatsApp and map links when verified data exists
- Sitemap and robots routes
- No verified business records have been supplied yet; the directory intentionally shows an honest empty state
- No public business submission form or in-app content editor
- No production domain or hosting deployment has been confirmed
- The privacy page remains a pre-launch placeholder; do not add forms, analytics or other personal-data collection until it is replaced with a policy matching actual practices

See [the launch checklist](docs/launch-checklist.md) before public release.
