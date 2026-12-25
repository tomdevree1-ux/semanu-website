import 'server-only';
import type { ConfPart } from '@/content/configuratorBuilder';
import type { ConfEstimate, ErpEstimate } from './request';

// The price list of the ERP builder and the 3D configurator builder, in euro
// excluding VAT. Server only (Tom, 25 December 2026): never import this from a
// component, the browser only gets the total from /api/estimate.

// ── 3D configurator ─────────────────────────────────────────────────────────
/** Free sizes make the work behind a price, a list or a drawing three times as big. */
const FREE_FACTOR = 3;
const BASE = 750;
const PRICE_LOGIC = 750; // scaled
const EXTRA_MODEL = 250; // within a family
const EXTRA_FAMILY = 2500; // its first model included
const LANGUAGE = 460;
const INTEGRATION = 1500;

type Rate = { price: number; scaled?: boolean; monthly: [fixed: number, free: number] };
const PARTS: Record<ConfPart, Rate> = {
  quote: { price: 460, scaled: true, monthly: [25, 50] },
  bom: { price: 950, scaled: true, monthly: [25, 50] },
  cutlist: { price: 950, scaled: true, monthly: [25, 50] },
  drawing: { price: 950, scaled: true, monthly: [25, 50] },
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

/** One-off price. Making 3D models is not in it: that is on request. */
export function confPrice(c: ConfEstimate): number {
  const f = c.size === 'free' ? FREE_FACTOR : 1;
  const families = Math.min(c.families, c.products);
  const parts = c.parts.reduce((n, id) => n + PARTS[id].price * (PARTS[id].scaled ? f : 1), 0);
  return BASE + PRICE_LOGIC * f + (families - 1) * EXTRA_FAMILY + (c.products - families) * EXTRA_MODEL + parts + c.languages * LANGUAGE + c.integrations * INTEGRATION;
}

/** Hosting, maintenance and SLA by SEMANU, per month. */
export function confMonthly(c: ConfEstimate): number {
  const i = c.size === 'free' ? 1 : 0;
  const parts = c.parts.reduce((n, id) => n + PARTS[id].monthly[i], 0);
  const dealers = c.parts.includes('dealers') ? MONTHLY_DEALERS + Math.max(0, c.dealers - DEALERS_INCLUDED) * MONTHLY_EXTRA_DEALER : 0;
  return MONTHLY_BASE + MONTHLY_PRICE_LOGIC + parts + dealers + c.integrations * MONTHLY_INTEGRATION;
}

// ── ERP ─────────────────────────────────────────────────────────────────────
// A module has a base price (medium or heavy) and every part adds to it. The
// visitor sees one amount, the estimate plus a margin (the top of the range).
// Parts go by position, so the amounts hold in every language. The configurator
// module has the price list above, without the margin.
const MODULE_MEDIUM = 2500;
const MODULE_HEAVY = 4000;
const HEAVY_MODULES = ['quotes', 'webshop', 'dealers', 'drawings', 'production', 'planning', 'installation'];
const PART = 380; // about 4 hours
const PART_HEAVY = 1140; // about 12 hours: integrations, scanning, generated drawings
const HEAVY_PARTS: Record<string, number[]> = {
  crm: [1],
  quotes: [0, 3],
  webshop: [0, 1],
  dealers: [1, 2],
  articles: [1],
  documents: [1, 5],
  drawings: [0, 1, 2, 3, 4, 5, 7],
  purchasing: [1, 4],
  stock: [3],
  production: [1, 2],
  planning: [2],
  delivery: [0, 1, 4],
  installation: [0, 5],
  service: [4],
  quality: [2, 3],
  time: [2, 6],
  invoicing: [1, 2, 4, 5],
  reporting: [2, 4],
};
const MARGIN = 1.2;

/** Hosting, maintenance and SLA by SEMANU, per month. */
export const ERP_MONTHLY = 195;

/** Rounded to 100; null with nothing chosen. */
export function erpPrice(e: ErpEstimate): number | null {
  let total = 0;
  let own = 0;
  for (const [id, m] of Object.entries(e.modules)) {
    if (id === 'configurator') own = confPrice(e.conf);
    else total += HEAVY_MODULES.includes(id) ? MODULE_HEAVY : MODULE_MEDIUM;
    for (const i of new Set(m.parts)) total += HEAVY_PARTS[id]?.includes(i) ? PART_HEAVY : PART;
    total += m.own * PART;
  }
  return total || own ? Math.round((total * MARGIN + own) / 100) * 100 : null;
}
