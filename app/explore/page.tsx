import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedListings } from "../lib/directory";

export const metadata: Metadata = {
  title: "Explore Iten",
  description: "Explore accommodation, training, food, essential services and experiences in Iten, Kenya."
};

const categories = [
  { title: "Accommodation", description: "Places to stay for a short visit or a longer training block.", slug: "accommodation", keywords: "stay hotel guesthouse lodging rooms apartment" },
  { title: "Training", description: "Training facilities, running groups and athlete support.", slug: "training", keywords: "run running camp coach gym track athlete altitude" },
  { title: "Food & dining", description: "Places to eat, coffee and everyday food options.", slug: "food", keywords: "restaurant cafe coffee meal food dining" },
  { title: "Essential services", description: "Useful services for getting settled and around town.", slug: "essentials", keywords: "transport taxi health clinic pharmacy bank internet sim" },
  { title: "Experiences", description: "Local places, viewpoints and things to discover.", slug: "experiences", keywords: "tour sightseeing viewpoint visit explore trip" }
];

type ExplorePageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const selectedCategory = params.category ?? "";
  const normalizedQuery = query.toLocaleLowerCase();
  const selected = categories.find((item) => item.slug === selectedCategory);
  const filtered = categories.filter((item) => {
    const categoryMatch = !selectedCategory || item.slug === selectedCategory;
    const queryMatch = !normalizedQuery || `${item.title} ${item.description} ${item.keywords}`.toLocaleLowerCase().includes(normalizedQuery);
    return categoryMatch && queryMatch;
  });
  const listings = await getPublishedListings({ query, category: selectedCategory });

  return (
    <main className="subpage">
      <header className="subpage-header">
        <div className="page-shell subpage-header-inner">
          <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
          <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/guides">Visitor guide</Link><Link href="/for-businesses">For businesses</Link></nav>
        </div>
      </header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">THE LOCAL DIRECTORY</p>
        <h1>Explore <em>Iten.</em></h1>
        <p className="subpage-lead">Find the places, people and practical services that can make your time here easier.</p>
        <form className="search-form subpage-search" action="/explore" method="get" role="search">
          <label className="sr-only" htmlFor="directory-search">Search the directory</label>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input id="directory-search" name="q" type="search" defaultValue={query} placeholder="Search places, services or categories..." />
          <button type="submit">Search</button>
        </form>
        {query ? <p className="search-context">Search results for <strong>“{query}”</strong>.</p> : null}
      </section>
      <section className="page-shell directory-section">
        <div className="directory-heading">
          <div><p className="eyebrow section-kicker">BROWSE BY NEED</p><h2>{selected?.title ?? "What are you looking for?"}</h2></div>
          <Link className="directory-count" href="/explore">VIEW ALL CATEGORIES ↗</Link>
        </div>
        {filtered.length > 0 ? (
          <div className="directory-grid">
            {filtered.map((item, index) => (
              <Link className="directory-card" href={`/explore?category=${item.slug}`} key={item.slug}>
                <span className="directory-number">0{index + 1}</span>
                <span className="directory-card-title">{item.title}</span>
                <span className="directory-card-description">{item.description}</span>
                <span className="directory-card-link">Browse category <b>↗</b></span>
              </Link>
            ))}
          </div>
        ) : null}
        <div className="published-listings">
          <div className="directory-heading listing-heading">
            <div><p className="eyebrow section-kicker">PUBLISHED LOCAL PROFILES</p><h2>{query || selected ? "Matching places" : "Places in Iten"}</h2></div>
            {listings ? <span className="directory-count">{listings.length} {listings.length === 1 ? "LISTING" : "LISTINGS"}</span> : null}
          </div>
          {listings === null ? (
            <div className="directory-note"><span className="note-mark">i</span><div><strong>The live directory is not connected yet.</strong><p>Published business profiles will appear here once the directory database is configured.</p></div></div>
          ) : listings.length > 0 ? (
            <div className="listing-grid">
              {listings.map((listing) => (
                <article className="listing-card" key={listing.id}>
                  {listing.cover_image_url ? <img src={listing.cover_image_url} alt="" loading="lazy" /> : <div className="listing-placeholder" aria-hidden="true">DISCOVER ITEN</div>}
                  <div className="listing-card-body">
                    <p className="listing-category">{listing.categories?.name ?? "Local listing"}{listing.is_verified ? <span> · VERIFIED</span> : null}</p>
                    <h3>{listing.name}</h3>
                    {listing.short_description ? <p>{listing.short_description}</p> : null}
                    {listing.area || listing.address ? <p className="listing-location">{listing.area ?? listing.address}</p> : null}
                    <div className="listing-actions">
                      {listing.whatsapp ? <a href={`https://wa.me/${listing.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer">WhatsApp ↗</a> : null}
                      {listing.website ? <a href={listing.website} target="_blank" rel="noreferrer">Website ↗</a> : null}
                      {listing.phone ? <a href={`tel:${listing.phone}`}>Call ↗</a> : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><strong>No published listings yet.</strong><p>We are gathering and checking local business information. We will not fill this directory with invented profiles or ratings.</p><Link className="underlined-link" href="/for-businesses">Learn about being listed <span>→</span></Link></div>
          )}
        </div>
        <div className="directory-note">
          <span className="note-mark">i</span>
          <div><strong>Accuracy comes before volume.</strong><p>Profiles are published only after their details have been checked. Contact businesses directly to confirm availability, prices and opening hours before travelling.</p></div>
        </div>
        <Link className="underlined-link" href="/">Back to the homepage <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
