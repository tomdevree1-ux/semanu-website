import 'server-only';
import { env } from '@/lib/env';
import { clientIp } from '@/lib/security/client-ip';
import { currencyOf, localAmount, localNumber, marketOf, MARKET_CODES, type Currency, type Market } from './markets';
import { confMonthly, confPrice, erpPrice, premiumMonthly } from './priceList';
import type { Estimate, EstimateRequest } from './request';

function euros(r: EstimateRequest): { once: number; monthly: number } | null {
  if (r.kind === 'configurator') return { once: confPrice(r.conf), monthly: confMonthly(r.conf) };
  return erpPrice(r);
}

/** Rough range of the amount in euro: enough to see at which prices visitors stop. */
export function priceBand(euro: number): string {
  const edges = [10, 20, 35, 50, 75, 100];
  const at = edges.findIndex((k) => euro < k * 1000);
  return at < 0 ? '100k+' : `${at ? edges[at - 1] : 0}-${edges[at]}k`;
}

/** Market of a request. On staging ?land=CH on the page shows another country. */
export function requestMarket(req: Pick<Request, 'headers'>): Market | null {
  if (!env.isProduction) {
    const asked = /[?&]land=([a-z]{2})(?:&|$|#)/i.exec(req.headers.get('referer') ?? '')?.[1]?.toUpperCase();
    if (asked) return (MARKET_CODES as string[]).includes(asked) ? (asked as Market) : null;
  }
  return marketOf(clientIp(req));
}

export async function estimate(r: EstimateRequest, market: Market | null, locale: string): Promise<Estimate | null> {
  const e = euros(r);
  if (!e) return null;
  const currency = currencyOf(market);
  const show = async (a: { once: number; monthly: number }) => ({
    once: await localAmount(a.once, currency, 10, locale),
    monthly: await localAmount(a.monthly, currency, 1, locale),
  });
  const band = priceBand(e.once);
  if (r.kind !== 'erp') return { band, ...(await show(e)) };
  const total = { band, ...(await show(e)), premium: await localAmount(premiumMonthly(e.monthly, 'erp'), currency, 1, locale) };
  return r.modules.configurator ? { ...total, conf: await show({ once: confPrice(r.conf), monthly: confMonthly(r.conf) }) } : total;
}

/** The amounts of a quote: exactly what the calculator shows for the same choices. */
export async function amountsIn(r: EstimateRequest, currency: Currency): Promise<{ once: number; monthly: number } | null> {
  const e = euros(r);
  if (!e) return null;
  const monthly = r.premium ? premiumMonthly(e.monthly, r.kind) : e.monthly;
  return { once: await localNumber(e.once, currency, 10), monthly: await localNumber(monthly, currency, 1) };
}

/** Lines for the lead card in OPS: what the visitor saw and the price in euro. */
export async function estimateNote(r: EstimateRequest, market: Market | null): Promise<string> {
  const [shown, base] = await Promise.all([estimate(r, market, 'nl'), estimate(r, null, 'nl')]);
  if (!shown || !base) return '';
  const both = (k: 'once' | 'monthly' | 'premium') => (market ? `${shown[k]} (${base[k]})` : base[k]);
  const premium = r.kind === 'erp' && !!r.premium;
  const level = r.kind !== 'erp' ? '' : premium ? ' Premium' : ' Essential';
  return [`Getoonde richtprijs: ${both('once')} exclusief btw`, r.hosted && `Hosting en SLA${level} via SEMANU: ${both(premium ? 'premium' : 'monthly')} per maand`, market && `Land van de bezoeker: ${market}`].filter(Boolean).join('\n');
}
