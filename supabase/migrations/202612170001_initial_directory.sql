-- Discover Iten: initial PostgreSQL schema for Supabase.
-- Apply with: supabase db push (after linking a Supabase project).
create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  address text,
  area text,
  phone text,
  whatsapp text,
  email text,
  website text,
  instagram text,
  latitude double precision,
  longitude double precision,
  opening_hours jsonb not null default '{}'::jsonb,
  price_level smallint check (price_level between 1 and 4),
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  is_verified boolean not null default false,
  verified_at timestamptz,
  verification_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint listings_coordinates_pair check (
    (latitude is null and longitude is null) or
    (latitude between -90 and 90 and longitude between -180 and 180)
  ),
  constraint verified_requires_timestamp check (not is_verified or verified_at is not null)
);

create index if not exists listings_public_category_idx
  on public.listings(category_id, name) where status = 'published';
create index if not exists listings_public_area_idx
  on public.listings(area) where status = 'published';
create index if not exists listings_search_idx
  on public.listings using gin (
    to_tsvector('simple', coalesce(name,'') || ' ' || coalesce(short_description,'') || ' ' || coalesce(description,'') || ' ' || coalesce(area,''))
  );

create table if not exists public.business_submissions (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  email text,
  phone text not null,
  category_slug text not null,
  location_text text not null,
  description text not null default '',
  website text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  review_status text not null default 'new' check (review_status in ('new','in_review','accepted','declined'))
);

alter table public.categories enable row level security;
alter table public.listings enable row level security;
alter table public.business_submissions enable row level security;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories" on public.categories
  for select to anon, authenticated using (true);

alter table public.listings
  drop constraint if exists listings_published_requires_verification;
alter table public.listings
  add constraint listings_published_requires_verification
  check (status <> 'published' or is_verified);

drop policy if exists "Public can read published listings" on public.listings;
create policy "Public can read published listings" on public.listings
  for select to anon, authenticated using (status = 'published' and is_verified);

-- Deliberately no public read policy for submissions and no public write policy
-- for listings/categories. Manage submissions and listings in the Supabase
-- dashboard until an authenticated, role-protected admin interface is deployed.

insert into public.categories (name, slug, description, sort_order) values
  ('Accommodation', 'accommodation', 'Places to stay for a short visit or a longer training block.', 1),
  ('Training', 'training', 'Training facilities, running groups and athlete support.', 2),
  ('Food & dining', 'food', 'Places to eat, coffee and everyday food options.', 3),
  ('Essential services', 'essentials', 'Useful services for getting settled and around town.', 4),
  ('Experiences', 'experiences', 'Local places, viewpoints and things to discover.', 5)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists listings_set_updated_at on public.listings;
create trigger listings_set_updated_at
  before update on public.listings
  for each row execute function public.set_updated_at();
