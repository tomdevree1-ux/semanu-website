import 'server-only';
import { CONF_GROUPS, type ConfPart } from '@/content/configuratorBuilder';
import { partsInConfigurator, SHARED_PARTS, type SharedPart } from '@/content/erpBuilder';
import type { ConfEstimate, ErpEstimate } from './request';

// The price list of the ERP builder and the 3D configurator builder, in euro
// excluding VAT. Server only (Tom, 25 December 2026): never import this from a
// component, the browser only gets the total from /api/estimate.

// ── 3D configurator ─────────────────────────────────────────────────────────
/** Free sizes make the work behind a price, a list or a drawing three times as big. */
const FREE_FACTOR = 3;
const BASE = 1000;
const PRICE_LOGIC = 1000; // scaled
const EXTRA_FAMILY = 2500;
/** Per extra family and per export file: every document or plan also has to be made for that product.
 * Only for what is chosen in the configurator, not for the parts of an ERP module. */
const EXTRA_FAMILY_FILE = 350;
const LANGUAGE = 499;
const INTEGRATION = 1500;

type Rate = { price: number; scaled?: boolean; monthly: [fixed: number, free: number] };
const PARTS: Record<ConfPart, Rate> = {
  quote: { price: 499, scaled: true, monthly: [25, 50] },
  bom: { price: 999, scaled: true, monthly: [25, 50] },
  cutlist: { price: 999, scaled: true, monthly: [25, 50] },
  drawing: { price: 999, scaled: true, monthly: [25, 50] },
  cad: { price: 2500, monthly: [25, 50] },
  foundation: { price: 2500, monthly: [25, 50] },
  siteplan: { price: 2500, monthly: [25, 50] },
  plumbing: { price: 2500, monthly: [25, 50] },
  electrical: { price: 2500, monthly: [50, 75] },
  admin: { price: 3500, monthly: [0, 0] },
  dealers: { price: 2950, monthly: [0, 0] }, // per dealer, see confMonthly
  ar: { price: 1370, monthly: [0, 0] },
  shop: { price: 1500, monthly: [0, 0] },
};

const MONTHLY_BASE = 99;
const MONTHLY_PRICE_LOGIC = 25;
const MONTHLY_INTEGRATION = 15;
const DEALERS_INCLUDED = 5;
const MONTHLY_DEALERS = 50;
const MONTHLY_EXTRA_DEALER = 10;

const familyFiles = (part: ConfPart, families: number) => (CONF_GROUPS[part] === 'sales' ? 0 : (families - 1) * EXTRA_FAMILY_FILE);

/** One-off price. Making 3D models is not in it: that is on request. */
export function confPrice(c: ConfEstimate): number {
  const f = c.size === 'free' ? FREE_FACTOR : 1;
  const parts = c.parts.reduce((n, id) => n + PARTS[id].price * (PARTS[id].scaled ? f : 1) + familyFiles(id, c.families), 0);
  return BASE + PRICE_LOGIC * f + (c.families - 1) * EXTRA_FAMILY + parts + c.languages * LANGUAGE + c.integrations * INTEGRATION;
}

/** Hosting, maintenance and SLA by SEMANU, per month. */
export function confMonthly(c: ConfEstimate): number {
  const i = c.size === 'free' ? 1 : 0;
  const parts = c.parts.reduce((n, id) => n + PARTS[id].monthly[i], 0);
  const dealers = c.parts.includes('dealers') ? MONTHLY_DEALERS + Math.max(0, c.dealers - DEALERS_INCLUDED) * MONTHLY_EXTRA_DEALER : 0;
  return MONTHLY_BASE + MONTHLY_PRICE_LOGIC + parts + dealers + c.integrations * MONTHLY_INTEGRATION;
}

