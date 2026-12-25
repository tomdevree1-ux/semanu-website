// Price builder for a 3D configurator: on /services/3d-configurators and, without
// the parts an ERP already has, on the configurator card of the ERP builder.
// Amounts by Tom, 25 December 2026: euro, excluding VAT, exactly as shown.
import { CONFIGURATOR_COPY } from './configuratorCopy';

export type ConfSize = 'fixed' | 'free';
export type ConfPart =
  | 'quote' | 'bom' | 'cutlist' | 'drawing' | 'cad'
  | 'foundation' | 'siteplan' | 'plumbing' | 'electrical'
  | 'admin' | 'dealers' | 'ar' | 'shop';
export type ConfGroup = 'documents' | 'plans' | 'sales';

export type ConfChoice = {
  /** '' until the visitor answers; counts as fixed. */
  size: ConfSize | '';
  /** Does the client have 3D models? Only asked with fixed sizes. */
  models: 'yes' | 'no' | '';
  /** Product families, such as garden rooms and carports. */
  families: number;
  /** Models over all families together, never fewer than the families. */
  products: number;
  parts: ConfPart[];
  dealers: number;
  /** Languages on top of the two that are included. */
  languages: number;
  integrations: number;
};

export const CONF_START: ConfChoice = { size: '', models: '', families: 1, products: 1, parts: [], dealers: 5, languages: 0, integrations: 0 };
export const CONF_MAX = { families: 20, products: 200, dealers: 200, languages: 20, integrations: 10 };

/** Free sizes make the work behind a price, a list or a drawing three times as big. */
const FREE_FACTOR = 3;
const BASE = 750;
const PRICE_LOGIC = 750; // scaled
const EXTRA_MODEL = 250; // within a family
const EXTRA_FAMILY = 2500; // its first model included
const LANGUAGE = 460;
const INTEGRATION = 1500;

type Rate = { group: ConfGroup; price: number; scaled?: boolean; monthly: [fixed: number, free: number] };
export const CONF_PARTS: Record<ConfPart, Rate> = {
  quote: { group: 'documents', price: 460, scaled: true, monthly: [25, 50] },
  bom: { group: 'documents', price: 950, scaled: true, monthly: [25, 50] },
  cutlist: { group: 'documents', price: 950, scaled: true, monthly: [25, 50] },
  drawing: { group: 'documents', price: 950, scaled: true, monthly: [25, 50] },
  cad: { group: 'documents', price: 2500, monthly: [25, 50] },
  foundation: { group: 'plans', price: 2500, monthly: [25, 50] },
  siteplan: { group: 'plans', price: 2500, monthly: [25, 50] },
  plumbing: { group: 'plans', price: 2500, monthly: [25, 50] },
  electrical: { group: 'plans', price: 2500, monthly: [50, 75] },
  admin: { group: 'sales', price: 3500, monthly: [0, 0] },
  dealers: { group: 'sales', price: 2950, monthly: [0, 0] }, // per dealer, see confMonthly
  ar: { group: 'sales', price: 1370, monthly: [0, 0] },
  shop: { group: 'sales', price: 1500, monthly: [0, 0] },
};
export const CONF_PART_IDS = Object.keys(CONF_PARTS) as ConfPart[];
/** An ERP has its own login and dealer module, and needs no link to itself. */
export const CONF_NOT_IN_ERP: ConfPart[] = ['admin', 'dealers'];

const MONTHLY_BASE = 99;
const MONTHLY_PRICE_LOGIC = 25;
const MONTHLY_INTEGRATION = 15;
const DEALERS_INCLUDED = 5;
const MONTHLY_DEALERS = 50;
const MONTHLY_EXTRA_DEALER = 10;

/** Keeps the number of models at or above the number of families. */
export function confChange(c: ConfChoice, change: Partial<ConfChoice>): ConfChoice {
  const next = { ...c, ...change };
  if (next.products < next.families) {
    if (change.products) next.families = next.products;
    else next.products = next.families;
  }
  return next;
}

/** One-off price. Making 3D models is not in it: that is on request. */
export function confPrice(c: ConfChoice): number {
  const f = c.size === 'free' ? FREE_FACTOR : 1;
  const parts = c.parts.reduce((n, id) => n + CONF_PARTS[id].price * (CONF_PARTS[id].scaled ? f : 1), 0);
  return BASE + PRICE_LOGIC * f + (c.families - 1) * EXTRA_FAMILY + (c.products - c.families) * EXTRA_MODEL + parts + c.languages * LANGUAGE + c.integrations * INTEGRATION;
}

/** Hosting, maintenance and SLA by SEMANU, per month. */
export function confMonthly(c: ConfChoice): number {
  const i = c.size === 'free' ? 1 : 0;
  const parts = c.parts.reduce((n, id) => n + CONF_PARTS[id].monthly[i], 0);
  const dealers = c.parts.includes('dealers') ? MONTHLY_DEALERS + Math.max(0, c.dealers - DEALERS_INCLUDED) * MONTHLY_EXTRA_DEALER : 0;
  return MONTHLY_BASE + MONTHLY_PRICE_LOGIC + parts + dealers + c.integrations * MONTHLY_INTEGRATION;
}

/** 3D models still have to be made: price on request, on top of the amount shown. */
export const needsModels = (c: ConfChoice) => c.size !== 'free' && c.models === 'no';

/** The choices as short facts, always in Dutch: they end up on the lead card in OPS. */
export function confFacts(c: ConfChoice): string[] {
  const nl = CONFIGURATOR_COPY.nl;
  return [
    c.size ? nl.sizes[c.size].name : '',
    `${c.products} ${c.products === 1 ? 'model' : 'modellen'} in ${c.families} ${c.families === 1 ? 'productfamilie' : 'productfamilies'}`,
    c.size !== 'free' && c.models ? (c.models === 'yes' ? 'heeft 3D-modellen' : 'GEEN 3D-modellen: prijs op aanvraag') : '',
    ...CONF_PART_IDS.filter((id) => c.parts.includes(id)).map((id) => (id === 'dealers' ? `${nl.parts.dealers} (${c.dealers} dealers)` : nl.parts[id])),
    c.languages ? `${2 + c.languages} talen` : '',
    c.integrations ? `${c.integrations} ${c.integrations === 1 ? 'koppeling' : 'koppelingen'}` : '',
  ].filter(Boolean);
}

export function confNote(c: ConfChoice, extra: { hosting?: string; price: string; product: string; wishes: string; language: string }): string {
  return [
    'Offerteaanvraag 3D-configurator',
    ...confFacts(c).map((f) => `- ${f}`),
    '',
    extra.product.trim() && `Product: ${extra.product.trim()}`,
    extra.hosting && `Hosting en SLA: ${extra.hosting}`,
    `Getoonde richtprijs: ${extra.price}`,
    `Taal van de bezoeker: ${extra.language}`,
    extra.wishes.trim() && `\nWat de configurator zeker moet kunnen:\n${extra.wishes.trim()}`,
  ]
    .filter((x, i) => x || i === confFacts(c).length + 1)
    .join('\n');
}
