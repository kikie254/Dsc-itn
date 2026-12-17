import type { DirectoryListing } from "@/lib/directory";

/**
 * Add only real businesses whose details and publication permissions have
 * been checked. Keep unknown optional values null; never invent details.
 */
export const listings: DirectoryListing[] = [
  {
    id: "elmag-safaris",
    name: "ELMAG SAFARIS",
    slug: "elmag-safaris",
    short_description:
      "Iten-based safari company arranging private and group journeys across Kenya and East Africa, plus airport transfers and travel support for athletes visiting Iten.",
    description:
      "ELMAG SAFARIS plans private and group safaris, family and corporate trips, customised itineraries, hotel and lodge bookings, airport transfers, Iten visits, athlete transfers and running-travel support. Its published services also include game drives, cultural visits, lake excursions and cross-border routes. Trips are quoted according to travel dates, group size and accommodation choices; contact the business for current availability and a quotation.\n\nAdditional published contact number: +254 741 370 097.",
    address: null,
    area: "Iten, Elgeyo Marakwet County",
    phone: "+254 717 635 727",
    whatsapp: "+254 717 635 727",
    email: "elmagsafaris@gmail.com",
    website: "https://elmagsafaris.com/",
    instagram: null,
    latitude: null,
    longitude: null,
    opening_hours: {},
    price_level: null,
    cover_image_url: null,
    is_verified: true,
    verified_at: "2026-12-17",
    categories: { name: "Tours & travel", slug: "tours-travel" }
  }
];