// ── ERP ─────────────────────────────────────────────────────────────────────
// Final amounts [one-off, per month] as the visitor sees them, filled in by Tom in
// the sheet "ERP opties - prijs eenmalig en per maand". Parts go by position, so
// the amounts hold in every language. A SHARED part is in the configurator list too
// (SHARED_PARTS in erpBuilder.ts) and takes its price from there.
type Amount = [once: number, monthly: number];
const SHARED = null;
/** Business analysis before every ERP, per day. Not in the total: its price follows after the first talk. */
export const ANALYSIS_DAY = 750;
/** SLA Premium: this many times the monthly amount of Essential. */
const PREMIUM = 1.2;
export const premiumMonthly = (monthly: number) => Math.round(monthly * PREMIUM);
/** Every ERP: set-up, hosting, back-ups, maintenance and SLA. */
const ERP_BASE: Amount = [1000, 99];
export const ERP_MODULES: Record<string, { base: Amount; parts: (Amount | typeof SHARED)[] }> = {
  crm: { base: [1500, 10], parts: [[750, 10], [955, 8], [655, 8], [850, 8], [1200, 8], [650, 6]] },
  quotes: { base: [2500, 10], parts: [SHARED, [655, 8], [1000, 10], [650, 10], [455, 8], SHARED] },
  webshop: { base: [3500, 10], parts: [SHARED, SHARED, [485, 6], [755, 8], [655, 8], [450, 6]] },
  dealers: { base: [4500, 10], parts: [[755, 8], [1000, 10], [1250, 10], [650, 10], [955, 10]] },
  articles: { base: [2500, 10], parts: [[1220, 10], [750, 10], [455, 10], [455, 10], [550, 10]] },
  documents: { base: [2500, 10], parts: [SHARED, [1355, 12], [975, 12], [955, 12], [955, 12], SHARED, [655, 10], [855, 8]] },
  // From here on Tom still has to fill in the sheet: the earlier one-off prices, no monthly amount yet.
  drawings: { base: [4800, 0], parts: [[1368, 0], SHARED, SHARED, SHARED, SHARED, [1368, 0]] },
  purchasing: { base: [3000, 0], parts: [[456, 0], [456, 0], [456, 0], [1368, 0], [456, 0], [3250, 0]] },
  stock: { base: [3000, 0], parts: [[456, 0], [456, 0], [456, 0], [1368, 0], [456, 0], [456, 0], [456, 0]] },
  production: { base: [4800, 0], parts: [[456, 0], [1368, 0], [1368, 0], [456, 0], [456, 0], [456, 0], [456, 0]] },
  planning: { base: [4800, 0], parts: [[456, 0], [456, 0], [456, 0], [1368, 0], [456, 0], [456, 0], [456, 0]] },
  delivery: { base: [3000, 0], parts: [[1368, 0], [1368, 0], [456, 0], [456, 0], [1368, 0], [456, 0], [456, 0]] },
  installation: { base: [4800, 0], parts: [[1368, 0], [456, 0], [456, 0], [456, 0], [456, 0], [456, 0]] },
  service: { base: [3000, 0], parts: [[456, 0], [456, 0], [456, 0], [456, 0], [456, 0]] },
  portal: { base: [3000, 0], parts: [[456, 0], [456, 0], [456, 0], [456, 0], [456, 0], [456, 0]] },
  quality: { base: [3000, 0], parts: [[456, 0], [456, 0], [1368, 0], [1368, 0], [456, 0], [456, 0], [456, 0]] },
  time: { base: [3000, 0], parts: [[456, 0], [456, 0], [1368, 0], [456, 0], [456, 0], [456, 0], [1368, 0]] },
  // One fixed price: runs on an existing invoicing package.
  invoicing: { base: [4500, 0], parts: [] },
  // Quoted separately (onRequest in erpBuilder.ts).
  reporting: { base: [0, 0], parts: [] },
};

/** The price of a part that the configurator has too: the same with fixed and with free sizes. */
export function sharedAmount(key: SharedPart, size: 'fixed' | 'free'): Amount {
  const free = size === 'free';
  if (key === 'logic') return [PRICE_LOGIC * (free ? FREE_FACTOR : 1), MONTHLY_PRICE_LOGIC];
  if (key === 'language') return [LANGUAGE, 0];
  if (key === 'integration') return [INTEGRATION, MONTHLY_INTEGRATION];
  return [PARTS[key].price * (free && PARTS[key].scaled ? FREE_FACTOR : 1), PARTS[key].monthly[free ? 1 : 0]];
}

/** Everything chosen; the configurator in it is priced exactly as on its own page. Parts the
 * visitor typed are not in it: those are analysed first, price on request. Null with nothing chosen. */
export function erpPrice(e: ErpEstimate): { once: number; monthly: number } | null {
  const chosen = Object.entries(e.modules).filter(([id]) => id === 'configurator' || ERP_MODULES[id]);
  if (!chosen.length) return null;
  const conf = e.modules.configurator ? e.conf : null;
  const amounts: Amount[] = [ERP_BASE];
  for (const [id, m] of chosen) {
    amounts.push(id === 'configurator' ? [confPrice(e.conf), confMonthly(e.conf)] : ERP_MODULES[id].base);
    const inConf = partsInConfigurator(id, conf);
    for (const i of new Set(m.parts)) {
      if (inConf.includes(i)) continue;
      const shared = SHARED_PARTS[id]?.[i];
      const amount = shared ? sharedAmount(shared, conf?.size ?? 'fixed') : ERP_MODULES[id]?.parts[i];
      if (amount) amounts.push(amount);
    }
  }
  return { once: amounts.reduce((n, a) => n + a[0], 0), monthly: amounts.reduce((n, a) => n + a[1], 0) };
}
