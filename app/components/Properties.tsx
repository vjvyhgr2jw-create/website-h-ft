"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { colors, eyebrow, fonts } from "../theme";
import { properties, type Property } from "../data/properties";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const } },
};

function PropertyCard({
  property,
  onPlay,
}: {
  property: Property;
  onPlay: (p: Property) => void;
}) {
  return (
    <motion.article
      variants={item}
      style={{
        background: "#fff",
        border: `1px solid ${colors.line}`,
        borderRadius: "6px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4 / 3" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.imageExterior}
          alt={`${property.name}, ${property.place}`}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <span
          style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            background: "rgba(14,42,50,0.85)",
            color: colors.goldLight,
            fontFamily: fonts.sans,
            fontSize: "0.68rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "0.45rem 0.85rem",
            borderRadius: "2px",
          }}
        >
          {property.tag}
        </span>
        {property.video && (
          <button
            onClick={() => onPlay(property)}
            aria-label={`Video-Rundgang: ${property.name}`}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(180deg, rgba(14,42,50,0) 55%, rgba(14,42,50,0.55) 100%)",
              border: "none",
            }}
          >
            <span
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "rgba(251,247,241,0.92)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={colors.navy}>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div style={{ padding: "1.6rem", display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: "0.72rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: colors.gold,
            marginBottom: "0.5rem",
          }}
        >
          {property.place}
        </div>
        <h3
          style={{
            fontFamily: fonts.serif,
            fontSize: "1.4rem",
            color: colors.ink,
            marginBottom: "0.75rem",
          }}
        >
          {property.name}
        </h3>
        <p
          style={{
            fontFamily: fonts.sans,
            fontWeight: 300,
            fontSize: "0.88rem",
            lineHeight: 1.65,
            color: colors.inkSoft,
            marginBottom: "1.1rem",
            flex: 1,
          }}
        >
          {property.description}
        </p>

        <div
          style={{
            display: "flex",
            gap: "1.25rem",
            fontFamily: fonts.sans,
            fontSize: "0.8rem",
            color: colors.inkSoft,
            marginBottom: "1.25rem",
            flexWrap: "wrap",
          }}
        >
          <span>{property.capacity}</span>
          <span>·</span>
          <span>{property.distance}</span>
        </div>

        <ul
          style={{
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.5rem",
            marginBottom: "1.5rem",
          }}
        >
          {property.highlights.map((h) => (
            <li
              key={h}
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.78rem",
                color: colors.inkSoft,
                display: "flex",
                gap: "0.4rem",
                alignItems: "flex-start",
              }}
            >
              <span style={{ color: colors.gold }}>—</span>
              {h}
            </li>
          ))}
        </ul>

        <div
          style={{
            display: "flex",
            gap: "0.9rem",
            marginTop: "auto",
            borderTop: `1px solid ${colors.line}`,
            paddingTop: "1.25rem",
          }}
        >
          {property.video && (
            <button
              onClick={() => onPlay(property)}
              style={{
                background: "none",
                border: `1px solid ${colors.navy}`,
                color: colors.navy,
                fontFamily: fonts.sans,
                fontWeight: 600,
                fontSize: "0.72rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "0.7rem 1.1rem",
                borderRadius: "2px",
              }}
            >
              Video-Rundgang
            </button>
          )}
          <a
            href={`mailto:info@hoeft-immobilien.com?subject=${encodeURIComponent(
              "Anfrage: " + property.name
            )}`}
            style={{
              background: colors.navy,
              color: "#fff",
              fontFamily: fonts.sans,
              fontWeight: 600,
              fontSize: "0.72rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "0.7rem 1.1rem",
              borderRadius: "2px",
              textDecoration: "none",
            }}
          >
            Anfragen
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function VideoModal({ property, onClose }: { property: Property; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(9,22,26,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4vh 4vw",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "980px", width: "100%" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: colors.goldLight,
              }}
            >
              Video-Rundgang
            </div>
            <div style={{ fontFamily: fonts.serif, fontSize: "1.3rem", color: "#fff" }}>
              {property.name}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Schließen"
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.4)",
              color: "#fff",
              borderRadius: "50%",
              width: "38px",
              height: "38px",
              fontSize: "1.1rem",
            }}
          >
            ✕
          </button>
        </div>
        <video
          src={property.video}
          controls
          autoPlay
          playsInline
          poster={property.imageInterior}
          style={{ width: "100%", borderRadius: "4px", background: "#000" }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Properties() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState<Property | null>(null);

  return (
    <section id="objekte" ref={ref} style={{ background: colors.bgAlt, padding: "8rem 6vw" }}>
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{ maxWidth: "1320px", margin: "0 auto" }}
      >
        <motion.span variants={item} style={eyebrow}>
          Ausgewählte Objekte
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: fonts.serif,
            fontWeight: 500,
            fontSize: "clamp(2rem, 3.6vw, 3.2rem)",
            color: colors.ink,
            marginBottom: "1.25rem",
            maxWidth: "20ch",
          }}
        >
          Vier Adressen, ein Versprechen.
        </motion.h2>
        <motion.p
          variants={item}
          style={{
            fontFamily: fonts.sans,
            fontWeight: 300,
            fontSize: "1rem",
            lineHeight: 1.7,
            color: colors.inkSoft,
            maxWidth: "62ch",
            marginBottom: "3.5rem",
          }}
        >
          Ein kleiner Einblick in unser Portfolio an der Ostseeküste. Jede
          Immobilie ist persönlich betreut — mit Video-Rundgang, damit Sie
          sich schon vor der Anreise zuhause fühlen.
        </motion.p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} onPlay={setActive} />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {active && <VideoModal property={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
