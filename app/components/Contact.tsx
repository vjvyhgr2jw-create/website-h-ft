"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { colors, eyebrow, fonts } from "../theme";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] as const } },
};

const inputStyle = {
  width: "100%",
  padding: "0.85rem 1rem",
  border: `1px solid ${colors.line}`,
  borderRadius: "3px",
  background: "#fff",
  fontFamily: fonts.sans,
  fontSize: "0.9rem",
  color: colors.ink,
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = `Name: ${name}\nTelefon: ${phone}\nE-Mail: ${email}\n\n${message}`;
    window.location.href = `mailto:info@hoeft-immobilien.com?subject=${encodeURIComponent(
      "Anfrage über die Website"
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="kontakt" ref={ref} style={{ background: colors.navy, padding: "8rem 6vw" }}>
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={container}
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.1fr)",
          gap: "4rem",
        }}
        className="contact-grid"
      >
        <div>
          <motion.span variants={item} style={eyebrow}>
            Kontakt
          </motion.span>
          <motion.h2
            variants={item}
            style={{
              fontFamily: fonts.serif,
              fontWeight: 500,
              fontSize: "clamp(2rem, 3.6vw, 3.2rem)",
              color: "#fff",
              marginBottom: "1.75rem",
              maxWidth: "16ch",
            }}
          >
            Sprechen Sie mit uns.
          </motion.h2>
          <motion.p
            variants={item}
            style={{
              fontFamily: fonts.sans,
              fontWeight: 300,
              fontSize: "0.98rem",
              lineHeight: 1.7,
              color: "#D9E2E4",
              marginBottom: "2.5rem",
              maxWidth: "46ch",
            }}
          >
            Ob Anfrage zu einer Ferienwohnung, Beratung zum Verkauf oder
            Fragen zur Verwaltung — wir freuen uns auf Ihre Nachricht.
          </motion.p>

          <motion.div variants={item} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <div style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
                Adresse
              </div>
              <div style={{ fontFamily: fonts.sans, fontWeight: 300, color: "#fff", lineHeight: 1.6 }}>
                Höft Immobilien<br />
                Am Horsberg 16<br />
                23881 Alt-Mölln
              </div>
            </div>
            <div>
              <div style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
                Telefon
              </div>
              <a href="tel:+4945429001270" style={{ fontFamily: fonts.sans, fontWeight: 300, color: "#fff", textDecoration: "none" }}>
                04542 – 900 12 70
              </a>
            </div>
            <div>
              <div style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
                E-Mail
              </div>
              <a href="mailto:info@hoeft-immobilien.com" style={{ fontFamily: fonts.sans, fontWeight: 300, color: "#fff", textDecoration: "none" }}>
                info@hoeft-immobilien.com
              </a>
            </div>
            <div>
              <div style={{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.goldLight, marginBottom: "0.4rem" }}>
                Erreichbarkeit
              </div>
              <div style={{ fontFamily: fonts.sans, fontWeight: 300, color: "#fff", lineHeight: 1.6 }}>
                Mo – Fr, 9:00 – 17:00 Uhr
              </div>
            </div>
          </motion.div>
        </div>

        <motion.form
          variants={item}
          onSubmit={handleSubmit}
          style={{
            background: colors.bg,
            borderRadius: "6px",
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.1rem" }} className="form-row">
            <div>
              <label style={{ fontFamily: fonts.sans, fontSize: "0.78rem", color: colors.inkSoft, display: "block", marginBottom: "0.4rem" }}>
                Name
              </label>
              <input required value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={{ fontFamily: fonts.sans, fontSize: "0.78rem", color: colors.inkSoft, display: "block", marginBottom: "0.4rem" }}>
                Telefon
              </label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
            </div>
          </div>
          <div>
            <label style={{ fontFamily: fonts.sans, fontSize: "0.78rem", color: colors.inkSoft, display: "block", marginBottom: "0.4rem" }}>
              E-Mail
            </label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontFamily: fonts.sans, fontSize: "0.78rem", color: colors.inkSoft, display: "block", marginBottom: "0.4rem" }}>
              Nachricht
            </label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>
          <button
            type="submit"
            style={{
              alignSelf: "flex-start",
              background: colors.navy,
              color: "#fff",
              fontFamily: fonts.sans,
              fontWeight: 600,
              fontSize: "0.78rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "0.9rem 2.2rem",
              border: "none",
              borderRadius: "3px",
              marginTop: "0.5rem",
            }}
          >
            Nachricht senden
          </button>
        </motion.form>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
