# Discover Iten

Discover Iten is a visitor-first local discovery platform for Iten, Kenya. It is intended to help international athletes, visitors and residents find accommodation, training options, food, essential services and local experiences.

## Product principles

- Publish real businesses only; no fabricated names, locations, hours, prices, ratings or testimonials.
- A profile must be reviewed and marked verified before it is visible publicly.
- Make it clear when information may have changed and encourage visitors to confirm time-sensitive details.
- Do not accept personal information until the relevant form, consent, privacy notice and retention process are ready.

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
- Supabase Postgres planned/used for public directory data
- Public directory reads use the Supabase REST API and the anon key; Row Level Security is mandatory

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Set these values in `.env.local` for local development and in the hosting environment for Preview and Production:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (the canonical deployed URL)

The anon key is intended for public use only when Row Level Security is correctly configured. Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or commit any secret to Git.

## Current implementation

- Responsive homepage and visitor guide pages
- Category discovery and query search
- Supabase-backed public listing reads with a graceful empty state when the database is not configured or contains no published listings
- Individual business profile pages
- Listing links for phone, email, website, WhatsApp and map directions when verified data exists
- Sitemap and robots routes
- PostgreSQL schema with categories, listings and private business submissions
- Row Level Security: public visitors can read verified, published listings only
- GitHub Actions workflow for lint, TypeScript checks and production build

## Database setup

See [Supabase setup](docs/supabase-setup.md). The migration is at `supabase/migrations/202612170001_initial_directory.sql`.

There is not yet a secure in-app admin dashboard or public business-submission form. Manage initial listings directly in the Supabase dashboard, verify them, and only then set `status = 'published'` and `is_verified = true`. Do not create public write policies to bypass this restriction.

## Not yet launch-ready

- No verified local business records have been supplied or loaded.
- No in-app admin authentication or moderation dashboard.
- No public enquiry or submission form.
- No real contact/support channel has been configured.
- No production domain or hosting deployment has been confirmed.
- The privacy page remains a pre-launch placeholder and must be replaced before collecting personal data.

See [the launch checklist](docs/launch-checklist.md) before public release.
