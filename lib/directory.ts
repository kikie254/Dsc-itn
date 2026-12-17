export type DirectoryCategory = {
  name: string;
  slug: string;
};

export type DirectoryListing = {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  address: string | null;
  area: string | null;
  phone: string | null;
  whatsapp: string | null;
  website: string | null;
  instagram: string | null;
  latitude: number | null;
  longitude: number | null;
  opening_hours: Record<string, string>;
  price_level: number | null;
  cover_image_url: string | null;
  is_verified: boolean;
  verified_at: string | null;
  categories: DirectoryCategory | null;
};

const select = [
  "id", "name", "slug", "short_description", "description", "address", "area",
  "phone", "whatsapp", "website", "instagram", "latitude", "longitude",
  "opening_hours", "price_level", "cover_image_url", "is_verified", "verified_at",
  "categories(name,slug)"
].join(",");

function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

async function publicRest<T>(path: string): Promise<T | null> {
  const config = supabaseConfig();
  if (!config) return null;

  try {
    const response = await fetch(`${config.url}/rest/v1/${path}`, {
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`
      },
      next: { revalidate: 300 }
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getPublishedListings(): Promise<DirectoryListing[]> {
  const params = new URLSearchParams({
    select,
    status: "eq.published",
    order: "name.asc",
    limit: "100"
  });
  return (await publicRest<DirectoryListing[]>(`listings?${params.toString()}`)) ?? [];
}

export async function getPublishedListing(slug: string): Promise<DirectoryListing | null> {
  const params = new URLSearchParams({
    select,
    status: "eq.published",
    slug: `eq.${slug}`,
    limit: "1"
  });
  const rows = await publicRest<DirectoryListing[]>(`listings?${params.toString()}`);
  return rows?.[0] ?? null;
}

export function formatPriceLevel(level: number | null): string | null {
  if (!level || level < 1 || level > 4) return null;
  return "₵".repeat(level);
}
