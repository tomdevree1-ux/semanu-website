import type { PageNavItem } from '@/components/PageNav';

// Labels of the side navigation on the long pages. `id` is the section on the page; the
// ones without their own word here do not get a place in the list. One or two words each.

type Lang = 'nl' | 'en' | 'de' | 'fr' | 'es';
type Labels = Record<Lang, string>;

const L = {
  what: { nl: 'Wat is het', en: 'What it is', de: 'Was es ist', fr: 'Présentation', es: 'Qué es' },
  try: { nl: 'Zelf proberen', en: 'Try it', de: 'Ausprobieren', fr: 'Essayer', es: 'Probar' },
  price: { nl: 'Prijs berekenen', en: 'Your price', de: 'Preis berechnen', fr: 'Votre prix', es: 'Su precio' },
  documents: { nl: 'Documenten', en: 'Documents', de: 'Dokumente', fr: 'Documents', es: 'Documentos' },
  integrations: { nl: 'Koppelingen', en: 'Integrations', de: 'Schnittstellen', fr: 'Connexions', es: 'Integraciones' },
  questions: { nl: 'Vragen', en: 'Questions', de: 'Fragen', fr: 'Questions', es: 'Preguntas' },
  products: { nl: 'Producten', en: 'Products', de: 'Produkte', fr: 'Produits', es: 'Productos' },
  problem: { nl: 'Waarom', en: 'Why', de: 'Warum', fr: 'Pourquoi', es: 'Por qué' },
  example: { nl: 'Voorbeeld', en: 'Example', de: 'Beispiel', fr: 'Exemple', es: 'Ejemplo' },
  compare: { nl: 'Vergelijking', en: 'Comparison', de: 'Vergleich', fr: 'Comparaison', es: 'Comparación' },
  approach: { nl: 'Werkwijze', en: 'Approach', de: 'Vorgehen', fr: 'Méthode', es: 'Método' },
  features: { nl: 'Mogelijkheden', en: 'Features', de: 'Funktionen', fr: 'Fonctions', es: 'Funciones' },
  result: { nl: 'Resultaat', en: 'Results', de: 'Ergebnis', fr: 'Résultats', es: 'Resultados' },
} satisfies Record<string, Labels>;

const PAGES = {
  configurators: [['what', L.what], ['live-demo', L.try], ['builder', L.price], ['documents', L.documents], ['integrations', L.integrations], ['products', L.products], ['faq', L.questions]],
  erp: [['why', L.problem], ['builder', L.price], ['example', L.example], ['compare', L.compare], ['approach', L.approach], ['faq', L.questions]],
  product: [['demo', L.try], ['why', L.problem], ['features', L.features], ['integrations', L.integrations], ['result', L.result], ['faq', L.questions]],
} satisfies Record<string, [string, Labels][]>;

export const PAGE_NAV_TITLE: Labels = { nl: 'Op deze pagina', en: 'On this page', de: 'Auf dieser Seite', fr: 'Sur cette page', es: 'En esta página' };

export function pageNav(page: keyof typeof PAGES, locale: string): { title: string; items: PageNavItem[] } {
  const l = (locale in PAGE_NAV_TITLE ? locale : 'en') as Lang;
  return { title: PAGE_NAV_TITLE[l], items: PAGES[page].map(([id, labels]) => ({ id, label: labels[l] })) };
}
