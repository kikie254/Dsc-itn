import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found page-shell">
      <p className="eyebrow section-kicker">404 · PAGE NOT FOUND</p>
      <h1>Looks like<br /><em>you took a wrong turn.</em></h1>
      <p>The page you’re looking for may have moved or may not be part of the first release yet.</p>
      <Link className="button not-found-button" href="/">Back to Discover Iten <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
