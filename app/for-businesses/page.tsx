import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For local businesses",
  description: "Learn how Discover Iten will help local businesses reach visitors looking for services in Iten, Kenya."
};

const benefits = [
  ["Be easier to find", "Give visitors one clear place to discover what you offer and where to find you."],
  ["Show the useful details", "Present your services, location, contact information and opening hours in a clear profile."],
  ["Build trust through accuracy", "Help visitors make informed decisions with current, checked business information."]
];

export default function ForBusinessesPage() {
  return (
    <main className="subpage">
      <header className="subpage-header">
        <div className="page-shell subpage-header-inner">
          <Link className="brand" href="/"><span className="brand-mark-simple">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
          <nav><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/guides">Visitor guide</Link></nav>
        </div>
      </header>
      <section className="business-page-hero">
        <div className="page-shell business-page-hero-inner">
          <div>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line"></span> FOR ITEN BUSINESSES</p>
            <h1>Help more people<br /><em>find your business.</em></h1>
            <p>Discover Iten is being built to connect local businesses with international athletes, visitors and people looking for services in town.</p>
            <a className="button button-light" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="business-page-stamp"><span>LOCAL</span><strong>ITEN</strong><span>GLOBAL REACH</span></div>
        </div>
      </section>
      <section className="page-shell business-benefits section-pad">
        <div className="section-heading">
          <div><p className="eyebrow section-kicker">A CLEARER WAY TO BE DISCOVERED</p><h2>Your business.<br /><em>In the right place.</em></h2></div>
          <p className="section-aside">Visitors need reliable local information. Businesses need a straightforward way to present what they do. Discover Iten is designed to bring those needs together.</p>
        </div>
        <div className="benefit-list">
          {benefits.map(([title, description], index) => (
            <article className="benefit-row" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className="business-process" id="how-it-works">
        <div className="page-shell process-inner">
          <p className="eyebrow eyebrow-light">THE ONBOARDING PROCESS</p>
          <h2>Simple, useful<br /><em>and built around you.</em></h2>
          <div className="process-steps">
            <div><span>01</span><strong>Share your details</strong><p>Tell us your business name, location, services and best contact details.</p></div>
            <div><span>02</span><strong>Information is checked</strong><p>We review submitted details before a profile is published.</p></div>
            <div><span>03</span><strong>Visitors can find you</strong><p>Your profile helps visitors understand what you offer and how to reach you.</p></div>
          </div>
          <p className="onboarding-note">Business onboarding is being prepared for the first release. Listing availability and any future paid options will be communicated clearly before businesses commit.</p>
          <Link className="button button-light" href="/contact">Contact the Discover Iten team <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
