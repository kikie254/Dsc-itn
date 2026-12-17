import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visitor guide",
  description: "Practical planning notes for your first visit to Iten, Kenya."
};

const sections = [
  {
    id: "getting-here",
    number: "01",
    title: "Getting to Iten",
    intro: "Plan your onward journey before you travel.",
    body: "Iten is in Elgeyo-Marakwet County in western Kenya. Many visitors plan their journey through a larger transport hub before arranging the final leg to town. Check current routes, operators, departure points and journey times directly with transport providers before setting off. If you are arriving late, arrange your onward transport and accommodation in advance."
  },
  {
    id: "first-days",
    number: "02",
    title: "Your first few days",
    intro: "Give yourself time to get oriented.",
    body: "Confirm your accommodation, keep important contact details accessible and ask your host about nearby shops, transport and everyday services. Carry some Kenyan shillings for small purchases, check that your phone can connect locally and save offline copies of essential travel information. Opening hours and payment options can vary, so confirm before making a special trip."
  },
  {
    id: "training-in-iten",
    number: "03",
    title: "Training in Iten",
    intro: "Prepare thoughtfully for a high-altitude training stay.",
    body: "Iten is widely known as a high-altitude training destination. If you are arriving to train, plan an adjustment period and avoid assuming that your usual training load will feel the same. Speak with a qualified coach or healthcare professional about an appropriate plan for your circumstances. Confirm access, fees and schedules with any training facility before visiting."
  }
];

export default function GuidesPage() {
  return (
    <main className="subpage">
      <header className="subpage-header"><div className="page-shell subpage-header-inner">
        <Link className="brand" href="/"><span className="brand-mark-simple" aria-hidden="true">⌁</span><span className="brand-wordmark">DISCOVER <b>ITEN</b></span></Link>
        <nav aria-label="Main navigation"><Link href="/">Home</Link><Link href="/explore">Explore</Link><Link href="/for-businesses">For businesses</Link></nav>
      </div></header>
      <section className="subpage-hero page-shell">
        <p className="eyebrow section-kicker">THE ITEN FIELD NOTES</p>
        <h1>Arrive <em>well.</em></h1>
        <p className="subpage-lead">Straightforward starting points for planning your visit and finding your feet in Iten. We’ll keep adding locally checked information as the guide grows.</p>
      </section>
      <section className="page-shell guide-article-list">
        {sections.map((section) => (
          <article className="guide-article" id={section.id} key={section.id}>
            <span className="guide-article-number">{section.number}</span>
            <div><p className="eyebrow section-kicker">VISITOR GUIDE</p><h2>{section.title}</h2><h3>{section.intro}</h3><p>{section.body}</p></div>
          </article>
        ))}
        <div className="directory-note"><span className="note-mark">i</span><div><strong>Local details are being verified.</strong><p>This guide is an initial planning resource, not a substitute for current transport, medical or official travel advice. Confirm time-sensitive details with the relevant provider.</p></div></div>
        <p className="guide-regional-note">Need a specialist service beyond Iten? <Link href="/eldoret-services">See selected Eldoret providers <span>→</span></Link></p>
        <Link className="underlined-link" href="/explore">Explore local categories <span>→</span></Link>
      </section>
      <footer className="simple-footer"><div className="page-shell"><span>© {new Date().getFullYear()} Discover Iten</span><span>ITEN, KENYA</span></div></footer>
    </main>
  );
}
