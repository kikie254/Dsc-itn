import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Discover Iten",
  description: "Learn about the purpose behind Discover Iten."
};

export default function AboutPage() {
  return (
    <main className="subpage">
      <header className="subpage-header"><div className="page-shell subpage-header-inner">
        <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/guides">Visitor guide</Link></nav>
      </div></header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">OUR POINT OF VIEW</p>
        <h1>Local insight.<br /><em>Open horizons.</em></h1>
        <p className="subpage-lead">Discover Iten is an independent visitor discovery project being built to make it easier to find useful local information, services and experiences in Iten, Kenya.</p>
      </section>
      <section className="page-shell guide-article-list">
        <article className="guide-article"><span className="guide-article-number">01</span><div><p className="eyebrow section-kicker">WHY WE’RE BUILDING IT</p><h2>A more welcoming first step.</h2><p>Finding reliable local information in a new place can be harder than it should be. Discover Iten aims to bring practical details into one clear, easy-to-use starting point for visitors, athletes and residents.</p></div></article>
        <article className="guide-article"><span className="guide-article-number">02</span><div><p className="eyebrow section-kicker">HOW WE WORK</p><h2>Useful information, honestly presented.</h2><p>We intend to publish business details only after they have been checked, distinguish sponsored placements from ordinary listings and make it clear when information is incomplete or awaiting confirmation.</p></div></article>
        <article className="guide-article"><span className="guide-article-number">03</span><div><p className="eyebrow section-kicker">ROOTED IN ITEN</p><h2>Built with local knowledge.</h2><p>The platform is being developed independently, with the aim of working respectfully with local businesses and contributors. A useful guide should represent the place accurately and help visitors connect directly with the people who make it special.</p></div></article>
        <Link className="underlined-link" href="/explore">Start exploring <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
