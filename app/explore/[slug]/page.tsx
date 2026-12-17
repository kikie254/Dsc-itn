import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TrackedLink from "@/components/tracked-link";
import BusinessProfileTracker from "@/components/business-profile-tracker";
import { formatPriceLevel, getPublishedListing } from "@/lib/directory";

type ListingPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getPublishedListing(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.name,
    description: listing.short_description || `Discover ${listing.name} in Iten, Kenya.`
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
  const mapUrl = listing.latitude !== null && listing.longitude !== null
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
      <section className="page-shell listing-detail">\n        <BusinessProfileTracker business={listing.slug} category={listing.categories?.slug ?? "uncategorized"} />
        <Link className="underlined-link" href="/explore">← Back to the directory</Link>
        <p className="eyebrow section-kicker">{listing.categories?.name ?? "LOCAL BUSINESS"}</p>
        <h1>{listing.name}</h1>
        {listing.is_verified ? <p className="verified-label detail-verified">Information checked{listing.verified_at ? ` · ${new Date(listing.verified_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}` : ""}</p> : null}
        {listing.cover_image_url ? <img className="listing-detail-image" src={listing.cover_image_url} alt={`${listing.name} in Iten`} /> : null}
        <p className="listing-detail-lead">{listing.short_description}</p>
        {listing.description ? <div className="listing-description"><p>{listing.description}</p></div> : null}
        <div className="listing-facts">
          {listing.address || listing.area ? <div><span>LOCATION</span><strong>{listing.address ?? listing.area}{listing.address && listing.area ? `, ${listing.area}` : ""}, Iten, Kenya</strong></div> : null}
          {formatPriceLevel(listing.price_level) ? <div><span>PRICE GUIDE</span><strong>{formatPriceLevel(listing.price_level)}</strong></div> : null}
          {listing.phone ? <div><span>PHONE</span><strong><TrackedLink href={`tel:${listing.phone}`} eventName="business_phone_click" eventData={{ business: listing.slug }}>{listing.phone}</TrackedLink></strong></div> : null}
          {listing.email ? <div><span>EMAIL</span><strong><TrackedLink href={`mailto:${listing.email}`} eventName="business_email_click" eventData={{ business: listing.slug }}>{listing.email}</TrackedLink></strong></div> : null}
          {websiteUrl ? <div><span>WEBSITE</span><strong><TrackedLink href={websiteUrl} target="_blank" rel="noreferrer" eventName="business_website_click" eventData={{ business: listing.slug }}>Visit website ↗</TrackedLink></strong></div> : null}
          {instagramUrl ? <div><span>INSTAGRAM</span><strong><TrackedLink href={instagramUrl} target="_blank" rel="noreferrer" eventName="business_social_click" eventData={{ business: listing.slug, platform: "instagram" }}>View profile ↗</TrackedLink></strong></div> : null}
          {whatsappNumber.length >= 8 ? <div><span>WHATSAPP</span><strong><TrackedLink href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" eventName="business_whatsapp_click" eventData={{ business: listing.slug }}>Message on WhatsApp ↗</TrackedLink></strong></div> : null}
          {mapUrl ? <div><span>MAP</span><strong><TrackedLink href={mapUrl} target="_blank" rel="noreferrer" eventName="business_directions_click" eventData={{ business: listing.slug }}>Open directions ↗</TrackedLink></strong></div> : null}
        </div>
        <p className="listing-detail-disclaimer">Details are provided for visitor convenience. Contact the business directly to confirm current services, availability, prices and opening hours before travelling.</p>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
