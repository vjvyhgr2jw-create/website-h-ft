"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { media } from "../media";

const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=Am+Horsberg+16,+23881+Alt-M%C3%B6lln&output=embed";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "error">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const consent = data.get("consent");
    if (!consent) {
      setStatus("error");
      return;
    }
    setStatus("idle");

    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Anfrage über die Website von ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone}\n\nNachricht:\n${message}`
    );
    window.location.href = `mailto:info@hoeft-immobilien.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="kontakt"
      style={{ background: "var(--champagne)", padding: "9rem 0 6rem" }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "680px", marginBottom: "3.5rem" }}
        >
          <span className="eyebrow" style={{ display: "block", marginBottom: "1.1rem" }}>
            Kontakt
          </span>
          <h2 className="section-heading" style={{ marginBottom: "1.3rem" }}>
            Lassen Sie uns sprechen.
          </h2>
          <p className="body-copy" style={{ fontSize: "1.02rem" }}>
            Ob Verkauf, Vermietung, Finanzierung oder Ferienwohnung – wir freuen
            uns auf Ihre Nachricht.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
            gap: "3.5rem",
          }}
          className="contact-grid"
        >
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            style={{
              background: "#fff",
              border: "1px solid var(--line-light)",
              borderRadius: "6px",
              padding: "2.4rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.3rem",
            }}
          >
            <div style={formRowStyle}>
              <label style={labelStyle} htmlFor="name">
                Name *
              </label>
              <input required id="name" name="name" type="text" style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <label style={labelStyle} htmlFor="email">
                E-Mail *
              </label>
              <input required id="email" name="email" type="email" style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <label style={labelStyle} htmlFor="phone">
                Telefon
              </label>
              <input id="phone" name="phone" type="tel" style={inputStyle} />
            </div>
            <div style={formRowStyle}>
              <label style={labelStyle} htmlFor="message">
                Nachricht *
              </label>
              <textarea required id="message" name="message" rows={5} style={{ ...inputStyle, resize: "vertical" }} />
            </div>

            <label
              style={{
                display: "flex",
                gap: "0.7rem",
                alignItems: "flex-start",
                fontSize: "0.82rem",
                color: "rgba(22,38,42,0.72)",
                lineHeight: 1.5,
              }}
            >
              <input type="checkbox" name="consent" style={{ marginTop: "0.2rem" }} />
              Ich habe die{" "}
              <a href="/datenschutz" style={{ color: "var(--petrol)", textDecoration: "underline" }}>
                Datenschutzerklärung
              </a>{" "}
              gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage einverstanden. *
            </label>

            {status === "error" && (
              <span style={{ color: "#a33", fontSize: "0.85rem" }}>
                Bitte bestätigen Sie die Datenschutzerklärung.
              </span>
            )}

            <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem", width: "fit-content" }}>
              Nachricht senden
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <ContactLine
                label="Adresse"
                value="Am Horsberg 16, 23881 Alt-Mölln"
                href="https://www.google.com/maps?q=Am+Horsberg+16,+23881+Alt-M%C3%B6lln"
              />
              <ContactLine label="Telefon" value="04542 – 900 12 70" href="tel:+4945429001270" />
              <ContactLine
                label="E-Mail"
                value="info@hoeft-immobilien.com"
                href="mailto:info@hoeft-immobilien.com"
              />
            </div>

            <div
              style={{
                position: "relative",
                borderRadius: "6px",
                overflow: "hidden",
                border: "1px solid var(--line-light)",
                aspectRatio: "4 / 3",
              }}
            >
              <iframe
                title="Standort Höft Immobilien, Am Horsberg 16, 23881 Alt-Mölln"
                src={MAPS_EMBED_SRC}
                loading="lazy"
                style={{
                  border: 0,
                  width: "100%",
                  height: "100%",
                  filter: "grayscale(0.55) sepia(0.15) hue-rotate(150deg) saturate(1.4)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "var(--petrol-deep)",
                  mixBlendMode: "color",
                  opacity: 0.28,
                  pointerEvents: "none",
                }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          style={{
            position: "relative",
            marginTop: "6rem",
            borderRadius: "6px",
            overflow: "hidden",
            aspectRatio: "21 / 9",
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster={media.heroPoster}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src={media.heroVideo} type="video/mp4" />
          </video>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(20,44,49,0.15), rgba(20,44,49,0.55))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "1rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(1.1rem, 2.6vw, 1.7rem)",
                color: "var(--cream)",
                maxWidth: "18ch",
              }}
            >
              Ihr Zuhause an der Ostseeküste wartet auf Sie.
            </span>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ContactLine({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      style={{
        display: "block",
        textDecoration: "none",
        color: "var(--ink)",
        borderBottom: "1px solid var(--line-light)",
        paddingBottom: "1rem",
      }}
    >
      <span
        className="eyebrow"
        style={{ fontSize: "0.62rem", display: "block", marginBottom: "0.4rem" }}
      >
        {label}
      </span>
      <span style={{ fontSize: "1.05rem", fontWeight: 500 }}>{value}</span>
    </a>
  );
}

const formRowStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
};

const labelStyle: React.CSSProperties = {
  fontSize: "0.78rem",
  fontWeight: 600,
  color: "var(--petrol-deep)",
  letterSpacing: "0.03em",
};

const inputStyle: React.CSSProperties = {
  border: "1px solid var(--line-light)",
  borderRadius: "3px",
  padding: "0.75rem 0.9rem",
  fontSize: "0.95rem",
  fontFamily: "var(--font-sans)",
  color: "var(--ink)",
  background: "var(--champagne)",
  width: "100%",
};
