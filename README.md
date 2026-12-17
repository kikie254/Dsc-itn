# Discover Iten

Discover Iten is a visitor-first local discovery platform for Iten, Kenya. It is being built to help international athletes, visitors and residents find accommodation, training options, food, essential services and local experiences.

## Brand direction

- **Name:** Discover Iten
- **Tagline:** Find your place in Iten.
- **Primary:** Deep forest `#19372D`
- **Background:** Warm ivory `#F7F5EF`
- **Accent:** Warm ochre `#C49B63`
- **Typography:** DM Serif Display and Manrope
- **Design approach:** Editorial layouts, restrained borders, real local information, minimal decoration and mobile-first usability.

## Stack

- Next.js App Router
- React and TypeScript
- Hand-authored CSS design system
- Supabase Postgres for the directory data (migration included)
- GitHub Actions for lint, typecheck and production-build checks

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without Supabase environment variables, the site remains viewable and shows an honest disconnected/empty directory state. To show published listings:

1. Create a Supabase project.
2. Apply `supabase/migrations/202612170001_initial_directory.sql` in the Supabase SQL editor or with the Supabase CLI.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
4. Add real business profiles in the Supabase dashboard and set `status = 'published'` only after checking the details.

The anon key is intended for browser-facing use; the migration enables Row Level Security and does not grant public write access to listings or read access to business submissions. Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or commit secrets.

## Current implementation

- Responsive homepage, visitor guides and business information page
- Category browsing and directory search
- Supabase-backed display of published business profiles
- Business cards with optional website, phone and WhatsApp links
- PostgreSQL schema for categories, listings and private business submissions
- RLS policies: public category read, published listing read, no public listing writes
- SEO metadata, sitemap and favicon
- GitHub Actions quality workflow

## Product integrity

Do not publish invented businesses, addresses, opening hours, ratings, reviews or testimonials. Verify business details and get permission before publishing contact details or photos. Keep verification dates and sources. The directory intentionally shows an empty state until real listings are ready.

## Launch requirements

See [docs/launch-checklist.md](docs/launch-checklist.md). The project is not production-launched: the Supabase project, production environment variables, admin authentication/workflow, real business data, legal policies, domain and live deployment still need owner-side setup and verification.

## Commercial approach

Start with free, verified profiles. Measure whether the platform produces useful enquiries before charging businesses. Sponsored placements must be clearly labelled and must never be confused with verification or editorial recommendations.
