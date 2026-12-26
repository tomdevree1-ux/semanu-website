// Price builder for a 3D configurator: on /services/3d-configurators and, without
// the parts an ERP already has, on the configurator card of the ERP builder.
// No amounts here: this file reaches the browser.
import { CONFIGURATOR_COPY, type ConfCopy } from './configuratorCopy';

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
  parts: ConfPart[];
  /** What the visitor typed himself: price on request. */
  own: { group: ConfGroup; text: string }[];
  dealers: number;
  /** Languages on top of the two that are included. */
  languages: number;
  integrations: number;
};

export const CONF_START: ConfChoice = { size: '', models: '', families: 1, parts: [], own: [], dealers: 5, languages: 0, integrations: 0 };
export const CONF_MAX = { families: 20, dealers: 200, languages: 20, integrations: 10 };

/** From here on families often look alike, so we quote those ourselves: the price counts this many. */
export const CONF_FAMILIES_PRICED = 5;
export const manyFamilies = (c: ConfChoice) => c.families > CONF_FAMILIES_PRICED;

export const CONF_OWN_MAX = 4;
export const CONF_OWN_LENGTH = 36;

/** The prices are on the server: src/lib/pricing/priceList.ts. */
export const CONF_GROUPS: Record<ConfPart, ConfGroup> = {
  quote: 'documents', bom: 'documents', cutlist: 'documents', drawing: 'documents', cad: 'documents',
  foundation: 'plans', siteplan: 'plans', plumbing: 'plans', electrical: 'plans',
  admin: 'sales', dealers: 'sales', ar: 'sales', shop: 'sales',
};
export const CONF_PART_IDS = Object.keys(CONF_GROUPS) as ConfPart[];
/** An ERP has its own login and dealer module, and needs no link to itself. */
export const CONF_NOT_IN_ERP: ConfPart[] = ['admin', 'dealers'];

/** 3D models still have to be made: price on request, on top of the amount shown. */
export const needsModels = (c: ConfChoice) => c.size !== 'free' && c.models === 'no';

/** The choices as short lines in the language of the page. */
export function confLines(c: ConfChoice, copy: ConfCopy): string[] {
  if (!c.size) return [];
  return [
    copy.sizes[c.size].name,
    c.families > 1 ? `${c.families} ${copy.families}` : '',
    ...CONF_PART_IDS.filter((id) => c.parts.includes(id)).map((id) => (id === 'dealers' ? `${copy.parts.dealers} (${c.dealers})` : copy.parts[id])),
    ...c.own.map((o) => `${o.text} (${copy.onRequest})`),
    c.languages ? `${copy.languages}: ${c.languages}` : '',
    c.integrations ? `${copy.integrations}: ${c.integrations}` : '',
  ].filter(Boolean);
}

/** What still has to be priced, in Dutch for OPS. */
export const confOnRequest = (c: ConfChoice) => [
  ...c.own.map((o) => `Configurator, ${CONFIGURATOR_COPY.nl.groups[o.group].toLowerCase()}: ${o.text}`),
  ...(needsModels(c) ? ['3D-modellen maken voor de configurator'] : []),
  ...(manyFamilies(c) ? [`Configurator: ${c.families} productfamilies, de richtprijs rekent met ${CONF_FAMILIES_PRICED}`] : []),
];

/** The choices as short facts, always in Dutch: they end up on the lead card in OPS. */
export function confFacts(c: ConfChoice): string[] {
  const nl = CONFIGURATOR_COPY.nl;
  return [
    c.size ? nl.sizes[c.size].name : '',
    `${c.families} ${c.families === 1 ? 'productfamilie' : 'productfamilies'}`,
    c.size !== 'free' && c.models ? (c.models === 'yes' ? 'heeft 3D-modellen' : 'GEEN 3D-modellen: prijs op aanvraag') : '',
    ...CONF_PART_IDS.filter((id) => c.parts.includes(id)).map((id) => (id === 'dealers' ? `${nl.parts.dealers} (${c.dealers} dealers)` : nl.parts[id])),
    c.own.length ? `op aanvraag: ${c.own.map((o) => o.text).join(' + ')}` : '',
    c.languages ? `${2 + c.languages} talen` : '',
    c.integrations ? `${c.integrations} ${c.integrations === 1 ? 'koppeling' : 'koppelingen'}` : '',
  ].filter(Boolean);
}

export function confNote(c: ConfChoice, extra: { hosting?: string; product: string; wishes: string; language: string }): string {
  return [
    'Offerteaanvraag 3D-configurator',
    ...confFacts(c).map((f) => `- ${f}`),
    '',
    extra.product.trim() && `Product: ${extra.product.trim()}`,
    extra.hosting && `Hosting en SLA: ${extra.hosting}`,
    `Taal van de bezoeker: ${extra.language}`,
    extra.wishes.trim() && `\nWat de configurator zeker moet kunnen:\n${extra.wishes.trim()}`,
  ]
    .filter((x, i) => x || i === confFacts(c).length + 1)
    .join('\n');
}
