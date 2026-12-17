export default function Loading() {
  return (
    <main
      aria-label="Loading Discover Iten"
      aria-busy="true"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "var(--ivory)",
        color: "var(--forest)",
        fontFamily: "var(--sans)"
      }}
    >
      <div style={{ display: "grid", justifyItems: "center", gap: "14px" }}>
        <span
          aria-hidden="true"
          style={{
            width: "34px",
            height: "34px",
            border: "3px solid var(--stone)",
            borderTopColor: "var(--forest)",
            borderRadius: "50%",
            animation: "discover-spin 0.8s linear infinite"
          }}
        />
        <p style={{ margin: 0, fontSize: "12px" }}>Loading Discover Iten…</p>
        <style>{`@keyframes discover-spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </main>
  );
}
