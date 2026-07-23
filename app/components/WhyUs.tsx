"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Counter from "./Counter";

const stats = [
  { value: 35, suffix: "", label: "Jahre Erfahrung", note: "in der Region, seit 1991" },
  { value: 3, suffix: "", label: "Jahre neue Führung", note: "unter Kristin Höft-Hartmann & Selina Schäfer" },
  { value: 2, suffix: "", label: "Landschaften im Blick", note: "Ostseeküste & Möllner Seenlandschaft" },
];

// Platzhaltertexte – bitte vor Veröffentlichung durch echte Kundenstimmen ersetzen.
const testimonials = [
  {
    quote:
      "Hier entsteht Raum für echtes Feedback zufriedener Kundinnen und Kunden – persönlich, ehrlich und mit Bezug zur Region.",
    name: "Platzhalter",
    role: "Bitte durch echte Kundenstimme ersetzen",
  },
  {
    quote:
      "Ein zweites Beispiel für eine Kundenstimme: kurz, konkret und mit einem Bezug zum Verkauf, der Vermietung oder der Ferienwohnung.",
    name: "Platzhalter",
    role: "Bitte durch echte Kundenstimme ersetzen",
  },
  {
    quote:
      "Ein drittes Beispiel, damit das Karussell seine ruhige Rotation zeigt – auch dieser Text wartet auf eine echte Stimme.",
    name: "Platzhalter",
    role: "Bitte durch echte Kundenstimme ersetzen",
  },
];

export default function WhyUs() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((v) => (v + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ background: "var(--petrol-deep)", padding: "9rem 0" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "680px", marginBottom: "4.5rem" }}
        >
          <span className="eyebrow" style={{ color: "var(--gold-light)", display: "block", marginBottom: "1.1rem" }}>
            Warum Höft Immobilien
          </span>
          <h2 className="section-heading" style={{ color: "var(--cream)" }}>
            Vertrauen, das seit Generationen wächst.
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2rem",
            marginBottom: "6rem",
            borderTop: "1px solid var(--line-dark)",
            paddingTop: "3rem",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(2.6rem, 5vw, 3.6rem)",
                  color: "var(--gold-light)",
                  lineHeight: 1,
                  marginBottom: "0.8rem",
                }}
              >
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div style={{ color: "var(--cream)", fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.3rem" }}>
                {s.label}
              </div>
              <div style={{ color: "rgba(247,242,233,0.6)", fontSize: "0.85rem" }}>{s.note}</div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.36 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "0.8rem",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--gold-light)" strokeWidth="1.6">
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "var(--gold-light)" }}>
                immowelt
              </span>
            </div>
            <div style={{ color: "var(--cream)", fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.3rem" }}>
              Verifizierter Partner
            </div>
            <div style={{ color: "rgba(247,242,233,0.6)", fontSize: "0.85rem" }}>
              Reichweite eines der größten Immobilienportale
            </div>
          </motion.div>
        </div>

        <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ minHeight: "160px", position: "relative" }}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6 }}
              >
                <blockquote
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontStyle: "italic",
                    fontSize: "clamp(1.15rem, 2.4vw, 1.5rem)",
                    color: "var(--cream)",
                    lineHeight: 1.6,
                    marginBottom: "1.4rem",
                  }}
                >
                  „{testimonials[active].quote}“
                </blockquote>
                <figcaption style={{ color: "var(--gold-light)", fontSize: "0.85rem" }}>
                  {testimonials[active].name}
                  <span style={{ color: "rgba(247,242,233,0.55)" }}> — {testimonials[active].role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", marginTop: "1.5rem" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Kundenstimme ${i + 1} anzeigen`}
                onClick={() => setActive(i)}
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  background: i === active ? "var(--gold-light)" : "rgba(247,242,233,0.3)",
                  transition: "background 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
