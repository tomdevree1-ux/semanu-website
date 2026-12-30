import { z } from 'zod';
import { CONF_MAX, CONF_PART_IDS, type ConfChoice, type ConfPart } from '@/content/configuratorBuilder';
import { CONFIGURATOR, type ErpModule, type ErpSelection } from '@/content/erpBuilder';

// What the browser sends to /api/estimate: the choices, no amounts.

const count = (min: number, max: number) => z.number().int().min(min).max(max);
const confSchema = z.object({
  size: z.enum(['fixed', 'free']),
  families: count(1, CONF_MAX.families),
  parts: z.array(z.enum(CONF_PART_IDS as [ConfPart, ...ConfPart[]])).max(CONF_PART_IDS.length).transform((p) => [...new Set(p)]),
  dealers: count(1, CONF_MAX.dealers),
  languages: count(0, CONF_MAX.languages),
  integrations: count(0, CONF_MAX.integrations),
});
const erpSchema = z.object({
  /** Per chosen module the positions of its parts and how many parts the visitor typed. */
  modules: z
    .record(z.string().regex(/^[a-z]{2,20}$/), z.object({ parts: z.array(count(0, 15)).max(16), own: count(0, 12) }))
    .refine((m) => Object.keys(m).length <= 30),
  conf: confSchema,
});
const service = {
  /** Hosting by SEMANU chosen: only then the lead card names the monthly amount. */
  hosted: z.boolean().optional(),
  /** SLA Premium instead of Essential. */
  premium: z.boolean().optional(),
};
export const estimateSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('configurator'), conf: confSchema, ...service }),
  erpSchema.extend({ kind: z.literal('erp'), ...service }),
]);
export type EstimateRequest = z.infer<typeof estimateSchema>;
export type ConfEstimate = z.infer<typeof confSchema>;
export type ErpEstimate = z.infer<typeof erpSchema>;
/** Finished amounts, ready to show. */
export type Estimate = { /** Range in euro, for our own statistics. */ band: string; once: string; monthly: string; /** ERP: per month with SLA Premium. */ premium?: string; /** Within an ERP: the configurator by itself. */ conf?: { once: string; monthly: string } };

const confBody = (c: ConfChoice): ConfEstimate => ({
  size: c.size || 'fixed', families: c.families, parts: c.parts,
  dealers: c.dealers, languages: c.languages, integrations: c.integrations,
});
export const confRequest = (c: ConfChoice): EstimateRequest | null => (c.size ? { kind: 'configurator', conf: confBody(c) } : null);

export function erpRequest(modules: ErpModule[], selection: ErpSelection, conf: ConfChoice): EstimateRequest | null {
  // The configurator counts from the moment it is put together.
  const chosen = modules.filter((m) => selection[m.id] && (m.id !== CONFIGURATOR || conf.size));
  if (!chosen.length) return null;
  return {
    kind: 'erp',
    modules: Object.fromEntries(chosen.map((m) => {
      const parts = selection[m.id].map((p) => m.parts.indexOf(p));
      return [m.id, { parts: parts.filter((i) => i >= 0), own: parts.filter((i) => i < 0).length }];
    })),
    conf: confBody(conf),
  };
}
