"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { colors, eyebrow, fonts } from "../theme";
import { properties } from "../data/properties";

const regions = [
  {
    name: "Rügen",
    copy: "Feinsandige Strände, hohe Dünen und die berühmten Kreidefelsen — Deutschlands größte Insel ist das Herzstück unseres Portfolios, von Baabe bis zur Halbinsel Mönchgut.",
    image: properties[0].imageExterior,
  },
  {
    name: "Fehmarn",
    copy: "Sonneninsel der Ostsee mit über 1.200 Sonnenstunden im Jahr, kilometerlangen Stränden und dem markanten Blick auf die Fehmarnsundbrücke.",
    image: properties[3].imageExterior,
  },
  {
    name: "Lübecker Bucht",
    copy: "Von Mölln bis an die Küste: charmante Orte, weite Buchten und kurze Wege — die Region, in der unser Unternehmen seine Wurzeln hat.",
    image: properties[2].imageExterior,
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const } },
};

export default function Region() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="region" ref={ref} style={{ background: colors.bg, padding: "8rem 6vw" }}>
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{ maxWidth: "1320px", margin: "0 auto" }}
      >
        <motion.span variants={item} style={eyebrow}>
          Die Region
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: fonts.serif,
            fontWeight: 500,
            fontSize: "clamp(2rem, 3.6vw, 3.2rem)",
            color: colors.ink,
            marginBottom: "4rem",
            maxWidth: "20ch",
          }}
        >
          Zuhause an der schönsten Küste der Ostsee.
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {regions.map((r) => (
            <motion.div key={r.name} variants={item}>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "3 / 4",
                  borderRadius: "6px",
                  overflow: "hidden",
                  marginBottom: "1.25rem",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.image}
                  alt={r.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(14,42,50,0) 45%, rgba(14,42,50,0.8) 100%)",
                  }}
                />
                <h3
                  style={{
                    position: "absolute",
                    bottom: "1.25rem",
                    left: "1.25rem",
                    fontFamily: fonts.serif,
                    fontSize: "1.5rem",
                    color: "#fff",
                  }}
                >
                  {r.name}
                </h3>
              </div>
              <p
                style={{
                  fontFamily: fonts.sans,
                  fontWeight: 300,
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: colors.inkSoft,
                }}
              >
                {r.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
