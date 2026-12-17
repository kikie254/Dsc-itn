import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nearby services in Eldoret",
  description:
    "Find selected Eldoret-based healthcare, physiotherapy, currency exchange, laundry, transport and courier providers useful to visitors staying in Iten."
};

type RegionalProvider = {\n  category: string;\n  name: string;\n  location: string;\n  phone: string;\n  email?: string;\n  whatsapp?: string;\n  website?: string;\n  summary: string;\n  source: string;\n  sourceUrl: string;\n  mapUrl: string;\n};\n\nconst providers: RegionalProvider[] = [
  {
    category: "Physiotherapy & sports recovery",
    name: "Nova Physiotherapy & Sports Centre",
    location: "Daima Towers, Eldoret, Kenya",
    phone: "+254 715 292 871",
    summary:
      "A physiotherapy clinic listed in Eldoret. Contact the clinic to ask about assessment, rehabilitation appointments and whether it can support visitors travelling from Iten.",
    source: "Business listing",
    sourceUrl: "https://www.google.com/maps/search/?api=1&query=Nova+Physiotherapy+%26+Sports+Centre+Daima+Towers+Eldoret",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Nova+Physiotherapy+%26+Sports+Centre+Daima+Towers+Eldoret"
  },
  {
    category: "Hospital & diagnostics",
    name: "LifeCare Multispeciality Hospital",
    location: "Eldoret–Malaba Road, Eldoret, Kenya",
    phone: "+254 730 950 000",
    summary:
      "A private multispeciality hospital in Eldoret. For urgent symptoms, use local emergency services or the nearest appropriate facility; call ahead for non-emergency appointments and confirm the department you need.",
    source: "Business listing",
    sourceUrl: "https://www.google.com/maps/search/?api=1&query=LifeCare+Multispeciality+Hospital+Eldoret",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=LifeCare+Multispeciality+Hospital+Eldoret"
  },
  {
    category: "Foreign currency exchange",
    name: "Wallstreet Bureau De Change Ltd",
    location: "Barngetuny Plaza, Uganda Road, Eldoret, Kenya",
    phone: "+254 733 665 555",
    email: "wallstreet756@gmail.com",
    summary:
      "Listed in the Kenya Forex Bureau Association directory. Ask which currencies are available, the current rate, fees and identification requirements before travelling.",
    source: "Kenya Forex Bureau Association",
    sourceUrl: "https://www.kfra.or.ke/forex-bureau-members-directory/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Wallstreet+Bureau+De+Change+Barngetuny+Plaza+Eldoret"
  },
  {
    category: "Laundry & dry cleaning",
    name: "Royal Laundry & Dry Cleaners",
    location: "Rock Centre, Eldoret–Iten Road, Eldoret, Kenya",
    phone: "+254 790 212 210",
    website: "https://www.royallaundryanddrycleaners.com/",
    summary:
      "Offers wash, dry, ironing, folding and dry-cleaning services. Its website advertises pickup and delivery; confirm whether collection or return delivery can be arranged at your accommodation in Iten.",
    source: "Provider website",
    sourceUrl: "https://www.royallaundryanddrycleaners.com/contact/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Royal+Laundry+Rock+Centre+Eldoret+Iten+Road"
  },
  {
    category: "Airport transfers & car hire",
    name: "Eliners Tours & Car Hire",
    location: "Mini Market Building, Office 04, Eldoret Eastleigh, Kenya",
    phone: "+254 714 392 633",
    whatsapp: "+254 714 392 633",
    website: "https://www.elinerstourscarhire.com/",
    summary:
      "Advertises airport transfers, self-drive and chauffeur-driven car hire. Its website describes transfers to Iten; confirm pickup point, vehicle, fare and availability directly.",
    source: "Provider website",
    sourceUrl: "https://www.elinerstourscarhire.com/contact-us",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Eliners+Tours+%26+Car+Hire+Mini+Market+Building+Eldoret"
  },
  {
    category: "Courier & parcel services",
    name: "G4S Courier — Eldoret",
    location: "Eldoret Main Offices, next to Paul's Bakery, Eldoret, Kenya",
    phone: "+254 732 171 000",
    email: "eldoret.branch@ke.g4s.com",
    website: "https://www.g4s.com/",
    summary:
      "G4S lists an Eldoret office and service centres. Contact the branch to confirm parcel acceptance, delivery coverage, collection arrangements and current opening hours.",
    source: "G4S office locator",
    sourceUrl: "https://g4s-portal.logixplatform.com/office-loaction.html",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=G4S+Eldoret+Main+Offices+Pauls+Bakery"
  }
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function EldoretServicesPage() {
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
            <Link href="/explore">Explore Iten</Link>
            <Link href="/guides">Visitor guide</Link>
          </nav>
        </div>
      </header>

      <section className="subpage-hero page-shell eldoret-hero">
        <p className="eyebrow section-kicker">BEYOND ITEN · ELDORET, KENYA</p>
        <h1>When you need<br /><em>a little further.</em></h1>
        <p className="subpage-lead">
          Some specialist services may require a trip beyond Iten. This guide
          points visitors to selected providers based in Eldoret, with contact
          details and directions to help you enquire before making the journey.
        </p>
        <div className="eldoret-intro-note">
          <strong>Important travel note</strong>
          <p>
            These are Eldoret-based providers, not Iten branches. Their inclusion
            does not mean they offer collection, delivery or appointments in Iten.
            Contact each provider to confirm service, availability, price and
            transport arrangements before travelling.
          </p>
        </div>
      </section>

      <section className="page-shell eldoret-directory">
        <div className="section-heading eldoret-section-heading">
          <div>
            <p className="eyebrow section-kicker">SELECTED REGIONAL OPTIONS</p>
            <h2>Useful services<br /><em>within reach.</em></h2>
          </div>
          <p className="section-aside">
            A starting shortlist for international athletes and other visitors.
            It is not a ranking or endorsement.
          </p>
        </div>

        <div className="eldoret-provider-list">
          {providers.map((provider, index) => (
            <article className="eldoret-provider" key={provider.name}>
              <div className="eldoret-provider-number">0{index + 1}</div>
              <div className="eldoret-provider-main">
                <p className="eyebrow section-kicker">{provider.category}</p>
                <h2>{provider.name}</h2>
                <p>{provider.summary}</p>
                <div className="eldoret-provider-facts">
                  <div><span>ELDORET LOCATION</span><strong>{provider.location}</strong></div>
                  <div><span>PHONE</span><strong><a href={`tel:${provider.phone.replace(/\s/g, "")}`}>{provider.phone}</a></strong></div>
                  {provider.email ? <div><span>EMAIL</span><strong><a href={`mailto:${provider.email}`}>{provider.email}</a></strong></div> : null}
                </div>
                <div className="eldoret-provider-actions">
                  {provider.whatsapp ? <a href={`https://wa.me/${provider.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp <Arrow /></a> : null}
                  {provider.website ? <a href={provider.website} target="_blank" rel="noreferrer">Provider website <Arrow /></a> : null}
                  <a href={provider.mapUrl} target="_blank" rel="noreferrer">Directions <Arrow /></a>
                  <a className="eldoret-source-link" href={provider.sourceUrl} target="_blank" rel="noreferrer">Source: {provider.source} <Arrow /></a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="directory-note eldoret-disclaimer">
          <span className="note-mark">i</span>
          <div>
            <strong>Research shortlist — reconfirm before publication as a verified partner.</strong>
            <p>
              Details were compiled from public provider pages, official directories
              and business listings. Discover Iten has not independently inspected
              these premises or confirmed a commercial partnership. Contact details,
              service coverage and operating hours can change.
            </p>
          </div>
        </div>
        <Link className="underlined-link" href="/explore">Back to Iten listings <span>→</span></Link>
      </section>

      <footer className="simple-footer">
        <div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div>
      </footer>
    </main>
  );
}
