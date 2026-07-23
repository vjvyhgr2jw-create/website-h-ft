import type { CSSProperties } from "react";

export const colors = {
  bg: "#FBF7F1",
  bgAlt: "#F1E8D8",
  ink: "#17282C",
  inkSoft: "#4B5B5E",
  navy: "#0E2A32",
  navyLight: "#1C4451",
  gold: "#B08A52",
  goldLight: "#D9BE93",
  line: "rgba(14,42,50,0.12)",
  lineOnDark: "rgba(217,190,147,0.22)",
  cream: "#FBF7F1",
};

export const fonts = {
  serif: "var(--font-playfair)",
  sans: "var(--font-inter)",
};

export const eyebrow: CSSProperties = {
  display: "inline-block",
  fontFamily: fonts.sans,
  fontSize: "0.7rem",
  fontWeight: 500,
  letterSpacing: "0.28em",
  textTransform: "uppercase",
  color: colors.gold,
  marginBottom: "1.1rem",
};
