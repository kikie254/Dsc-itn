import Link from "next/link";
import type { Metadata } from "next";
import DirectoryBrowser from "./directory-browser";
import { categories, getPublishedListings } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Explore Iten",
  description:
    "Explore Iten with a practical town map and a searchable directory of verified accommodation, training, food, essential services and experiences."
};

type ExplorePageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const selectedCategory = params.category ?? "";
  const listings = getPublishedListings();

  return (
    <main className="subpage">
      <header className="subpage-header">
        <div className="page-shell subpage-header-inner">
          <Link className="brand" href="/">
            <span className="brand-mark-simple" aria-hidden="true">⌁</span>
            <span className="brand-wordmark">DISCOVER <b>ITEN</b></span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/guides">Visitor guide</Link>
            <Link href="/eldoret-services">Nearby services</Link>
            <Link href="/for-businesses">For businesses</Link>
          </nav>
        </div>
      </header>

      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">THE LOCAL DIRECTORY</p>
        <h1>Explore <em>Iten.</em></h1>
        <p className="subpage-lead">
          Find the places, people and practical services that can make your time here easier.
        </p>
        <form className="search-form subpage-search" action="/explore" method="get" role="search">
          <label className="sr-only" htmlFor="directory-search">Search the directory</label>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            id="directory-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search places, services or categories..."
          />
          {selectedCategory ? <input type="hidden" name="category" value={selectedCategory} /> : null}
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="page-shell directory-section">
        <DirectoryBrowser
          listings={listings}
          initialQuery={query}
          initialCategory={selectedCategory}
          categories={categories}
        />
        <Link className="underlined-link" href="/">Back to the homepage <span>→</span></Link>
      </section>

      <footer className="simple-footer">
        <div className="page-shell">
          <span>© {new Date().getFullYear()} Discover Iten</span>
          <span>ITEN, KENYA</span>
        </div>
      </footer>
    </main>
  );
}
