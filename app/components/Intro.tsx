"use client";

import { motion } from "framer-motion";

const promises = [
  {
    title: "Persönliche Beratung",
    copy: "Wir nehmen uns Zeit für Ihr Anliegen – ehrlich, verbindlich und auf Augenhöhe, von der ersten Idee bis zur Übergabe.",
    icon: <path d="M12 21c-4.5-3-8-6.5-8-10.5A5.5 5.5 0 0 1 9.5 5c1 0 2 .3 2.5 1 .5-.7 1.5-1 2.5-1A5.5 5.5 0 0 1 20 10.5C20 14.5 16.5 18 12 21Z" />,
  },
  {
    title: "Regionale Expertise",
    copy: "Zu Hause im Herzogtum Lauenburg: Wir kennen jede Straße, jeden Steg und jede Besonderheit zwischen Möllner Seen und Ostseeküste.",
    icon: (
      <>
        <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.4" />
      </>
    ),
  },
  {
    title: "Verkauf, Vermietung & Finanzierung",
    copy: "Von der Wertermittlung über die Vermarktung bis zur passenden Finanzierung – alles aus einer Hand.",
    icon: (
      <>
        <path d="M3 10.5 12 4l9 6.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
  },
];

export default function Intro() {
  return (
    <section
      id="einstieg"
      style={{
        background: "var(--champagne)",
        padding: "8rem 0 7rem",
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ maxWidth: "760px", marginBottom: "5rem" }}
        >
          <span className="eyebrow" style={{ marginBottom: "1.1rem", display: "block" }}>
            Willkommen bei Höft Immobilien
          </span>
          <h2 className="section-heading" style={{ marginBottom: "1.5rem" }}>
            Tradition seit 1991. Neuer Elan seit 2023.
          </h2>
          <p className="body-copy" style={{ fontSize: "1.05rem", maxWidth: "620px" }}>
            Aus Höft-Stippich Immobilien, 1991 in Mölln gegründet, ist Höft
            Immobilien geworden: eine Marke, die die Verlässlichkeit einer
            gewachsenen, familiären Tradition mit dem frischen Blick einer neuen
            Generation verbindet. Seit 2023 führen Kristin Höft-Hartmann und
            Selina Schäfer das Unternehmen – mit demselben Anspruch, der schon
            immer galt: Menschen zu ihrem Zuhause zu begleiten, ehrlich und mit
            Weitblick.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
              style={{
                background: "#fff",
                border: "1px solid var(--line-light)",
                borderRadius: "4px",
                padding: "2.4rem 2rem",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginBottom: "1.4rem" }}
              >
                {p.icon}
              </svg>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.2rem",
                  fontWeight: 500,
                  color: "var(--petrol-deep)",
                  marginBottom: "0.8rem",
                }}
              >
                {p.title}
              </h3>
              <p className="body-copy" style={{ fontSize: "0.94rem" }}>
                {p.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
