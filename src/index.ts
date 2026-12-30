import { defineToolPack, defineTool } from "@tracht-digital-labs/tds-tools-contract";

/**
 * Büro: three premium tools for the paperwork a small business actually has —
 * label sheets, a monthly timesheet, and text recognition for scanned documents.
 *
 * All three run entirely in the visitor's browser. That matters most for the OCR
 * tool, whose input is by definition a scanned document; its engine and language
 * data are served from the tools site itself rather than a third-party CDN, so
 * opening the tool contacts nobody.
 */
export default defineToolPack({
  id: "office",
  name: "Büro",
  version: "0.1.0",
  tools: [
    defineTool({
      id: "anfahrtskosten",
      slug: "anfahrtskosten-rechner",
      name: "Anfahrtskosten-Rechner",
      category: "business",
      description:
        "Berechnet die Anfahrt von Schwarzenbek zu einer Adresse: Strecke, Fahrzeit und Kosten nach frei wählbarem Kilometerpreis, einfach oder hin und zurück.",
      icon: "map-pin",
      keywords: ["anfahrtskosten", "anfahrt", "kilometer", "fahrtkosten", "schwarzenbek", "entfernung"],
      component: "@tracht-digital-labs/tds-tool-office/tools/TravelCost.astro",
      premiumDefault: false,
      seo: {
        title: "Anfahrtskosten berechnen ab Schwarzenbek",
        description:
          "Anfahrtskosten von Schwarzenbek bis zur Zieladresse berechnen: Strecke, Fahrzeit und Kosten pro Kilometer, wahlweise mit Hin- und Rückfahrt.",
      },
    }),
    defineTool({
      id: "etiketten-drucken",
      slug: "etiketten-drucken",
      name: "Adressaufkleber und Etiketten drucken",
      category: "business",
      description:
        "Adressaufkleber und Etiketten als druckfertiges PDF: Raster für 10 bis 40 Etiketten je A4-Bogen, wahlweise dieselbe Adresse auf allen Feldern.",
      icon: "tags",
      keywords: ["etiketten", "adressaufkleber", "adressetiketten", "aufkleber", "adressen", "avery", "herma", "drucken"],
      component: "@tracht-digital-labs/tds-tool-office/tools/LabelSheet.astro",
      premiumDefault: true,
      priceCentsDefault: 500,
      seo: {
        title: "Adressaufkleber drucken: Etiketten als PDF erstellen",
        description:
          "Adressaufkleber und Adressetiketten erstellen und als PDF drucken: Raster für A4-Bogen wie Avery 3475 oder L7160 wählen, Adressen einfügen, drucken.",
      },
    }),
    defineTool({
      id: "stundenzettel",
      slug: "stundenzettel",
      name: "Stundenzettel",
      category: "business",
      description:
        "Arbeitszeitnachweis für einen Monat als PDF: Tage, Kommen und Gehen, Pause, Tages- und Monatssumme, Feld für beide Unterschriften.",
      icon: "clock",
      keywords: ["stundenzettel", "stundenzettel vorlage", "stundennachweis", "arbeitszeitnachweis", "arbeitszeit", "nachweis", "zeiterfassung", "monat"],
      component: "@tracht-digital-labs/tds-tool-office/tools/Timesheet.astro",
      premiumDefault: true,
      priceCentsDefault: 500,
      seo: {
        title: "Stundenzettel-Vorlage als PDF: ausfüllen und drucken",
        description:
          "Stundenzettel-Vorlage für jeden Monat: Zeiten und Pausen eintragen, Summen werden gerechnet. Arbeitszeitnachweis als PDF zum Ausdrucken und Unterschreiben.",
      },
    }),
    defineTool({
      id: "texterkennung",
      slug: "texterkennung",
      name: "Texterkennung (OCR)",
      category: "content",
      description:
        "Text aus Fotos, Screenshots und eingescannten Bildern herauslesen, auf Deutsch oder Englisch, zum Kopieren und Weiterverarbeiten.",
      icon: "scan-text",
      keywords: ["texterkennung", "ocr", "text aus bild", "texterkennung online", "scan", "foto", "abtippen"],
      component: "@tracht-digital-labs/tds-tool-office/tools/TextRecognition.astro",
      premiumDefault: true,
      priceCentsDefault: 500,
      seo: {
        title: "Texterkennung (OCR) online: Text aus Bild auslesen",
        description:
          "Abgetippt wird nichts mehr: Texterkennung für Fotos und Bildscans, deutsch und englisch. Die Erkennung läuft auf dem eigenen Gerät, das Bild bleibt dort.",
      },
    }),
  ],
  i18n: {
    de: {
      "office.labels": "Adressaufkleber und Etiketten drucken",
      "office.timesheet": "Stundenzettel",
      "office.ocr": "Texterkennung (OCR)",
    },
    en: {
      "office.labels": "Print Labels",
      "office.timesheet": "Timesheet",
      "office.ocr": "Text Recognition (OCR)",
    },
  },
});
