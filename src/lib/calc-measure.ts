// How visitors use the price calculators (ERP and 3D configurator), for Rapporten in SEMANU OPS
// (Tom, 30 December 2026): every step, every choice, where somebody stops. No cookie, no names and
// never what somebody typed: an own wish only counts as "eigen wens". Names of choices are our own
// Dutch ones, whatever the language of the page.
import { CONFIGURATOR_COPY } from '@/content/configuratorCopy';
import { CONF_GROUPS, CONF_PART_IDS, type ConfChoice } from '@/content/configuratorBuilder';
import { CONFIGURATOR, ERP_BUILDER_NL, type ErpHosting, type ErpModule, type ErpSelection } from '@/content/erpBuilder';

export type CalcTool = 'erp' | 'configurator';
/** Keep in step with supabase/functions/_shared/calculator-events.ts in semanu-ops. */
export type CalcEvent =
  | 'seen' | 'step' | 'back' | 'add' | 'remove' | 'change' | 'price' | 'blocked'
  | 'form_open' | 'form_close' | 'form_start' | 'form_error' | 'send' | 'send_failed' | 'sent';
/** A choice: the module or group it belongs to and its name. */
export type CalcItem = { module: string; choice?: string };
export type CalcItems = Record<string, CalcItem>;
export type CalcRow = { n: number; type: CalcEvent; step: string; ms: number; sec: number; code?: string } & Partial<CalcItem>;

const OWN = 'eigen wens';
const PRODUCT = 'Product';
export const HOSTING = 'Hosting en SLA';

/** Everything chosen in the configurator, by a fixed code. */
export function confItems(c: ConfChoice, hosting: ErpHosting | '' = '', prefix = ''): CalcItems {
  if (!c.size) return {};
  const nl = CONFIGURATOR_COPY.nl;
  const out: CalcItems = {};
  const put = (code: string, module: string, choice: string) => { out[prefix + code] = { module, choice }; };
  put('size', PRODUCT, nl.sizes[c.size].name);
  if (c.size === 'fixed' && c.models) put('models', PRODUCT, c.models === 'yes' ? 'heeft 3D-modellen' : 'geen 3D-modellen');
  if (c.families > 1) put('families', PRODUCT, `${c.families} ${nl.families}`);
  for (const id of CONF_PART_IDS) if (c.parts.includes(id)) put(id, nl.groups[CONF_GROUPS[id]], nl.parts[id]);
  for (const o of c.own) put(`${o.group}.own`, nl.groups[o.group], OWN);
  if (c.languages) put('languages', nl.languages, `${c.languages} extra`);
  if (c.integrations) put('integrations', nl.integrations, String(c.integrations));
  if (hosting) put('hosting', HOSTING, nl.hostingOptions.find((o) => o.id === hosting)?.name ?? hosting);
  return out;
}

/** Everything chosen in the ERP builder. `modules` are those of the page, in its language. */
export function erpItems(modules: ErpModule[], selection: ErpSelection, conf: ConfChoice, hosting: ErpHosting | ''): CalcItems {
  const dutch = ERP_BUILDER_NL.phases.flatMap((p) => p.modules);
  const out: CalcItems = {};
  for (const m of modules) {
    if (!selection[m.id]) continue;
    const nl = dutch.find((d) => d.id === m.id);
    const name = nl?.name ?? m.id;
    out[m.id] = { module: name };
    for (const part of selection[m.id]) {
      const at = m.parts.indexOf(part);
      out[at < 0 ? `${m.id}.own` : `${m.id}.${at}`] = { module: name, choice: at < 0 ? OWN : (nl?.parts[at] ?? String(at)) };
    }
    if (m.id === CONFIGURATOR) {
      for (const [code, item] of Object.entries(confItems(conf, '', `${CONFIGURATOR}.`))) out[code] = { module: name, choice: `${item.module}: ${item.choice}` };
    }
  }
  if (hosting) out.hosting = { module: HOSTING, choice: ERP_BUILDER_NL.hostingOptions.find((o) => o.id === hosting)?.name };
  return out;
}

/** What changed between two moments. */
export function itemChanges(before: CalcItems, after: CalcItems): { type: 'add' | 'remove' | 'change'; code: string; item: CalcItem }[] {
  const gone = Object.keys(before).filter((c) => !after[c]).map((code) => ({ type: 'remove' as const, code, item: before[code] }));
  const now = Object.keys(after).filter((c) => before[c]?.choice !== after[c].choice || !before[c])
    .map((code) => ({ type: before[code] ? ('change' as const) : ('add' as const), code, item: after[code] }));
  return [...gone, ...now];
}
