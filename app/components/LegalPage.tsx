export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main style={{ background: "var(--champagne)", minHeight: "100vh", padding: "7rem 0 6rem" }}>
      <div className="container" style={{ maxWidth: "780px" }}>
        <a
          href="/"
          style={{
            display: "inline-block",
            marginBottom: "2.5rem",
            fontSize: "0.85rem",
            color: "var(--petrol)",
            textDecoration: "none",
          }}
        >
          ← Zurück zur Startseite
        </a>
        <h1 className="section-heading" style={{ marginBottom: "2rem", fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
          {title}
        </h1>
        <div className="body-copy legal-copy" style={{ fontSize: "0.98rem" }}>
          {children}
        </div>
      </div>
      <style>{`
        .legal-copy h2 {
          font-family: var(--font-serif);
          color: var(--petrol-deep);
          font-size: 1.25rem;
          font-weight: 500;
          margin: 2.2rem 0 0.8rem;
        }
        .legal-copy p, .legal-copy li {
          margin-bottom: 0.9rem;
        }
        .legal-copy a {
          color: var(--petrol);
        }
      `}</style>
    </main>
  );
}
