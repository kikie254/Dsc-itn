import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Iten",
  description: "Explore accommodation, training, food, essential services and experiences in Iten, Kenya."
};

const categories = [
  {
    title: "Accommodation",
    description: "Places to stay for a short visit or a longer training block.",
    slug: "accommodation",
    keywords: "stay hotel guesthouse lodging rooms apartment"
  },
  {
    title: "Training",
    description: "Training facilities, running groups and athlete support.",
    slug: "training",
    keywords: "run running camp coach gym track athlete altitude"
  },
  {
    title: "Food & dining",
    description: "Places to eat, coffee and everyday food options.",
    slug: "food",
    keywords: "restaurant cafe coffee meal food dining"
  },
  {
    title: "Essential services",
    description: "Useful services for getting settled and around town.",
    slug: "essentials",
    keywords: "transport taxi health clinic pharmacy bank internet sim"
  },
  {
    title: "Experiences",
    description: "Local places, viewpoints and things to discover.",
    slug: "experiences",
    keywords: "tour sightseeing viewpoint visit explore trip"
  }
];

type ExplorePageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const selectedCategory = params.category ?? "";
  const normalizedQuery = query.toLocaleLowerCase();
  const filtered = categories.filter((item) => {
    const categoryMatch = !selectedCategory || item.slug === selectedCategory;
    const queryMatch = !normalizedQuery || `${item.title} ${item.description} ${item.keywords}`.toLocaleLowerCase().includes(normalizedQuery);
    return categoryMatch && queryMatch;
  });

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
        {query ? <p className="search-context">Category matches for <strong>“{query}”</strong>.</p> : null}
      </section>
      <section className="page-shell directory-section">
        <div className="directory-heading">
          <div><p className="eyebrow section-kicker">BROWSE BY NEED</p><h2>{selectedCategory ? categories.find((item) => item.slug === selectedCategory)?.title ?? "Explore categories" : "What are you looking for?"}</h2></div>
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
        ) : (
          <div className="empty-state"><strong>No category matches that search yet.</strong><p>Try a broader term, or browse all categories while the local directory is being built.</p><Link className="underlined-link" href="/explore">Browse all categories <span>→</span></Link></div>
        )}
        <div className="directory-note">
          <span className="note-mark">i</span>
          <div><strong>We’re building the local directory.</strong><p>Business profiles are being gathered and checked. We’ll only publish details that can be verified, rather than showing made-up listings or ratings.</p></div>
        </div>
        <Link className="underlined-link" href="/">Back to the homepage <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
