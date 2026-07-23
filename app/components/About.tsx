"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { colors, eyebrow, fonts } from "../theme";

const stats: [string, string][] = [
  ["1991", "Gegründet in Mölln"],
  ["30+", "Jahre Erfahrung an der Ostsee"],
  ["3", "Regionen: Rügen, Fehmarn, Lübecker Bucht"],
  ["1", "Festes Team, feste Ansprechpartner"],
];

const team = [
  {
    initials: "KE",
    name: "Kristin Ehmke-Hartmann",
    role: "Geschäftsführung",
    text: "Verantwortet die Vermarktung und Betreuung der Ferienimmobilien mit viel Gespür für Details und Gäste.",
  },
  {
    initials: "SS",
    name: "Selina Schäfer",
    role: "Geschäftsführung",
    text: "Führt das Unternehmen seit 2023 in zweiter Generation weiter — persönlich, verlässlich, mit kurzen Wegen.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0, 0, 1] as const } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ueber-uns"
      ref={ref}
      style={{
        background: colors.bg,
        padding: "8rem 6vw",
      }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)",
          gap: "4rem",
          alignItems: "start",
        }}
        className="about-grid"
      >
        <div>
          <motion.span variants={item} style={eyebrow}>
            Unternehmen
          </motion.span>
          <motion.h2
            variants={item}
            style={{
              fontFamily: fonts.serif,
              fontWeight: 500,
              fontSize: "clamp(2rem, 3.6vw, 3.2rem)",
              color: colors.ink,
              lineHeight: 1.15,
              marginBottom: "1.75rem",
              maxWidth: "18ch",
            }}
          >
            Aus Tradition persönlich.
          </motion.h2>
          <motion.p
            variants={item}
            style={{
              fontFamily: fonts.sans,
              fontWeight: 300,
              fontSize: "1.02rem",
              lineHeight: 1.75,
              color: colors.inkSoft,
              marginBottom: "1.25rem",
              maxWidth: "58ch",
            }}
          >
            Was 1991 als kleines Familienunternehmen in Mölln begann, ist
            heute ein fester Anker für Ferienimmobilien an der deutschen
            Ostseeküste. Seit 2023 führen Kristin Ehmke-Hartmann und Selina
            Schäfer das Unternehmen in zweiter Generation weiter — mit
            demselben Anspruch, mit dem alles begonnen hat.
          </motion.p>
          <motion.p
            variants={item}
            style={{
              fontFamily: fonts.sans,
              fontWeight: 300,
              fontSize: "1.02rem",
              lineHeight: 1.75,
              color: colors.inkSoft,
              marginBottom: "3rem",
              maxWidth: "58ch",
            }}
          >
            Ein kleines, kompetentes Team, feste Ansprechpartner und eine
            Betreuung, die über den Maklervertrag hinausgeht: Ob Vermietung,
            Verkauf oder Verwaltung — bei Höft Immobilien bleibt jede
            Immobilie in persönlicher Hand.
          </motion.p>

          <motion.div
            variants={item}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "1.75rem",
              borderTop: `1px solid ${colors.line}`,
              paddingTop: "2rem",
            }}
          >
            {stats.map(([value, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: fonts.serif,
                    fontSize: "2.1rem",
                    color: colors.navy,
                    marginBottom: "0.4rem",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontSize: "0.82rem",
                    color: colors.inkSoft,
                    lineHeight: 1.4,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={item} style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
          {team.map((member) => (
            <div
              key={member.name}
              style={{
                background: "#fff",
                border: `1px solid ${colors.line}`,
                borderRadius: "4px",
                padding: "1.9rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: colors.navy,
                  color: colors.goldLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.serif,
                  fontSize: "1.1rem",
                }}
              >
                {member.initials}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: colors.ink,
                    marginBottom: "0.2rem",
                  }}
                >
                  {member.name}
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontSize: "0.75rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: colors.gold,
                    marginBottom: "0.65rem",
                  }}
                >
                  {member.role}
                </div>
                <p
                  style={{
                    fontFamily: fonts.sans,
                    fontWeight: 300,
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    color: colors.inkSoft,
                  }}
                >
                  {member.text}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
