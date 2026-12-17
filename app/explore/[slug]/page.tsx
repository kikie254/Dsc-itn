import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/env";
import { formatPriceLevel, getPublishedListing } from "@/lib/directory";

type ListingPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getPublishedListing(slug);
  if (!listing) return { title: "Listing not found" };
  const description = listing.short_description || `Discover ${listing.name} in Iten, Kenya.`;
  return {
    title: listing.name,
    description,
    openGraph: {
      title: listing.name,
      description,
      type: "website",
      url: new URL(`/explore/${listing.slug}`, SITE_URL).toString(),
      images: listing.cover_image_url ? [{ url: listing.cover_image_url }] : []
    }
  };
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { slug } = await params;
  const listing = await getPublishedListing(slug);
  if (!listing) notFound();

  const externalUrl = (value: string | null) => {
    if (!value) return null;
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
    } catch {
      return null;
    }
  };
  const websiteUrl = externalUrl(listing.website);
  const instagramUrl = externalUrl(listing.instagram);
  const whatsappNumber = listing.whatsapp?.replace(/\D/g, "") ?? "";
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: listing.name,
    description: listing.short_description,
    url: new URL(`/explore/${listing.slug}`, SITE_URL).toString(),
    ...(listing.cover_image_url ? { image: listing.cover_image_url } : {}),
    ...(phoneNumber ? { telephone: phoneNumber } : {}),
    ...(listing.email ? { email: listing.email } : {}),
    ...(listing.website ? { sameAs: [listing.website, ...(listing.instagram ? [listing.instagram] : [])] } : listing.instagram ? { sameAs: [listing.instagram] } : {}),
    ...(listing.address || listing.area ? {
      address: {
        "@type": "PostalAddress",
        ...(listing.address ? { streetAddress: listing.address } : {}),
        addressLocality: listing.area || "Iten",
        addressRegion: "Elgeyo-Marakwet",
        addressCountry: "KE"
      }
    } : {}),
    ...(listing.latitude !== null && listing.longitude !== null ? {
      geo: {
        "@type": "GeoCoordinates",
        latitude: listing.latitude,
        longitude: listing.longitude
      }
    } : {})
  };
  const localBusinessJsonLd = JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c");\n  const mapUrl = listing.latitude !== null && listing.longitude !== null
    ? `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`
    : listing.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address + ", Iten, Kenya")}`
      : null;

  return (
    <main className="subpage">
      <header className="subpage-header">
        <div className="page-shell subpage-header-inner">
          <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
          <nav aria-label="Main navigation"><Link href="/explore">Explore</Link><Link href="/guides">Visitor guide</Link><Link href="/for-businesses">For businesses</Link></nav>
        </div>
      </header>
      <section className="page-shell listing-detail">
        <Link className="underlined-link" href="/explore">← Back to the directory</Link>
        <p className="eyebrow section-kicker">{listing.category?.name ?? "LOCAL BUSINESS"}</p>
        <h1>{listing.name}</h1>
        {listing.is_verified ? <p className="verified-label detail-verified">Information checked{listing.verified_at ? ` · ${new Date(listing.verified_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}` : ""}</p> : null}
        {listing.cover_image_url ? <Image className="listing-detail-image" src={listing.cover_image_url} alt={`${listing.name} in Iten`} width={1200} height={800} unoptimized /> : null}
        <p className="listing-detail-lead">{listing.short_description}</p>
        {listing.description ? <div className="listing-description"><p>{listing.description}</p></div> : null}
        <div className="listing-facts">
          {listing.address || listing.area ? <div><span>LOCATION</span><strong>{listing.address ?? listing.area}{listing.address && listing.area ? `, ${listing.area}` : ""}, Iten, Kenya</strong></div> : null}
          {formatPriceLevel(listing.price_level) ? <div><span>PRICE GUIDE</span><strong>{formatPriceLevel(listing.price_level)}</strong></div> : null}
          {listing.phone ? <div><span>PHONE</span><strong><a href={`tel:${phoneNumber}`}>{listing.phone}</a></strong></div> : null}
          {listing.email ? <div><span>EMAIL</span><strong><a href={`mailto:${listing.email}`}>{listing.email}</a></strong></div> : null}
          {websiteUrl ? <div><span>WEBSITE</span><strong><a href={websiteUrl} target="_blank" rel="noreferrer">Visit website ↗</a></strong></div> : null}
          {instagramUrl ? <div><span>INSTAGRAM</span><strong><a href={instagramUrl} target="_blank" rel="noreferrer">View profile ↗</a></strong></div> : null}
          {whatsappNumber.length >= 8 ? <div><span>WHATSAPP</span><strong><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a></strong></div> : null}
          {mapUrl ? <div><span>MAP</span><strong><a href={mapUrl} target="_blank" rel="noreferrer">Open directions ↗</a></strong></div> : null}
        </div>
        <p className="listing-detail-disclaimer">Details are provided for visitor convenience. Contact the business directly to confirm current services, availability, prices and opening hours before travelling.</p>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
