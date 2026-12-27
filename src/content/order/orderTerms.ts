import 'server-only';
import en from './terms.en.json';
import nl from './terms.nl.json';
import software from './terms.software.nl.json';

// General terms and SLA: the client becomes the owner. Version 1.6 of 27 December 2026 is
// version 1.5 without its two passages for a client in Australia (13.1 Privacy Act, 13.4
// server region), which came from order form 2026-020. For a client there, put them back
// in the special arrangements.

export type TermItem = { text?: string; bullets?: string[]; /** Not numbered. */ plain?: boolean; table?: { head: string[]; rows: string[][] } };
export type Article = { title: string; items: TermItem[] };
export type OrderTerms = { version: string; intro: string; terms: Article[]; sla: Article[] };
export type OrderLang = 'nl' | 'en';

const CONFIGURATOR: Record<OrderLang, OrderTerms> = {
  nl: { version: '1.6, 27 december 2026', intro: 'Voor de ontwikkeling, hosting en het onderhoud van 3D configuratoren.', ...nl },
  en: { version: '1.6, 27 December 2026', intro: 'For the development, hosting and maintenance of 3D configurators.', ...en },
};

/**
 * ERP and other custom software have terms of their own (Tom, 27 December 2026): phases,
 * moving the existing data, go-live with a way back, back-ups, access, the accounting
 * package as engine and leaving (EU Data Act). NOT read by a lawyer yet: until then
 * SOFTWARE_TERMS_APPROVED keeps them off production.
 */
export const SOFTWARE_TERMS_APPROVED = false;
const SOFTWARE: OrderTerms = {
  version: '1.7 ERP en software op maat, concept 27 december 2026',
  intro: 'Voor de ontwikkeling, hosting en het onderhoud van ERP en andere software op maat.',
  ...software,
};

/** Null: SEMANU has no text for this yet, Tom uploads the order form himself. */
export function orderTerms(kind: 'configurator' | 'erp' | 'custom', lang: string, production: boolean): OrderTerms | null {
  if (kind === 'configurator') return lang === 'nl' || lang === 'en' ? CONFIGURATOR[lang] : null;
  return lang === 'nl' && (SOFTWARE_TERMS_APPROVED || !production) ? SOFTWARE : null;
}
