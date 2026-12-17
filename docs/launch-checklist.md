# Discover Iten launch checklist

This project must not be treated as a live directory until the checks below are complete.

## Platform setup

- [ ] Create a Supabase project in the owner's account.
- [ ] Copy the project URL and anon key into Vercel Preview and Production environment variables.
- [ ] Apply `supabase/migrations/202612170001_initial_directory.sql`.
- [ ] Confirm Row Level Security is enabled on every public table.
- [ ] Confirm the anon role can read categories and published listings only.
- [ ] Confirm the anon role cannot read submissions or create/update listings.
- [ ] Add an authenticated admin workflow before accepting public business submissions.

## Data quality

- [ ] Collect business details directly from each business or a reliable first-party source.
- [ ] Obtain permission for photos, logos and submitted contact details.
- [ ] Verify name, category, location, phone/WhatsApp and website before publication.
- [ ] Confirm the business is operating; record the date and source of verification.
- [ ] Do not publish ratings, reviews, opening hours or prices unless sourced and dated.
- [ ] Get explicit consent before publishing personal mobile numbers.

## Visitor trust and legal

- [ ] Replace the pre-launch privacy placeholder with a policy matching actual data practices.
- [ ] Publish a real support/contact channel and response expectations.
- [ ] Add terms for listings, corrections, removals and sponsored placements.
- [ ] Decide who owns the directory data, domain, hosting and business relationships.
- [ ] Add cookie/analytics consent only if tracking that requires consent is enabled.

## Release

- [ ] Configure the production domain and HTTPS.
- [ ] Run lint, typecheck and production build.
- [ ] Test on a small mobile screen and a slow connection.
- [ ] Test search, category filters, listing links, map coordinates and contact actions.
- [ ] Check keyboard navigation, contrast, labels and screen-reader semantics.
- [ ] Test 404, empty directory and database-unavailable states.
- [ ] Verify sitemap, robots.txt, metadata and social sharing preview.
- [ ] Publish only after the first batch of listings has been checked.

## Commercial validation

- [ ] Interview at least 10 visitors/athletes about what they struggle to find in Iten.
- [ ] Interview at least 10 local businesses about the value of being listed.
- [ ] Start with free verified profiles; measure actual enquiries before charging.
- [ ] Do not sell rankings or "verified" badges without clear criteria and disclosure.
