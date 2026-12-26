import { z } from 'zod';
import { CONF_MAX, CONF_OWN_LENGTH, CONF_OWN_MAX, CONF_PART_IDS, type ConfChoice, type ConfPart } from '@/content/configuratorBuilder';
import { CONFIGURATOR, ERP_OWN_LENGTH, ERP_OWN_MAX, ownParts, type ErpHosting, type ErpModule, type ErpSelection } from '@/content/erpBuilder';
import type { EstimateRequest } from '@/lib/pricing/request';

// What an indicative quote is made from. The website sends it with a request, SEMANU OPS
// stores it per version and sends it back to make a new one. No amounts in here, except
// the ones Tom sets himself in OPS.

export const QUOTE_LANGS = ['nl', 'en', 'de', 'fr', 'es'] as const;
export type QuoteLang = (typeof QUOTE_LANGS)[number];

const count = (min: number, max: number) => z.number().int().min(min).max(max);
const typed = (max: number) => z.string().trim().min(1).max(max);

const confSchema = z.object({
  size: z.enum(['fixed', 'free']),
  models: z.enum(['yes', 'no', '']).default(''),
  families: count(1, CONF_MAX.families),
  parts: z.array(z.enum(CONF_PART_IDS as [ConfPart, ...ConfPart[]])).max(CONF_PART_IDS.length).transform((p) => [...new Set(p)]),
  own: z.array(z.object({ group: z.enum(['documents', 'plans', 'sales']), text: typed(CONF_OWN_LENGTH * 2) })).max(CONF_OWN_MAX * 3).default([]),
  dealers: count(1, CONF_MAX.dealers),
  languages: count(0, CONF_MAX.languages),
  integrations: count(0, CONF_MAX.integrations),
});

export type QuoteConf = z.infer<typeof confSchema>;

export const choicesSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('configurator'), conf: confSchema, hosting: z.enum(['essential', 'self']) }),
  z.object({
    kind: z.literal('erp'),
    modules: z
      .record(z.string().regex(/^[a-z]{2,20}$/), z.object({ parts: z.array(count(0, 15)).max(16), own: z.array(typed(ERP_OWN_LENGTH * 2)).max(ERP_OWN_MAX).default([]) }))
      .refine((m) => Object.keys(m).length > 0 && Object.keys(m).length <= 30),
    conf: confSchema.nullable().default(null),
    hosting: z.enum(['essential', 'premium', 'self']),
  }),
]).refine((c) => c.kind !== 'erp' || !c.modules[CONFIGURATOR] || !!c.conf, { path: ['conf'] });
export type QuoteChoices = z.infer<typeof choicesSchema>;

const line = (max: number) => z.string().trim().max(max).default('');
export const customerSchema = z.object({
  company: z.string().trim().min(1).max(150),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  vat: line(24),
  /** 'unchecked': VIES did not answer. Not printed when it was not found. */
  vatStatus: z.enum(['none', 'valid', 'unchecked', 'not_found']).default('none'),
  street: line(120),
  postcode: line(12),
  city: line(80),
  country: z.string().regex(/^([A-Z]{2})?$/).default(''),
});
export type QuoteCustomer = z.infer<typeof customerSchema>;

export const quoteInputSchema = z.object({
  lang: z.enum(QUOTE_LANGS),
  currency: z.string().regex(/^[A-Z]{3}$/),
  customer: customerSchema,
  choices: choicesSchema,
  /** Set by hand in OPS, in the currency of the quote. */
  once: z.number().min(0).max(10_000_000).nullable().default(null),
  monthly: z.number().min(0).max(1_000_000).nullable().default(null),
});
export type QuoteInput = z.infer<typeof quoteInputSchema>;

/** The part of the choices that has a price. */
export function toEstimate(c: QuoteChoices): EstimateRequest {
  const conf = (x: QuoteConf) => ({
    size: x.size, families: x.families, parts: x.parts, dealers: x.dealers, languages: x.languages, integrations: x.integrations,
  });
  if (c.kind === 'configurator') return { kind: 'configurator', conf: conf(c.conf), hosted: c.hosting !== 'self' };
  return {
    kind: 'erp',
    modules: Object.fromEntries(Object.entries(c.modules).map(([id, m]) => [id, { parts: m.parts, own: m.own.length }])),
    conf: c.conf ? conf(c.conf) : { size: 'fixed', families: 1, parts: [], dealers: 5, languages: 0, integrations: 0 },
    hosted: c.hosting !== 'self',
    premium: c.hosting === 'premium',
  };
}

const confOf = (c: ConfChoice) => ({ ...c, size: c.size || ('fixed' as const) });

/** From the state of the calculators on the website. */
export const confChoices = (conf: ConfChoice, hosted: boolean): QuoteChoices | null =>
  conf.size ? { kind: 'configurator', conf: confOf(conf), hosting: hosted ? 'essential' : 'self' } : null;

export function erpChoices(modules: ErpModule[], selection: ErpSelection, conf: ConfChoice, hosting: ErpHosting | ''): QuoteChoices | null {
  const chosen = modules.filter((m) => selection[m.id] && (m.id !== CONFIGURATOR || conf.size));
  if (!chosen.length) return null;
  return {
    kind: 'erp',
    modules: Object.fromEntries(chosen.map((m) => [m.id, { parts: selection[m.id].map((p) => m.parts.indexOf(p)).filter((i) => i >= 0), own: ownParts(m, selection) }])),
    conf: selection[CONFIGURATOR] && conf.size ? confOf(conf) : null,
    hosting: hosting || 'self',
  };
}
