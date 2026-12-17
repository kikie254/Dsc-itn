# Supabase setup

The public directory reads from Supabase Postgres through its REST API. The anon key is safe to use in this flow only because Row Level Security is enabled and public write policies are absent.

## 1. Create the project

Create a Supabase project in the project owner's account. Keep the database region close to the application audience/hosting region where practical.

## 2. Apply the migration

Open the Supabase SQL Editor and run the contents of:

`supabase/migrations/202612170001_initial_directory.sql`

The migration creates categories, listings and private business submissions. It enables RLS and permits anonymous reads of categories and verified, published listings only.

Do not add anonymous insert, update or delete policies. The submissions table deliberately has no public access policy.

## 3. Configure environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`: Project URL from Supabase Project Settings → API.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Publishable/anon key from the same page.
- `NEXT_PUBLIC_SITE_URL`: Local URL for development; canonical HTTPS URL after launch.

Add the same variables to Vercel Preview and Production environments once the Vercel project is connected.

Never expose the service-role key to the browser or commit it to Git.

## 4. Add the first listings

Collect information directly from each business. Confirm the business is operating, verify the location and contact details, and obtain permission for photos and published contact information.

Use the Supabase dashboard to:
1. Select the correct category ID from `public.categories`.
2. Create the listing with a unique slug and accurate details.
3. Record a meaningful verification note and set `verified_at` after checking the details.
4. Set `is_verified = true` and `status = 'published'` only after the checks are complete.

The database constraint prevents publishing an unverified listing. Public reads also filter out unverified profiles.

## 5. Admin and submissions status

There is no in-app admin dashboard or public submission workflow yet. The Supabase dashboard is the only supported way to curate initial records. This is intentional: exposing writes before authentication, authorization, spam controls and moderation are implemented would put the directory and business data at risk.

Do not collect visitor enquiries or business-owner personal information until the privacy notice, consent wording, retention/deletion process and protected submission endpoint are ready.
