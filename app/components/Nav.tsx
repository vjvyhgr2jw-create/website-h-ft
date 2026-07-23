"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#start", label: "Startseite" },
  { href: "#angebote", label: "Angebote" },
  { href: "#ferienwohnungen", label: "Ferienwohnungen" },
  { href: "#unternehmen", label: "Unternehmen" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Nav() {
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
        background: scrolled ? "rgba(20, 44, 49, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 6px 24px rgba(0,0,0,0.12)" : "none",
        transition: "background 0.4s ease, box-shadow 0.4s ease",
      }}
    >
      <nav
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: scrolled ? "76px" : "96px",
          transition: "height 0.4s ease",
        }}
      >
        <a
          href="#start"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.35rem",
            fontWeight: 600,
            color: "var(--cream)",
            textDecoration: "none",
            letterSpacing: "0.01em",
          }}
        >
          Höft <span style={{ color: "var(--gold-light)" }}>Immobilien</span>
        </a>

        <div
          className="nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.4rem",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontSize: "0.8rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "var(--cream)",
                textDecoration: "none",
                opacity: 0.9,
              }}
            >
              {l.label}
            </a>
          ))}
          <a href="#kontakt" className="btn btn-primary" style={{ padding: "0.7rem 1.6rem" }}>
            Anfrage stellen
          </a>
        </div>

        <button
          aria-label="Menü öffnen"
          aria-expanded={open}
          className="nav-burger"
          onClick={() => setOpen((v) => !v)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            width: "32px",
            height: "24px",
            position: "relative",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: open ? "11px" : "2px",
              height: "2px",
              background: "var(--cream)",
              transform: open ? "rotate(45deg)" : "none",
              transition: "all 0.3s ease",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "11px",
              height: "2px",
              background: "var(--cream)",
              opacity: open ? 0 : 1,
              transition: "all 0.3s ease",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: open ? "11px" : "20px",
              height: "2px",
              background: "var(--cream)",
              transform: open ? "rotate(-45deg)" : "none",
              transition: "all 0.3s ease",
            }}
          />
        </button>
      </nav>

      {open && (
        <div
          className="nav-mobile-panel"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "1.5rem",
            padding: "1rem 6vw 2.5rem",
            background: "rgba(20, 44, 49, 0.98)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontSize: "1rem",
                color: "var(--cream)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setOpen(false)}
            className="btn btn-primary"
            style={{ width: "fit-content" }}
          >
            Anfrage stellen
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
          .nav-burger { display: block !important; }
          .nav-mobile-panel { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
