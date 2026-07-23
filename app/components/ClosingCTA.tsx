"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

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

export default function ClosingCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
        padding: "10rem 6vw",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(200,169,110,0.10) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{ position: "relative", maxWidth: "640px" }}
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
            marginBottom: "1.5rem",
          }}
        >
          Yours to Command
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: "var(--font-playfair)",
            fontWeight: 400,
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            lineHeight: 1.15,
            marginBottom: "1.75rem",
          }}
        >
          A century of mastery.
          <br />
          <em style={{ color: "#E5E5E5", fontStyle: "italic" }}>
            One expression of it.
          </em>
        </motion.h2>
        <motion.p
          variants={item}
          style={{
            fontFamily: "var(--font-inter)",
            fontWeight: 300,
            fontSize: "1rem",
            color: "#E5E5E5",
            maxWidth: "480px",
            margin: "0 auto 2.75rem",
          }}
        >
          The Méridien 41 is made available only through the Maison&apos;s
          authorised network, each piece fitted and inspected in person.
        </motion.p>
        <motion.a
          href="#"
          variants={item}
          whileHover={{ backgroundColor: "#000", color: "#C8A96E" }}
          style={{
            display: "inline-block",
            background: "transparent",
            color: "#C8A96E",
            border: "1px solid #C8A96E",
            fontFamily: "var(--font-inter)",
            fontWeight: 500,
            fontSize: "0.7rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "0.9rem 2.6rem",
            textDecoration: "none",
          }}
        >
          Find an Authorised Retailer
        </motion.a>
      </motion.div>
    </section>
  );
}
