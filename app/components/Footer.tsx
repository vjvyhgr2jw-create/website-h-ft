const links = [
  { href: "#start", label: "Startseite" },
  { href: "#angebote", label: "Angebote" },
  { href: "#ferienwohnungen", label: "Ferienwohnungen" },
  { href: "#unternehmen", label: "Unternehmen" },
  { href: "#kontakt", label: "Kontakt" },
];

const legal = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--petrol-deep)", padding: "4.5rem 0 2.5rem" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2.5rem",
            paddingBottom: "3rem",
            borderBottom: "1px solid var(--line-dark)",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "var(--cream)",
                display: "block",
                marginBottom: "0.9rem",
              }}
            >
              Höft <span style={{ color: "var(--gold-light)" }}>Immobilien</span>
            </span>
            <p style={{ color: "rgba(247,242,233,0.62)", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: "260px" }}>
              Immobilien mit Tradition und Weitblick – im Herzogtum Lauenburg,
              nahe Ostseeküste und Möllner Seenlandschaft.
            </p>
          </div>

          <div>
            <span style={footerHeading}>Navigation</span>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} style={footerLink}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span style={footerHeading}>Kontakt</span>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <li style={footerLink}>Am Horsberg 16, 23881 Alt-Mölln</li>
              <li>
                <a href="tel:+4945429001270" style={footerLink}>
                  04542 – 900 12 70
                </a>
              </li>
              <li>
                <a href="mailto:info@hoeft-immobilien.com" style={footerLink}>
                  info@hoeft-immobilien.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span style={footerHeading}>Rechtliches</span>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {legal.map((l) => (
                <li key={l.href}>
                  <a href={l.href} style={footerLink}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: "1.8rem",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.8rem",
            color: "rgba(247,242,233,0.5)",
            fontSize: "0.8rem",
          }}
        >
          <span>© {new Date().getFullYear()} Höft Immobilien. Alle Rechte vorbehalten.</span>
          <span>immowelt-Partner</span>
        </div>
      </div>
    </footer>
  );
}

const footerHeading: React.CSSProperties = {
  display: "block",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: "var(--gold-light)",
  marginBottom: "1.1rem",
};

const footerLink: React.CSSProperties = {
  color: "rgba(247,242,233,0.68)",
  fontSize: "0.9rem",
  textDecoration: "none",
};
