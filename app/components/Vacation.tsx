"use client";

import { motion } from "framer-motion";
import { media } from "../media";

const apartments = [
  {
    image: media.vacationStrand,
    title: "4**** Ferienwohnung direkt am Strand",
    copy: "Aufwachen mit Blick aufs Meer: Diese komfortable Ferienwohnung liegt in erster Reihe zum Strand und bietet gehobenen Urlaubskomfort für entspannte Tage an der Ostsee.",
  },
  {
    image: media.vacationGrueneDuene,
    title: "Residenz Grüne Düne",
    copy: "Ruhig zwischen Dünen gelegen und dennoch nah am Wasser – die Residenz Grüne Düne verbindet moderne Architektur mit der Natürlichkeit der Ostseeküste.",
  },
];

export default function Vacation() {
  return (
    <section
      id="ferienwohnungen"
      style={{
        position: "relative",
        padding: "9rem 0",
        background:
          `linear-gradient(180deg, rgba(20,44,49,0.05), rgba(20,44,49,0.02)), url(${media.dunes})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, var(--champagne) 0%, rgba(244,237,225,0.55) 18%, rgba(244,237,225,0.55) 82%, var(--champagne) 100%)",
        }}
      />
      <div className="container" style={{ position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "680px", marginBottom: "4rem" }}
        >
          <span className="eyebrow" style={{ display: "block", marginBottom: "1.1rem" }}>
            Ferienwohnungen
          </span>
          <h2 className="section-heading" style={{ marginBottom: "1.3rem" }}>
            Urlaub, den man sich merkt.
          </h2>
          <p className="body-copy" style={{ fontSize: "1.02rem" }}>
            Neben Verkauf und Vermietung vermitteln wir exklusive
            Ferienwohnungen entlang der Ostsee – persönlich ausgewählt und mit
            demselben Anspruch betreut wie jede unserer Immobilien.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2.2rem",
          }}
        >
          {apartments.map((a, i) => (
            <motion.article
              key={a.title}
              className="vacation-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                background: "#fff",
                borderRadius: "6px",
                overflow: "hidden",
                border: "1px solid var(--line-light)",
                boxShadow: "0 20px 50px rgba(20,44,49,0.08)",
              }}
            >
              <div style={{ overflow: "hidden", aspectRatio: "16 / 10" }}>
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="vacation-image"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  }}
                />
              </div>
              <div style={{ padding: "2rem 1.8rem 2.2rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.3rem",
                    color: "var(--petrol-deep)",
                    marginBottom: "0.9rem",
                  }}
                >
                  {a.title}
                </h3>
                <p className="body-copy" style={{ fontSize: "0.95rem", marginBottom: "1.6rem" }}>
                  {a.copy}
                </p>
                <a href="#kontakt" className="btn btn-outline-dark">
                  Jetzt anfragen
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .vacation-card:hover .vacation-image { transform: scale(1.05); }
      `}</style>
    </section>
  );
}
