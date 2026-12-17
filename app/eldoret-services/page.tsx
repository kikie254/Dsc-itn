import Link from "next/link";
import type { Metadata } from "next";

const pageTitle = "Specialist and visitor services near Iten";
const pageDescription =
  "Find services in Iten first, plus selected Eldoret options for foreign exchange, specialist healthcare, medical imaging and transport.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/eldoret-services"
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/eldoret-services",
    siteName: "Discover Iten",
    locale: "en_KE",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription
  }
};

type Provider = {
  category: string;
  name: string;
  location: string;
  phone: string;
  email?: string;
  website?: string;
  summary: string;
  source: string;
  sourceUrl: string;
  mapUrl: string;
};

const localOptions = [
  {
    category: "Sports massage & recovery",
    name: "Iten Fitness & Sports Massage Therapy",
    location: "MG53+969, Iten",
    phone: "+254 724 928 852",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Iten+Fitness+Sports+Massage+Therapy"
  },
  {
    category: "Local hospital & urgent care",
    name: "Iten County Referral Hospital",
    location: "Kerio Valley Road, Iten",
    phone: "+254 758 722 028",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Iten+County+Referral+Hospital"
  },
  {
    category: "Courier access point",
    name: "G4S Courier Services — Iten",
    location: "Kalyet Centre, Iten",
    phone: null,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=G4S+Courier+Services+Kalyet+Centre+Iten"
  }
];

const providers: Provider[] = [
  {
    category: "Foreign currency exchange · Eldoret",
    name: "Wallstreet Bureau De Change Ltd",
    location: "Barngetuny Plaza, Uganda Road, Eldoret, Kenya",
    phone: "+254 733 665 555",
    email: "wallstreet756@gmail.com",
    summary:
      "The Central Bank of Kenya's licensed-bureau directory lists Wallstreet in Eldoret. We did not find an Iten location in the directory during this research; recheck the live CBK directory before travelling. Call to confirm the currencies available, today's rate, fees and identification requirements.",
    source: "Central Bank of Kenya directory",
    sourceUrl: "https://centralbank.go.ke/licensed_institution/licenced-foreign-exchange-bureaus/",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Wallstreet+Bureau+De+Change+Barngetuny+Plaza+Eldoret"
  },
  {
    category: "Orthopaedic & trauma care · Eldoret",
    name: "St. Luke's Orthopaedic & Trauma Hospital",
    location: "Nandi Road area, Eldoret, Kenya",
    phone: "+254 707 611 625",
    summary:
      "An Eldoret hospital listed with an orthopaedic and trauma focus. This is a regional option to ask about for specialist assessment or referral needs that cannot be handled by a local provider. Confirm the relevant clinic, appointment and fees before travelling.",
    source: "Business listing",
    sourceUrl: "https://www.google.com/maps/search/?api=1&query=St+Lukes+Orthopaedic+%26+Trauma+Hospital+Eldoret",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=St+Lukes+Orthopaedic+%26+Trauma+Hospital+Eldoret"
  },
  {
    category: "Physiotherapy & rehabilitation · Eldoret",
    name: "Nova Physiotherapy & Sports Centre",
    location: "Daima Towers, Eldoret, Kenya",
    phone: "+254 715 292 871",
    summary:
      "An Eldoret physiotherapy clinic with a sports and musculoskeletal rehabilitation focus in public business information. It is an additional specialist option, not proof that physiotherapy is unavailable in Iten. Ask about the therapist's qualifications, assessment and treatment options.",
    source: "Business listing",
    sourceUrl: "https://www.google.com/maps/search/?api=1&query=Nova+Physiotherapy+%26+Sports+Centre+Daima+Towers+Eldoret",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Nova+Physiotherapy+%26+Sports+Centre+Daima+Towers+Eldoret"
  },
  {
    category: "Private multispeciality hospital · Eldoret",
    name: "Eldoret Hospital — Radiology",
    location: "Makasembo Road, Eldoret, Kenya",
    phone: "+254 53 206 2000",
    email: "info@eldorethospital.com",
    website: "https://www.eldorethospital.com/radiology.html",
    summary:
      "Eldoret Hospital publicly lists MRI, CT scan, X-ray, ultrasound, mammography and OPG services. Iten County Referral Hospital's public facility record lists X-ray and ultrasound; for MRI or CT, this Eldoret radiology department is a regional option. Confirm referrals, appointment availability and costs before travelling.",
    source: "Hospital radiology page",
    sourceUrl: "https://www.eldorethospital.com/radiology.html",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Eldoret+Hospital+Makasembo+Road+Eldoret"
  },
  {
    category: "Airport transfers & car hire · Eldoret",
    name: "Eliners Tours & Car Hire",
    location: "Mini Market Building, Office 04, Eldoret Eastleigh, Kenya",
    phone: "+254 714 392 633",
    website: "https://www.elinerstourscarhire.com/",
    summary:
      "Advertises airport transfers, self-drive and chauffeur-driven car hire, including routes to Iten. Treat this as an additional transport provider to compare with Iten-based operators. Confirm pickup point, vehicle, fare and availability directly.",
    source: "Provider website",
    sourceUrl: "https://www.elinerstourscarhire.com/contact-us",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Eliners+Tours+%26+Car+Hire+Mini+Market+Building+Eldoret"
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
        <p className="eyebrow section-kicker">VISITOR SUPPORT · ITEN & ELDORET</p>
        <h1>Know what is<br /><em>close at hand.</em></h1>
        <p className="subpage-lead">
          Start with services in Iten. If you need a specialist, a licensed
          foreign-exchange bureau or another provider beyond town, use the
          selected Eldoret options below and confirm details before travelling.
        </p>
        <div className="eldoret-intro-note">
          <strong>This is not a list of everything missing in Iten.</strong>
          <p>
            Research found local sports massage and recovery, hospital care and courier
            access in Iten. The Eldoret listings are additional or specialist
            options, not claims that these services do not exist locally. The
            clearest service gaps identified are access to a licensed forex bureau
            and MRI/CT imaging.
          </p>
        </div>
      </section>

      <section className="page-shell eldoret-directory">
        <div className="section-heading eldoret-section-heading">
          <div>
            <p className="eyebrow section-kicker">CHECK ITEN FIRST</p>
            <h2>Services already<br /><em>found in town.</em></h2>
          </div>
          <p className="section-aside">
            These local listings help visitors avoid an unnecessary trip to
            Eldoret. Call ahead to confirm current service and opening hours.
          </p>
        </div>
        <div className="local-options-grid">
          {localOptions.map((item) => (
            <article className="local-option" key={item.name}>
              <p className="eyebrow section-kicker">{item.category}</p>
              <h3>{item.name}</h3>
              <p>{item.location}</p>
              {item.phone ? <a href={`tel:${item.phone.replace(/\s/g, "")}`}>{item.phone}</a> : null}
              <a href={item.mapUrl} target="_blank" rel="noreferrer">Directions <Arrow /></a>
            </article>
          ))}
        </div>

        <div className="section-heading eldoret-section-heading">
          <div>
            <p className="eyebrow section-kicker">REGIONAL OPTIONS</p>
            <h2>When you need<br /><em>a little further.</em></h2>
          </div>
          <p className="section-aside">
            Selected Eldoret-based providers for services that may need specialist
            support or a trip beyond Iten. This is not a ranking or endorsement.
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
            <strong>Public-source research — not partner verification.</strong>
            <p>
              Discover Iten has not independently inspected these premises or
              confirmed commercial partnerships. Contact details, service
              coverage, opening hours and prices can change. Confirm directly
              before travelling. Medical listings are informational and are not
              medical advice or endorsements.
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
