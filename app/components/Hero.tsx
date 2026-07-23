"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { media } from "../media";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="start"
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        minHeight: "560px",
        overflow: "hidden",
        background: "var(--petrol-deep)",
      }}
    >
      {isMobile ? (
        <img
          src={media.heroPoster}
          alt="Drohnenaufnahme der Steilküste an der Ostsee bei Alt-Mölln"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={media.heroPoster}
          preload="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src={media.heroVideo} type="video/mp4" />
        </video>
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(15,30,34,0.92) 0%, rgba(15,30,34,0.45) 46%, rgba(15,30,34,0.28) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 6vw 9rem",
        }}
      >
        <div style={{ maxWidth: "760px" }}>
          <motion.span
            initial="hidden"
            animate="show"
            custom={0.5}
            variants={fadeUp}
            className="eyebrow"
            style={{ color: "var(--gold-light)", marginBottom: "1.5rem", display: "block" }}
          >
            Herzogtum Lauenburg · Ostseeküste
          </motion.span>
          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.65}
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 500,
              fontSize: "clamp(2.4rem, 6vw, 4.6rem)",
              lineHeight: 1.08,
              color: "var(--cream)",
              marginBottom: "1.5rem",
            }}
          >
            Ihr Zuhause an der Ostseeküste.
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="show"
            custom={0.85}
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "1.1rem",
              lineHeight: 1.7,
              color: "rgba(247,242,233,0.88)",
              maxWidth: "540px",
            }}
          >
            Immobilien mit Tradition und Weitblick – seit 1991 in Mölln verwurzelt,
            heute mit frischem Elan geführt von Kristin Höft-Hartmann und Selina
            Schäfer.
          </motion.p>
        </div>
      </div>

      <motion.a
        href="#einstieg"
        aria-label="Weiter scrollen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2.4rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.6rem",
          color: "var(--cream)",
          textDecoration: "none",
        }}
      >
        <span
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            opacity: 0.8,
          }}
        >
          Entdecken
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "36px",
            background:
              "linear-gradient(to bottom, rgba(247,242,233,0.9), rgba(247,242,233,0))",
          }}
        />
      </motion.a>
    </section>
  );
}
