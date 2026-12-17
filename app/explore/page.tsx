import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Iten",
  description: "Explore accommodation, training, food, essential services and experiences in Iten, Kenya."
};

const categories = [
  ["Accommodation", "Places to stay for a short visit or a longer training block.", "accommodation"],
  ["Training", "Training facilities, running groups and athlete support.", "training"],
  ["Food & dining", "Places to eat, coffee and everyday food options.", "food"],
  ["Essential services", "Useful services for getting settled and around town.", "essentials"],
  ["Experiences", "Local places, viewpoints and things to discover.", "experiences"]
];

type ExplorePageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const selectedCategory = params.category ?? "";
  const selected = categories.find((item) => item[2] === selectedCategory);

  return (
    <main className="subpage">
      <header className="subpage-header">
        <div className="page-shell subpage-header-inner">
          <Link className="brand" href="/"><span className="brand-mark-simple">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
          <nav><Link href="/">Home</Link><Link href="/guides">Visitor guide</Link><Link href="/for-businesses">For businesses</Link></nav>
        </div>
      </header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">THE LOCAL DIRECTORY</p>
        <h1>Explore <em>Iten.</em></h1>
        <p className="subpage-lead">Find the places, people and practical services that can make your time here easier.</p>
        <form className="search-form subpage-search" action="/explore" method="get" role="search">
          <label className="sr-only" htmlFor="directory-search">Search the directory</label>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input id="directory-search" name="q" defaultValue={query} placeholder="Search places, services or categories..." />
          <button type="submit">Search</button>
        </form>
        {query ? <p className="search-context">Showing the directory starting point for <strong>“{query}”</strong>.</p> : null}
      </section>
      <section className="page-shell directory-section">
        <div className="directory-heading">
          <div><p className="eyebrow section-kicker">BROWSE BY NEED</p><h2>{selected ? selected[0] : "What are you looking for?"}</h2></div>
          <span className="directory-count">ITEN · KENYA</span>
        </div>
        <div className="directory-grid">
          {categories.filter((item) => !selectedCategory || item[2] === selectedCategory).map((item, index) => (
            <Link className="directory-card" href={`/explore?category=${item[2]}`} key={item[2]}>
              <span className="directory-number">0{index + 1}</span>
              <span className="directory-card-title">{item[0]}</span>
              <span className="directory-card-description">{item[1]}</span>
              <span className="directory-card-link">Browse category <b>↗</b></span>
            </Link>
          ))}
        </div>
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
