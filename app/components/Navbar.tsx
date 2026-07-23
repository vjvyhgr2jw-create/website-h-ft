"use client";

import { useEffect, useState } from "react";
import { colors, fonts } from "../theme";

const links = [
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#leistungen", label: "Leistungen" },
  { href: "#objekte", label: "Ferienwohnungen" },
  { href: "#region", label: "Region" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background-color 0.4s ease, box-shadow 0.4s ease",
        backgroundColor: scrolled ? "rgba(14,42,50,0.94)" : "transparent",
        boxShadow: scrolled ? "0 8px 24px rgba(0,0,0,0.12)" : "none",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <nav
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "1.15rem 6vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#home"
          style={{
            fontFamily: fonts.serif,
            fontSize: "1.3rem",
            letterSpacing: "0.04em",
            color: "#fff",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            lineHeight: 1.1,
          }}
        >
          Höft
          <span
            style={{
              fontFamily: fonts.sans,
              fontSize: "0.6rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: colors.goldLight,
              fontWeight: 500,
            }}
          >
            Immobilien
          </span>
        </a>

        <div
          className="nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.2rem",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.82rem",
                fontWeight: 500,
                letterSpacing: "0.03em",
                color: "#F1E8D8",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#kontakt"
            style={{
              fontFamily: fonts.sans,
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: colors.navy,
              background: colors.goldLight,
              padding: "0.65rem 1.4rem",
              borderRadius: "2px",
              textDecoration: "none",
            }}
          >
            Anfrage senden
          </a>
        </div>

        <button
          aria-label="Menü öffnen"
          onClick={() => setOpen((v) => !v)}
          className="nav-toggle"
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: "1.6rem",
            lineHeight: 1,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div
          className="nav-mobile"
          style={{
            background: colors.navy,
            padding: "0 6vw 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem",
            boxShadow: "0 16px 32px rgba(0,0,0,0.35)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.95rem",
                color: "#F1E8D8",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
          .nav-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
