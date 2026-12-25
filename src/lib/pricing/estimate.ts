import 'server-only';
import { env } from '@/lib/env';
import { clientIp } from '@/lib/security/client-ip';
import { currencyOf, localAmount, marketOf, MARKET_CODES, type Market } from './markets';
import { confMonthly, confPrice, erpPrice, ERP_MONTHLY } from './priceList';
import type { Estimate, EstimateRequest } from './request';

function euros(r: EstimateRequest): { once: number; monthly: number } | null {
  if (r.kind === 'configurator') return { once: confPrice(r.conf), monthly: confMonthly(r.conf) };
  const once = erpPrice(r);
  return once === null ? null : { once, monthly: ERP_MONTHLY };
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
  return {
    once: await localAmount(e.once, currency, r.kind === 'erp' ? 100 : 10, locale),
    monthly: await localAmount(e.monthly, currency, 1, locale),
  };
}

/** Lines for the lead card in OPS: what the visitor saw and the price in euro. */
export async function estimateNote(r: EstimateRequest, market: Market | null): Promise<string> {
  const [shown, base] = await Promise.all([estimate(r, market, 'nl'), estimate(r, null, 'nl')]);
  if (!shown || !base) return '';
  const both = (k: keyof Estimate) => (market ? `${shown[k]} (${base[k]})` : base[k]);
  return [`Getoonde richtprijs: ${both('once')} exclusief btw`, r.hosted && `Hosting en SLA via SEMANU: ${both('monthly')} per maand`, market && `Land van de bezoeker: ${market}`].filter(Boolean).join('\n');
}
