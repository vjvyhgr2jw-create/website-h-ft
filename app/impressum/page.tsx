import LegalPage from "../components/LegalPage";

export const metadata = { title: "Impressum — Höft Immobilien" };

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 TMG</h2>
      <p>
        Höft Immobilien
        <br />
        Kristin Höft-Hartmann &amp; Selina Schäfer
        <br />
        Am Horsberg 16
        <br />
        23881 Alt-Mölln
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: 04542 – 900 12 70
        <br />
        E-Mail: info@hoeft-immobilien.com
      </p>

      <h2>Vertretungsberechtigte</h2>
      <p>Kristin Höft-Hartmann, Selina Schäfer</p>

      <h2>Weitere Angaben</h2>
      <p>
        Rechtsform, Handelsregisternummer, USt-IdNr. gemäß § 27a UStG sowie
        Angaben zur zuständigen Aufsichtsbehörde nach § 34c GewO werden hier
        ergänzt.
      </p>

      <h2>Redaktionell verantwortlich</h2>
      <p>Kristin Höft-Hartmann, Selina Schäfer (Anschrift wie oben)</p>

      <h2>EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit:{" "}
        <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noreferrer">
          https://ec.europa.eu/consumers/odr/
        </a>
        . Unsere E-Mail-Adresse finden Sie oben. Wir sind nicht verpflichtet
        und nicht bereit, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalPage>
  );
}
