import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for Discover Iten."
};

export default function ContactPage() {
  return (
    <main className="subpage">
      <header className="subpage-header"><div className="page-shell subpage-header-inner">
        <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/for-businesses">For businesses</Link></nav>
      </div></header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">GET IN TOUCH</p>
        <h1>Let’s <em>connect.</em></h1>
        <p className="subpage-lead">Discover Iten is in its first build phase. Public visitor support and business onboarding contact channels will be published here before the directory opens.</p>
      </section>
      <section className="page-shell contact-panel">
        <p className="eyebrow section-kicker">CURRENT PROJECT STATUS</p>
        <h2>We’re preparing the first local listings.</h2>
        <p>We are not accepting visitor enquiries or business submissions through this website yet. This avoids collecting personal details before the contact and data-handling processes are ready.</p>
        <Link className="underlined-link" href="/for-businesses">Read about business listings <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
