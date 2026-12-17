import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Pre-launch privacy information for Discover Iten."
};

export default function PrivacyPage() {
  return (
    <main className="subpage">
      <header className="subpage-header"><div className="page-shell subpage-header-inner">
        <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/contact">Contact</Link></nav>
      </div></header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">YOUR INFORMATION</p>
        <h1>Privacy <em>matters.</em></h1>
        <p className="subpage-lead">This is a pre-launch privacy information page. The public directory is not yet accepting account registrations, business submissions or visitor enquiries.</p>
      </section>
      <section className="page-shell guide-article-list">
        <article className="guide-article"><span className="guide-article-number">01</span><div><h2>Before data collection begins</h2><p>Before enabling contact forms, accounts, analytics, advertising or business submissions, Discover Iten will publish a full privacy notice explaining what information is collected, why it is used, the applicable legal basis, who it may be shared with, how long it is kept and how people can exercise their rights.</p></div></article>
        <article className="guide-article"><span className="guide-article-number">02</span><div><h2>Questions and requests</h2><p>Privacy contact details will be published before personal-data submission features are activated. Do not submit sensitive personal information through this pre-launch website.</p></div></article>
        <Link className="underlined-link" href="/">Return to Discover Iten <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
