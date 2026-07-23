"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const specs: [string, string][] = [
  ["Reference No.", "VR-41.RG.PRD"],
  ["Case Diameter", "41 mm"],
  ["Case Material", "18-karat rose gold"],
  ["Movement", "Calibre VR-41, self-winding perpetual"],
  ["Power Reserve", "Approx. 70 hours"],
  ["Accuracy", "-2 / +2 seconds per day, independently certified"],
  ["Crystal", "Domed sapphire, anti-reflective coating, magnifier lens"],
  ["Water Resistance", "100 metres / 330 feet"],
  ["Dial", "Chocolate sunburst, day and date windows"],
  ["Bracelet", "Cabinet bracelet, concealed clasp"],
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const },
  },
};

export default function SpecsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{
        padding: "8rem 6vw 10rem",
        background: "#000",
      }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{ maxWidth: "760px", margin: "0 auto" }}
      >
        <motion.span
          variants={item}
          style={{
            display: "block",
            fontFamily: "var(--font-inter)",
            fontSize: "0.65rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#C8A96E",
            marginBottom: "1rem",
          }}
        >
          Technical Specifications
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: "var(--font-playfair)",
            fontWeight: 400,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            marginBottom: "3.5rem",
          }}
        >
          The architecture of precision.
        </motion.h2>

        <div>
          {specs.map(([label, value]) => (
            <motion.div
              key={label}
              variants={item}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                padding: "1.1rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 500,
                  fontSize: "0.8rem",
                  letterSpacing: "0.04em",
                  color: "#C8A96E",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 300,
                  fontSize: "0.9rem",
                  color: "#E5E5E5",
                }}
              >
                {value}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
