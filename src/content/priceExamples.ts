import { CONF_START, type ConfChoice } from './configuratorBuilder';

// Examples of a price in plain text, next to the calculator: a search engine or an AI
// assistant cannot use the calculator. The amounts come from the same price list, never
// from this file.

const conf = (c: Partial<ConfChoice>): ConfChoice => ({ ...CONF_START, models: 'yes', ...c });

export const PRICE_EXAMPLES: ConfChoice[] = [
  conf({ size: 'fixed', parts: ['quote'] }),
  conf({ size: 'free', parts: ['quote', 'bom', 'cutlist'], integrations: 1 }),
  conf({ size: 'free', families: 3, parts: ['quote', 'bom', 'cutlist', 'drawing', 'dealers'], languages: 2, integrations: 2 }),
];

type Copy = { title: string; text: string; names: [string, string, string]; oneFamily: string; once: string; optional: string };

export const PRICE_EXAMPLES_COPY: Record<'nl' | 'en' | 'de' | 'fr' | 'es', Copy> = {
  nl: { title: 'Wat kost een 3D-configurator? Drie voorbeelden', text: 'Richtprijzen in euro, berekend met dezelfde prijslijst als de rekentool hierboven.', names: ['Eén product in vaste maten', 'Product op maat met stuklijst', 'Volledig gamma met dealers'], oneFamily: '1 productfamilie', once: 'eenmalig', optional: 'Optioneel {price} per maand voor hosting, onderhoud en SLA.' },
  en: { title: 'What does a 3D configurator cost? Three examples', text: 'Indicative prices in euro, calculated with the same price list as the calculator above.', names: ['One product in fixed sizes', 'Made-to-measure product with a bill of materials', 'Full range with dealers'], oneFamily: '1 product family', once: 'one-off', optional: 'Optional: {price} per month for hosting, maintenance and SLA.' },
  de: { title: 'Was kostet ein 3D-Konfigurator? Drei Beispiele', text: 'Richtpreise in Euro, berechnet mit derselben Preisliste wie der Rechner oben.', names: ['Ein Produkt in festen Maßen', 'Produkt nach Maß mit Stückliste', 'Komplettes Sortiment mit Händlern'], oneFamily: '1 Produktfamilie', once: 'einmalig', optional: 'Optional {price} pro Monat für Hosting, Wartung und SLA.' },
  fr: { title: 'Combien coûte un configurateur 3D ? Trois exemples', text: 'Prix indicatifs en euros, calculés avec la même liste de prix que le calculateur ci-dessus.', names: ['Un produit en dimensions fixes', 'Produit sur mesure avec nomenclature', 'Gamme complète avec revendeurs'], oneFamily: '1 famille de produits', once: 'en une fois', optional: 'En option : {price} par mois pour l’hébergement, la maintenance et le SLA.' },
  es: { title: '¿Cuánto cuesta un configurador 3D? Tres ejemplos', text: 'Precios orientativos en euros, calculados con la misma lista de precios que la calculadora de arriba.', names: ['Un producto en medidas fijas', 'Producto a medida con lista de materiales', 'Gama completa con distribuidores'], oneFamily: '1 familia de productos', once: 'pago único', optional: 'Opcional: {price} al mes por alojamiento, mantenimiento y SLA.' },
};
