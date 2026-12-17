"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Directory route error:", error);
  }, [error]);

  return (
    <main className="subpage" role="alert" style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "48px 24px" }}>
      <section style={{ maxWidth: "520px", textAlign: "center" }}>
        <p className="eyebrow section-kicker" style={{ justifyContent: "center" }}>TEMPORARILY UNAVAILABLE</p>
        <h1 style={{ color: "var(--forest)", fontFamily: "var(--serif)", fontWeight: 400 }}>The directory could not load.</h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>The page could not be loaded just now. Please try again.</p>
        <button type="button" onClick={() => reset()} style={{ border: 0, padding: "14px 20px", background: "var(--forest)", color: "var(--ivory)", cursor: "pointer" }}>Try again</button>
      </section>
    </main>
  );
}
