"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { media } from "../media";

const team = [
  {
    initials: "KH",
    name: "Kristin Höft-Hartmann",
    role: "Geschäftsführung",
    bio: "Aufgewachsen mit der Immobilientradition der Familie, hat Kristin Höft-Hartmann 2023 die Leitung übernommen, um sie in eine neue Zeit zu führen – mit klarem Blick für die Region und für die Menschen, die hier ein Zuhause suchen.",
  },
  {
    initials: "SS",
    name: "Selina Schäfer",
    role: "Geschäftsführung",
    bio: "Selina Schäfer bringt frischen Weitblick und ein feines Gespür für Menschen und Märkte mit. Seit 2023 gestaltet sie gemeinsam mit Kristin Höft-Hartmann die Zukunft von Höft Immobilien.",
  },
];

export default function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="unternehmen"
      ref={ref}
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "9rem 0",
        background: "var(--petrol-deep)",
      }}
    >
      <motion.img
        src={media.moellnLake}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-15%",
          left: 0,
          width: "100%",
          height: "130%",
          objectFit: "cover",
          y,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(20,44,49,0.88) 0%, rgba(20,44,49,0.8) 55%, rgba(20,44,49,0.92) 100%)",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "680px", marginBottom: "4.5rem" }}
        >
          <span className="eyebrow" style={{ color: "var(--gold-light)", display: "block", marginBottom: "1.1rem" }}>
            Unternehmen &amp; Team
          </span>
          <h2
            className="section-heading"
            style={{ color: "var(--cream)", marginBottom: "1.4rem" }}
          >
            Zwei Frauen, ein Anspruch.
          </h2>
          <p style={{ color: "rgba(247,242,233,0.82)", lineHeight: 1.7, fontSize: "1.02rem" }}>
            Höft Immobilien baut auf der familiären Tradition von
            Höft-Stippich Immobilien auf, gegründet 1991 in Mölln. Seit 2023
            führen Kristin Höft-Hartmann und Selina Schäfer das Unternehmen –
            mit demselben Vertrauen, das die Region seit über drei Jahrzehnten
            kennt, und einem frischen, zeitgemäßen Blick nach vorn.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                background: "rgba(247,242,233,0.06)",
                border: "1px solid rgba(247,242,233,0.16)",
                borderRadius: "6px",
                padding: "2.6rem 2.2rem",
                backdropFilter: "blur(6px)",
              }}
            >
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--gold-light), var(--gold))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.4rem",
                  color: "var(--petrol-deep)",
                  fontWeight: 600,
                  marginBottom: "1.6rem",
                }}
              >
                {member.initials}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.35rem",
                  color: "var(--cream)",
                  marginBottom: "0.3rem",
                }}
              >
                {member.name}
              </h3>
              <span
                className="eyebrow"
                style={{ color: "var(--gold-light)", fontSize: "0.62rem", display: "block", marginBottom: "1.2rem" }}
              >
                {member.role}
              </span>
              <p style={{ color: "rgba(247,242,233,0.78)", lineHeight: 1.7, fontSize: "0.95rem" }}>
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
