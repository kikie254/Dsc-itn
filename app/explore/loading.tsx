export default function ExploreLoading() {
  return (
    <main className="subpage" aria-label="Loading directory" aria-busy="true">
      <section className="subpage-hero page-shell">
        <div style={{ width: "150px", height: "10px", background: "var(--stone)", marginBottom: "22px" }} />
        <div style={{ width: "min(420px, 80%)", height: "68px", background: "var(--stone)", marginBottom: "18px" }} />
        <div style={{ width: "min(520px, 90%)", height: "42px", background: "var(--stone)" }} />
      </section>
      <section className="page-shell directory-section">
        <div className="directory-heading">
          <div style={{ width: "180px", height: "28px", background: "var(--stone)" }} />
          <div style={{ width: "90px", height: "12px", background: "var(--stone)" }} />
        </div>
        <div className="directory-grid">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="directory-card" aria-hidden="true">
              <div style={{ width: "28px", height: "10px", background: "var(--stone)" }} />
              <div style={{ width: "75%", height: "26px", marginTop: "24px", background: "var(--stone)" }} />
              <div style={{ width: "100%", height: "32px", marginTop: "10px", background: "var(--stone)" }} />
            </div>
          ))}
        </div>
        <p className="sr-only">Loading directory listings…</p>
      </section>
    </main>
  );
}
