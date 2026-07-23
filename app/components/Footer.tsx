import { colors, fonts } from "../theme";

export default function Footer() {
  return (
    <footer style={{ background: "#0A2129", padding: "3.5rem 6vw 2.5rem" }}>
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "2.5rem",
          borderBottom: `1px solid ${colors.lineOnDark}`,
          paddingBottom: "2.5rem",
          marginBottom: "1.75rem",
        }}
      >
        <div style={{ maxWidth: "320px" }}>
          <div style={{ fontFamily: fonts.serif, fontSize: "1.3rem", color: "#fff", marginBottom: "0.9rem" }}>
            Höft Immobilien
          </div>
          <p style={{ fontFamily: fonts.sans, fontWeight: 300, fontSize: "0.85rem", lineHeight: 1.65, color: "#B9C6C9" }}>
            Ferienimmobilien mit Charakter an Rügen, Fehmarn und der Lübecker
            Bucht — seit 1991 persönlich betreut.
          </p>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <span style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
            Navigation
          </span>
          {[
            ["Über uns", "#ueber-uns"],
            ["Leistungen", "#leistungen"],
            ["Ferienwohnungen", "#objekte"],
            ["Region", "#region"],
            ["Kontakt", "#kontakt"],
          ].map(([label, href]) => (
            <a key={href} href={href} style={{ fontFamily: fonts.sans, fontSize: "0.85rem", color: "#D9E2E4", textDecoration: "none" }}>
              {label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <span style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
            Kontakt
          </span>
          <span style={{ fontFamily: fonts.sans, fontSize: "0.85rem", color: "#D9E2E4" }}>
            Am Horsberg 16, 23881 Alt-Mölln
          </span>
          <a href="tel:+4945429001270" style={{ fontFamily: fonts.sans, fontSize: "0.85rem", color: "#D9E2E4", textDecoration: "none" }}>
            04542 – 900 12 70
          </a>
          <a href="mailto:info@hoeft-immobilien.com" style={{ fontFamily: fonts.sans, fontSize: "0.85rem", color: "#D9E2E4", textDecoration: "none" }}>
            info@hoeft-immobilien.com
          </a>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
          fontFamily: fonts.sans,
          fontSize: "0.78rem",
          color: "#7D9095",
        }}
      >
        <span>© {new Date().getFullYear()} Höft Immobilien</span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <span>Impressum</span>
          <span>Datenschutz</span>
          <span>AGB</span>
        </div>
      </div>
    </footer>
  );
}
