import LegalPage from "../components/LegalPage";

export const metadata = { title: "Datenschutz — Höft Immobilien" };

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>Verantwortlicher</h2>
      <p>
        Höft Immobilien
        <br />
        Kristin Höft-Hartmann &amp; Selina Schäfer
        <br />
        Am Horsberg 16, 23881 Alt-Mölln
        <br />
        E-Mail: info@hoeft-immobilien.com · Telefon: 04542 – 900 12 70
      </p>

      <h2>Erhebung und Verarbeitung von Daten über das Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Kontaktformular oder per E-Mail kontaktieren,
        verarbeiten wir die von Ihnen angegebenen Daten (Name, E-Mail-Adresse,
        optional Telefonnummer, Nachricht) ausschließlich zur Bearbeitung Ihrer
        Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung
        eines Vertrags) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
        Interesse an der Beantwortung von Anfragen).
      </p>

      <h2>Speicherdauer</h2>
      <p>
        Ihre Daten werden gelöscht, sobald sie für die Bearbeitung Ihrer
        Anfrage nicht mehr erforderlich sind, sofern keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>Eingebettete Karte</h2>
      <p>
        Zur Darstellung unseres Standorts binden wir eine Karte von Google
        Maps ein. Beim Aufruf dieser Seite können Daten (z. B. Ihre
        IP-Adresse) an Google LLC übertragen werden. Weitere Informationen
        entnehmen Sie der Datenschutzerklärung von Google.
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung,
        Einschränkung der Verarbeitung, Datenübertragbarkeit sowie
        Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten.
        Wenden Sie sich hierzu an die oben genannte Kontaktadresse. Es
        besteht zudem ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde.
      </p>

      <h2>Aktualität</h2>
      <p>
        Diese Datenschutzerklärung ist ein Ausgangspunkt und sollte vor
        Veröffentlichung der Website durch eine rechtlich geprüfte, vollständige
        Fassung ersetzt werden.
      </p>
    </LegalPage>
  );
}
