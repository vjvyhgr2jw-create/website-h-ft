"use client";

import { motion } from "framer-motion";
import { colors, fonts } from "../theme";
import { heroImage, heroVideo } from "../data/properties";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "560px",
        width: "100%",
        overflow: "hidden",
        background: colors.navy,
      }}
    >
      {heroVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroImage}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroImage}
          alt="Luftaufnahme der Ostseeküste bei Rügen"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(14,42,50,0.55) 0%, rgba(14,42,50,0.25) 40%, rgba(14,42,50,0.75) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 6vw",
          maxWidth: "1320px",
          margin: "0 auto",
        }}
      >
        <motion.span
          initial="hidden"
          animate="show"
          custom={0.3}
          variants={fadeUp}
          style={{
            fontFamily: fonts.sans,
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: colors.goldLight,
            marginBottom: "1.4rem",
          }}
        >
          Seit 1991 · Rügen · Fehmarn · Lübecker Bucht
        </motion.span>
        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.45}
          variants={fadeUp}
          style={{
            fontFamily: fonts.serif,
            fontWeight: 500,
            color: "#fff",
            fontSize: "clamp(2.6rem, 6.2vw, 5.4rem)",
            lineHeight: 1.05,
            maxWidth: "15ch",
            marginBottom: "1.5rem",
          }}
        >
          Ferienimmobilien mit Aussicht.
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="show"
          custom={0.6}
          variants={fadeUp}
          style={{
            fontFamily: fonts.sans,
            fontWeight: 300,
            fontSize: "1.1rem",
            lineHeight: 1.6,
            color: "#F1E8D8",
            maxWidth: "540px",
            marginBottom: "2.6rem",
          }}
        >
          Wir vermitteln, vermieten und verwalten außergewöhnliche
          Ferienwohnungen und Ferienhäuser an der Ostseeküste — persönlich
          betreut von einem kleinen, erfahrenen Team mit festen
          Ansprechpartnern.
        </motion.p>
        <motion.div
          initial="hidden"
          animate="show"
          custom={0.75}
          variants={fadeUp}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
        >
          <a
            href="#objekte"
            style={{
              display: "inline-block",
              background: colors.goldLight,
              color: colors.navy,
              fontFamily: fonts.sans,
              fontWeight: 600,
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "1rem 2.4rem",
              textDecoration: "none",
              borderRadius: "2px",
            }}
          >
            Objekte entdecken
          </a>
          <a
            href="#kontakt"
            style={{
              display: "inline-block",
              background: "transparent",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.55)",
              fontFamily: fonts.sans,
              fontWeight: 500,
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "1rem 2.4rem",
              textDecoration: "none",
              borderRadius: "2px",
            }}
          >
            Kontakt aufnehmen
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "2.2rem",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#F1E8D8",
          fontFamily: fonts.sans,
          fontSize: "0.65rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.6rem",
        }}
      >
        Entdecken
        <span
          style={{
            width: "1px",
            height: "34px",
            background:
              "linear-gradient(180deg, rgba(241,232,216,0.9), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
