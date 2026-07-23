"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { colors, eyebrow, fonts } from "../theme";

const services = [
  {
    title: "Vermietung",
    copy: "Professionelles Marketing, Buchungsmanagement und persönliche Gästebetreuung für Ihre Ferienwohnung — wir kümmern uns, Sie profitieren.",
    icon: (
      <path d="M3 11.5 12 4l9 7.5M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
    ),
  },
  {
    title: "Verkauf",
    copy: "Als Immobilienmakler begleiten wir den Kauf und Verkauf von Ferienimmobilien an der Ostsee mit Marktkenntnis, Diskretion und Weitblick.",
    icon: (
      <path d="M12 2 3 8l9 6 9-6-9-6ZM3 8v8l9 6 9-6V8" />
    ),
  },
  {
    title: "Verwaltung",
    copy: "Von der Nebenkostenabrechnung bis zur Instandhaltung: Wir übernehmen die laufende Betreuung Ihres Objekts direkt vor Ort.",
    icon: (
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3Z" />
    ),
  },
  {
    title: "Beratung",
    copy: "Persönliche Beratung zu Lage, Rendite und Ausstattung — individuell, ehrlich und ohne Verkaufsdruck.",
    icon: (
      <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-6v-1c0-1 .6-1.5 1.4-2.1.9-.7 1.3-1.1 1.3-2A2.7 2.7 0 0 0 12 8a2.7 2.7 0 0 0-2.7 2M12 17h.01" />
    ),
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="leistungen"
      ref={ref}
      style={{ background: colors.navy, padding: "8rem 6vw" }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{ maxWidth: "1320px", margin: "0 auto" }}
      >
        <motion.span variants={item} style={eyebrow}>
          Leistungen
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: fonts.serif,
            fontWeight: 500,
            fontSize: "clamp(2rem, 3.6vw, 3.2rem)",
            color: "#fff",
            marginBottom: "4rem",
            maxWidth: "18ch",
          }}
        >
          Rundum betreut, von Anfang an.
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              style={{
                borderTop: `1px solid ${colors.lineOnDark}`,
                paddingTop: "1.75rem",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke={colors.goldLight}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginBottom: "1.4rem" }}
              >
                {s.icon}
              </svg>
              <h3
                style={{
                  fontFamily: fonts.sans,
                  fontWeight: 600,
                  fontSize: "1.05rem",
                  color: "#fff",
                  marginBottom: "0.85rem",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontFamily: fonts.sans,
                  fontWeight: 300,
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: "#D9E2E4",
                }}
              >
                {s.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
