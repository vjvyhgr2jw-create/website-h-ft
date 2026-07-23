export type Property = {
  id: string;
  name: string;
  place: string;
  region: string;
  tag: string;
  capacity: string;
  distance: string;
  description: string;
  highlights: string[];
  imageExterior: string;
  imageInterior: string;
  video: string;
};

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3GsBxrtL5qbEGr5BGtibc6wLvu8";

export const properties: Property[] = [
  {
    id: "gruene-duene",
    name: "Residenz Grüne Düne",
    place: "Baabe, Rügen",
    region: "Rügen",
    tag: "4**** auf der Düne",
    capacity: "bis 4 Personen",
    distance: "150 m zum Strand",
    description:
      "Auf einer sechs Meter hohen Düne, umgeben von windschiefen Kiefern, liegt die Residenz Grüne Düne im mediterranen Stil von 2007. Die hochwertig ausgestattete Wohnung überzeugt mit Balkon, Teil-Meerblick und kurzen Wegen zum feinsandigen Strand von Baabe.",
    highlights: [
      "Balkon mit Teil-Meerblick",
      "Aufzug im Haus",
      "Finnische Sauna & Ruheraum",
      "Fahrradkeller & Wäschetrockner",
    ],
    imageExterior: `${CDN}/hf_20260723_194919_0b8176eb-5f4c-4834-bb2c-6fc1ed33bfb3.png`,
    imageInterior: `${CDN}/hf_20260723_194921_a38303fe-8c11-4ca7-af5a-65a80112b0bf.png`,
    video: `${CDN}/hf_20260723_195409_329f5056-03b0-469d-824b-c54230371a2e.mp4`,
  },
  {
    id: "strandvilla",
    name: "Strandvilla am Meer",
    place: "Baabe, Rügen",
    region: "Rügen",
    tag: "Direkt am Strand",
    capacity: "2 Erwachsene + Kind",
    distance: "50 m zum Strand",
    description:
      "Nur etwa 50 Meter vom feinen Sandstrand entfernt: Diese moderne Ferienwohnung mit großzügiger Terrasse und offenem Wohnbereich ist der ideale Rückzugsort für einen entspannten Ostseeurlaub — Wellenrauschen und Vogelgezwitscher inklusive.",
    highlights: [
      "Fußläufig zum Strand",
      "Große Terrasse mit Meerluft",
      "Modernes, helles Interieur",
      "Ruhige, familienfreundliche Lage",
    ],
    imageExterior: `${CDN}/hf_20260723_194923_22def7a5-8b49-4c62-b3e9-a1cd157af1e2.png`,
    imageInterior: `${CDN}/hf_20260723_194925_8c34b56c-5b80-415d-b8ab-d220f36a6edb.png`,
    video: `${CDN}/hf_20260723_195419_1964f23e-9d7f-497f-9c3a-76205c0bb6ec.mp4`,
  },
  {
    id: "moenchgut",
    name: "Landhaus Mönchgut",
    place: "Alt Reddevitz, Rügen",
    region: "Mönchgut",
    tag: "Ruhe im Naturschutzgebiet",
    capacity: "bis 7 Personen",
    distance: "50 m zum Wasser",
    description:
      "Auf der Halbinsel Mönchgut, in völliger Ruhe am Naturschutzgebiet gelegen: Das Landhaus mit Kamin, Garten und traditionellem Reetcharme bietet auf großzügigem Raum Platz für die ganze Familie oder mehrere Paare — nur einen Steinwurf vom Wasser entfernt.",
    highlights: [
      "Lage im Naturschutzgebiet",
      "Kamin & Garten",
      "Platz für bis zu 7 Personen",
      "Kostenlose Parkplätze am Haus",
    ],
    imageExterior: `${CDN}/hf_20260723_194927_badacf68-3c49-441c-be0b-61dff5a9e622.png`,
    imageInterior: `${CDN}/hf_20260723_194929_60232446-86f2-4117-80aa-37a9df250a59.png`,
    video: `${CDN}/hf_20260723_195412_bce4c8aa-e70e-4879-adfa-0f426825e806.mp4`,
  },
  {
    id: "fehmarnsund",
    name: "Apartment Fehmarnsund",
    place: "Fehmarn",
    region: "Fehmarn",
    tag: "Blick zur Fehmarnsundbrücke",
    capacity: "bis 4 Personen",
    distance: "Freier Blick auf den Sund",
    description:
      "Mit eigenem Eingang, eingezäuntem Grundstück und überdachter Terrasse bietet dieses Apartment auf Fehmarn einen einzigartigen Blick auf die Fehmarnsundbrücke. Ein Gartenhaus und viel Privatsphäre machen es zum idealen Domizil für Ruhesuchende.",
    highlights: [
      "Eigener Eingang & Terrasse",
      "Blick auf die Fehmarnsundbrücke",
      "Eingezäuntes Grundstück",
      "Gartenhaus inklusive",
    ],
    imageExterior: `${CDN}/hf_20260723_195043_4e7860bb-ad3a-425f-96c3-aa9a8f3e051d.png`,
    imageInterior: `${CDN}/hf_20260723_195044_612ce744-e80a-4c84-adb5-23b43a9d8545.png`,
    video: `${CDN}/hf_20260723_195846_ec14efe5-ed2f-43c9-8cf8-3ddb55c2c7c9.mp4`,
  },
];

export const heroImage = `${CDN}/hf_20260723_194917_49b8cd67-c997-43c7-a9a8-d16ae81716e1.png`;
export const heroVideo = `${CDN}/hf_20260723_195407_a55fac7e-fbe3-4e09-90af-493586735c43.mp4`;
