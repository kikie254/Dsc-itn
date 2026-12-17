import { listings } from "@/data/listings";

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
  email: string | null;
  website: string | null;
  instagram: string | null;
  latitude: number | null;
  longitude: number | null;
  opening_hours: Record<string, string>;
  price_level: number | null;
  cover_image_url: string | null;
  is_verified: boolean;
  verified_at: string | null;
  categories: DirectoryCategory;
};

export const categories: Array<DirectoryCategory & { description: string; keywords: string }> = [
  { name: "Accommodation", slug: "accommodation", description: "Places to stay for a short visit or a longer training block.", keywords: "stay hotel guesthouse lodging rooms apartment" },
  { name: "Training", slug: "training", description: "Training facilities, running groups and athlete support.", keywords: "run running camp coach gym track athlete altitude" },
  { name: "Food & dining", slug: "food", description: "Places to eat, coffee and everyday food options.", keywords: "restaurant cafe coffee meal food dining" },
  { name: "Essential services", slug: "essentials", description: "Useful services for getting settled and around town.", keywords: "transport taxi health clinic pharmacy bank internet sim" },
  { name: "Experiences", slug: "experiences", description: "Local places, viewpoints and things to discover.", keywords: "tour sightseeing viewpoint visit explore trip" }
];

export function getPublishedListings(): DirectoryListing[] {
  return listings.filter((listing) => listing.is_verified).slice().sort((a, b) => a.name.localeCompare(b.name));
}

export function getPublishedListing(slug: string): DirectoryListing | null {
  return listings.find((listing) => listing.slug === slug && listing.is_verified) ?? null;
}

export function formatPriceLevel(level: number | null): string | null {
  if (!level || level < 1 || level > 4) return null;
  return "₵".repeat(level);
}
