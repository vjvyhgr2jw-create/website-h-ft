"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

type Feature = {
  title: string;
  copy: string;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "Perpetual Rotor Movement",
    copy: "The in-house Calibre VR-41 winds itself with every motion of the wrist, storing enough energy to run for 70 hours in total stillness.",
    icon: (
      <path d="M20 12a8 8 0 1 1-3-6.3M20 4v5h-5" />
    ),
  },
  {
    title: "18-Karat Rose Gold",
    copy: "Cast from a proprietary rose gold alloy formulated to resist fading, the case and bracelet keep their depth of colour for a lifetime.",
    icon: (
      <path d="M12 2 3 8l9 6 9-6-9-6ZM3 8v8l9 6 9-6V8" />
    ),
  },
  {
    title: "Hermetic Case Sealing",
    copy: "A triplock crown and gasket-sealed caseback hold the movement watertight to 100 metres, tested individually before it leaves the atelier.",
    icon: (
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3Z" />
    ),
  },
  {
    title: "Cabinet Bracelet",
    copy: "Five-piece semi-circular links are milled and polished by hand, then fitted with a concealed clasp that disappears into the line of the wrist.",
    icon: (
      <path d="M4 12h16M4 8h16M4 16h16" />
    ),
  },
  {
    title: "Independent Chronometer Rating",
    copy: "Every movement is regulated and certified to within -2/+2 seconds a day by an independent Swiss testing institute, not the workshop that built it.",
    icon: (
      <path d="M12 8v4l3 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
    ),
  },
  {
    title: "Date Magnifier Lens",
    copy: "A precision-ground crystal lens sits above the date window, doubling its legibility without disturbing the symmetry of the dial.",
    icon: (
      <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35" />
    ),
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const },
  },
};

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      ref={ref}
      style={{
        padding: "10rem 6vw",
        background: "#000",
      }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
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
          Crafted Without Compromise
        </motion.span>
        <motion.h2
          variants={item}
          style={{
            fontFamily: "var(--font-playfair)",
            fontWeight: 400,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            marginBottom: "4rem",
            maxWidth: "16ch",
          }}
        >
          Every detail earns its place.
        </motion.h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              style={{
                borderTop: "1px solid rgba(200,169,110,0.2)",
                paddingTop: "1.75rem",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C8A96E"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginBottom: "1.25rem" }}
              >
                {f.icon}
              </svg>
              <h3
                style={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  marginBottom: "0.75rem",
                  color: "#fff",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 300,
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                  color: "#E5E5E5",
                }}
              >
                {f.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
