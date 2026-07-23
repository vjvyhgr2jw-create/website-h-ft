import LegalPage from "../components/LegalPage";

export const metadata = { title: "AGB — Höft Immobilien" };

export default function AGB() {
  return (
    <LegalPage title="Allgemeine Geschäftsbedingungen">
      <h2>Geltungsbereich</h2>
      <p>
        Diese Allgemeinen Geschäftsbedingungen gelten für alle
        Maklerleistungen von Höft Immobilien im Zusammenhang mit Verkauf,
        Vermietung, Finanzierungsvermittlung und der Vermittlung von
        Ferienwohnungen.
      </p>

      <h2>Maklerauftrag</h2>
      <p>
        Ein Maklervertrag kommt durch ausdrückliche oder stillschweigende
        Beauftragung zustande. Der genaue Leistungsumfang sowie die
        Provisionsregelung werden im Einzelfall vereinbart.
      </p>

      <h2>Provision</h2>
      <p>
        Die Höhe der Provision richtet sich nach den gesetzlichen Vorgaben
        sowie der jeweiligen Einzelvereinbarung und wird vor Vertragsschluss
        transparent kommuniziert.
      </p>

      <h2>Platzhalter</h2>
      <p>
        Dieser Text ist ein allgemeiner Ausgangspunkt und ersetzt keine
        rechtliche Beratung. Vor Veröffentlichung sollte er durch
        individuell abgestimmte, rechtlich geprüfte Geschäftsbedingungen
        ersetzt werden.
      </p>
    </LegalPage>
  );
}
