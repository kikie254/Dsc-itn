export type DirectoryListing = {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  area: string | null;
  address: string | null;
  phone: string | null;
  whatsapp: string | null;
  website: string | null;
  instagram: string | null;
  latitude: number | null;
  longitude: number | null;
  cover_image_url: string | null;
  is_verified: boolean;
  categories: { name: string; slug: string } | null;
};

export async function getPublishedListings(options: {
  query?: string;
  category?: string;
  slug?: string;
} = {}): Promise<DirectoryListing[] | null> {
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!projectUrl || !anonKey) return null;

  try {
    const endpoint = new URL("/rest/v1/listings", projectUrl);
    endpoint.searchParams.set(
      "select",
      "id,name,slug,short_description,description,area,address,phone,whatsapp,website,instagram,latitude,longitude,cover_image_url,is_verified,categories!inner(name,slug)"
    );
    endpoint.searchParams.set("status", "eq.published");
    endpoint.searchParams.set("order", "name.asc");
    if (options.slug) endpoint.searchParams.set("slug", `eq.${options.slug}`);
    if (options.category) {
      endpoint.searchParams.set("categories.slug", `eq.${options.category}`);
    }
    const query = options.query?.trim().replace(/[,*()]/g, " ");
    if (query) {
      const term = `*${query}*`;
      endpoint.searchParams.set(
        "or",
        `(name.ilike.${term},short_description.ilike.${term},area.ilike.${term},description.ilike.${term})`
      );
    }

    const response = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      next: { revalidate: 60 },
    });
    if (!response.ok) {
      console.error("Directory request failed:", response.status);
      return null;
    }
    return (await response.json()) as DirectoryListing[];
  } catch (error) {
    console.error("Directory request unavailable:", error);
    return null;
  }
}
