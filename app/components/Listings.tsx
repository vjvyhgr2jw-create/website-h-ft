"use client";

import { motion } from "framer-motion";
import { media } from "../media";

const listings = [
  {
    image: media.listingVilla,
    title: "Design-Villa mit Küstenblick",
    type: "Verkauf",
    rooms: "5 Zimmer",
    area: "210 m²",
  },
  {
    image: media.listingReetdach,
    title: "Charmantes Reetdachhaus",
    type: "Verkauf",
    rooms: "4 Zimmer",
    area: "145 m²",
  },
  {
    image: media.listingHarbor,
    title: "Wohnen direkt am Hafen",
    type: "Vermietung",
    rooms: "3 Zimmer",
    area: "98 m²",
  },
];

export default function Listings() {
  return (
    <section
      id="angebote"
      style={{ background: "var(--champagne)", padding: "8rem 0" }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "3.5rem",
          }}
        >
          <div style={{ maxWidth: "620px" }}>
            <span className="eyebrow" style={{ display: "block", marginBottom: "1.1rem" }}>
              Aktuelle Angebote
            </span>
            <h2 className="section-heading">Häuser und Wohnungen mit Charakter.</h2>
          </div>
          <p className="body-copy" style={{ maxWidth: "360px", fontSize: "0.92rem" }}>
            Ein Auszug beispielhafter Objekte. Unsere vollständigen, aktuellen
            Angebote finden Sie bei unserem Partner immowelt oder auf direkte
            Anfrage.
          </p>
        </motion.div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "1.75rem",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          padding: "0.5rem 6vw 2rem",
        }}
      >
        {listings.map((item, i) => (
          <motion.article
            key={item.title}
            className="listing-card"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{
              position: "relative",
              flex: "0 0 auto",
              width: "min(360px, 82vw)",
              scrollSnapAlign: "start",
              background: "#fff",
              borderRadius: "6px",
              overflow: "hidden",
              border: "1px solid var(--line-light)",
            }}
          >
            <div style={{ overflow: "hidden", aspectRatio: "4 / 3" }}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="listing-image"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
              />
            </div>
            <div style={{ padding: "1.6rem 1.5rem 1.8rem" }}>
              <span
                className="eyebrow"
                style={{ fontSize: "0.6rem", display: "block", marginBottom: "0.7rem" }}
              >
                {item.type}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.15rem",
                  color: "var(--petrol-deep)",
                  marginBottom: "0.7rem",
                }}
              >
                {item.title}
              </h3>
              <div
                style={{
                  display: "flex",
                  gap: "1.2rem",
                  fontSize: "0.85rem",
                  color: "rgba(22,38,42,0.6)",
                  marginBottom: "1rem",
                }}
              >
                <span>{item.rooms}</span>
                <span>{item.area}</span>
              </div>
              <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--petrol)" }}>
                Preis auf Anfrage
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <a href="#kontakt" className="btn btn-outline-dark">
          Alle Angebote entdecken
        </a>
      </div>

      <style>{`
        .listing-card:hover .listing-image { transform: scale(1.06); }
      `}</style>
    </section>
  );
}
