"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    number: "01",
    title: "Places to stay",
    description: "Find a base for a night, a training block or a longer stay.",
    href: "/explore?category=accommodation",
    className: "category-stay"
  },
  {
    number: "02",
    title: "Train in Iten",
    description: "Explore training facilities, running groups and local support.",
    href: "/explore?category=training",
    className: "category-train"
  },
  {
    number: "03",
    title: "Food & everyday",
    description: "Find places to eat and the essentials that make a stay easier.",
    href: "/explore?category=food",
    className: "category-food"
  },
  {
    number: "04",
    title: "Explore the area",
    description: "Discover local experiences, viewpoints and places beyond the track.",
    href: "/explore?category=experiences",
    className: "category-explore"
  },
  {
    number: "05",
    title: "Nearby services",
    description: "Find selected specialist and visitor services in Eldoret when you need to go further.",
    href: "/eldoret-services",
    className: "category-services"
  }
];

const essentials = [
  ["Getting here", "Plan the journey to Iten and understand local transport.", "/guides#getting-here"],
  ["Your first few days", "A practical starting point for settling into town.", "/guides#first-days"],
  ["Training at altitude", "Useful context for preparing for a training stay.", "/guides#training-in-iten"]
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mark({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="Discover Iten home">
      <svg className="brand-mark" viewBox="0 0 44 40" aria-hidden="true">
        <path d="M3 31 14.5 12 22 23 31 7 41 31" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 35h38" fill="none" stroke="#C49B63" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="brand-wordmark">DISCOVER <b>ITEN</b></span>
    </Link>
  );
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Mark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/explore">Explore</Link>
            <Link href="/explore?category=training">Training</Link>
            <Link href="/guides">Visitor guide</Link>
            <Link href="/eldoret-services">Nearby services</Link>
            <Link href="/for-businesses">For businesses</Link>
          </nav>
          <Link className="header-cta" href="/explore">
            Start exploring <ArrowUpRight />
          </Link>
          <div className="mobile-menu">
            <button
              type="button"
              aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span></span><span></span>
            </button>
            <nav id="mobile-nav" className={isMenuOpen ? "open" : "closed"} aria-label="Mobile navigation">
              <Link href="/explore" onClick={() => setIsMenuOpen(false)}>Explore</Link>
              <Link href="/explore?category=training" onClick={() => setIsMenuOpen(false)}>Training</Link>
              <Link href="/guides" onClick={() => setIsMenuOpen(false)}>Visitor guide</Link>
              <Link href="/eldoret-services" onClick={() => setIsMenuOpen(false)}>Nearby services</Link>
              <Link href="/for-businesses" onClick={() => setIsMenuOpen(false)}>For businesses</Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line"></span> A LOCAL GUIDE TO ITEN, KENYA</p>
              <h1>Find your place<br />in <em>Iten.</em></h1>
              <p className="hero-description">
                New to the Home of Champions? Find places to stay, ways to train and the local essentials that make your time here feel easier.
              </p>
              <form className="search-form" action="/explore" method="get" role="search">
                <label className="sr-only" htmlFor="site-search">What are you looking for?</label>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
                <input id="site-search" name="q" type="search" placeholder="Try accommodation, training, food..." />
                <button type="submit">Search <ArrowUpRight /></button>
              </form>
              <div className="quick-links" aria-label="Popular searches">
                <span>START WITH</span>
                <Link href="/explore?category=accommodation">Accommodation</Link>
                <Link href="/explore?category=training">Training</Link>
                <Link href="/explore?category=essentials">Essentials</Link>
              </div>
            </div>
            <div className="hero-visual" aria-label="Illustration of the highland landscape around Iten">
              <div className="hero-image-frame hero-photo-frame">
                <Image
                  src="/images/iten-gateway-hero.webp"
                  alt="Welcome to Iten, Home of Champions — the town entrance arch"
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 48vw"
                  className="hero-photo"
                />
                <div className="hero-photo-caption"><span>WELCOME TO ITEN</span><span>HOME OF CHAMPIONS · KENYA</span></div>
              </div>
              <div className="visual-note">
                <span className="note-rule"></span>
                <span>Highland air. Open horizons.<br />A place to find your rhythm.</span>
              </div>
              <span className="hero-index">01 / 04</span>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>MADE FOR THE CURIOUS, THE COMMITTED & THE FIRST-TIME VISITOR</span>
            <span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span>
          </div>
        </section>

        <section className="intro-section section-pad">
          <div className="page-shell intro-grid">
            <p className="eyebrow section-kicker">A GOOD PLACE TO BEGIN</p>
            <div className="intro-content">
              <h2>More than a training destination.<br /><em>A town to get to know.</em></h2>
              <p>
                Iten draws people from around the world. But knowing where to stay, where to find what you need and how life works locally can take time. We bring the useful details together, so you can spend less time figuring things out and more time experiencing the place.
              </p>
            </div>
          </div>
        </section>

        <section className="discover-section section-pad" id="explore">
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-kicker">EXPLORE WITH PURPOSE</p>
                <h2>What brings you<br /><em>to Iten?</em></h2>
              </div>
              <p className="section-aside">Start with what you need. Find the local places and services that help make your stay your own.</p>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <Link className={`category-card ${category.className}`} href={category.href} key={category.number}>
                  <div className="category-card-top"><span>{category.number}</span><span className="category-arrow"><ArrowUpRight /></span></div>
                  <div className="category-card-copy">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <span className="text-link">Explore category <span>→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="guide-section section-pad">
          <div className="page-shell guide-layout">
            <div className="guide-art">
              <div className="guide-art-inner">
                <span className="guide-art-label">THE ITEN FIELD NOTES</span>
                <div className="guide-art-lines"></div>
                <div className="guide-art-title">A little local<br /><em>knowledge</em><br />goes a long way.</div>
                <span className="guide-art-foot">ELGEYO-MARAKWET · KENYA</span>
              </div>
            </div>
            <div className="guide-copy">
              <p className="eyebrow section-kicker">THE VISITOR GUIDE</p>
              <h2>Arrive with a plan.<br /><em>Settle in with ease.</em></h2>
              <p className="guide-intro">The practical things matter. Get clear, straightforward information to help you prepare for your time in Iten.</p>
              <div className="guide-list">
                {essentials.map(([title, description, href], index) => (
                  <Link href={href} className="guide-list-item" key={title}>
                    <span className="guide-list-number">0{index + 1}</span>
                    <span className="guide-list-copy"><strong>{title}</strong><small>{description}</small></span>
                    <span className="guide-list-arrow"><ArrowUpRight /></span>
                  </Link>
                ))}
              </div>
              <Link className="underlined-link" href="/guides">Read the visitor guide <span>→</span></Link>
            </div>
          </div>
        </section>

        
        <section className="local-photo-section section-pad" aria-labelledby="local-photo-title">
          <div className="page-shell">
            <div className="local-photo-heading">
              <div>
                <p className="eyebrow section-kicker">A SENSE OF PLACE</p>
                <h2 id="local-photo-title">Look beyond<br /><em>the town.</em></h2>
              </div>
              <p>From the Kerio Valley escarpment to the dramatic river gorge, the wider landscape is part of what makes this corner of Kenya distinctive.</p>
            </div>
            <div className="local-photo-grid">
              <figure className="local-photo-card local-photo-wide">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/KERIO_VIEW_POINT_ON_THE_KIEYO_ESCARPMENT_-_ITEN_KENYA.jpg"
                  alt="Wide view across the Kerio Valley from the Iten escarpment"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 760px) 100vw, 65vw"
                />
                <figcaption>
                  <span><strong>Kerio Viewpoint</strong><small>The escarpment above the Kerio Valley</small></span>
                  <small>Photo: Elias Yator · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:KERIO_VIEW_POINT_ON_THE_KIEYO_ESCARPMENT_-_ITEN_KENYA.jpg" target="_blank" rel="noreferrer">Source</a></small>
                </figcaption>
              </figure>
              <figure className="local-photo-card">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/4/4d/A_section_of_cheploch_gorge.jpg"
                  alt="The narrow rocky channel of Cheploch Gorge on the River Kerio"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 760px) 100vw, 35vw"
                />
                <figcaption>
                  <span><strong>Cheploch Gorge</strong><small>A wider-region excursion along the River Kerio</small></span>
                  <small>Photo: Ronguno Bernard · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:A_section_of_cheploch_gorge.jpg" target="_blank" rel="noreferrer">Source</a></small>
                </figcaption>
              </figure>
            </div>
            <p className="photo-credit-note">The two landscape photographs are shared under Creative Commons Attribution-ShareAlike 4.0. They are credited to their photographers and linked to their original source pages. The Cheploch Gorge image depicts a destination in the wider county, not in Iten town.</p>
          </div>
        </section>

        <section className="business-section">
          <div className="page-shell business-inner">
            <div>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-line"></span> FOR LOCAL BUSINESSES</p>
              <h2>Good local businesses<br /><em>deserve to be found.</em></h2>
              <p>Put your business in front of people discovering Iten. Build a clear profile and help visitors find the services you offer.</p>
              <Link className="button button-light" href="/for-businesses">Discover business listings <ArrowUpRight /></Link>
            </div>
            <div className="business-aside">
              <span className="business-aside-number">02</span>
              <p>LOCAL KNOWLEDGE<br />MEETS GLOBAL CURIOSITY.</p>
              <span className="business-aside-rule"></span>
              <span className="business-aside-small">A better connection between visitors and the people who make Iten what it is.</span>
            </div>
          </div>
        </section>

        <section className="closing-section section-pad">
          <div className="page-shell closing-inner">
            <p className="eyebrow section-kicker">YOUR TIME IN ITEN STARTS HERE</p>
            <h2>Come for what moves you.<br /><em>Stay for what you discover.</em></h2>
            <Link className="underlined-link" href="/explore">Explore Iten <span>→</span></Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand-block">
            <Mark light />
            <p>A thoughtful local guide to living, training and experiencing Iten, Kenya.</p>
          </div>
          <div className="footer-column"><span>DISCOVER</span><Link href="/explore">Explore Iten</Link><Link href="/guides">Visitor guide</Link><Link href="/eldoret-services">Nearby services</Link><Link href="/explore?category=training">Training</Link></div>
          <div className="footer-column"><span>PARTNER</span><Link href="/for-businesses">For businesses</Link><Link href="/for-businesses#how-it-works">How it works</Link></div>
          <div className="footer-column"><span>THE DETAILS</span><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link></div>
        </div>
        <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Discover Iten. Made with local perspective.</span><span>ITEN, KENYA</span></div>
      </footer>
    </>
  );
}
