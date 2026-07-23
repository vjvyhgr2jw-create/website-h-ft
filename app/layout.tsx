import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Höft Immobilien — Ihr Zuhause an der Ostseeküste",
  description:
    "Höft Immobilien in Alt-Mölln: Verkauf, Vermietung, Finanzierungsvermittlung und exklusive Ferienwohnungen im Herzogtum Lauenburg, nahe Ostsee und Möllner Seenlandschaft. Persönliche Beratung mit Tradition seit 1991.",
  keywords: [
    "Höft Immobilien",
    "Immobilienmakler Mölln",
    "Immobilien Ostsee",
    "Ferienwohnung Ostsee",
    "Herzogtum Lauenburg",
    "immowelt Partner",
  ],
  openGraph: {
    title: "Höft Immobilien — Ihr Zuhause an der Ostseeküste",
    description:
      "Verkauf, Vermietung, Finanzierung und exklusive Ferienwohnungen im Herzogtum Lauenburg – persönlich beraten von Kristin Höft-Hartmann und Selina Schäfer.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
