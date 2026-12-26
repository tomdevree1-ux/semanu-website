import 'server-only';
import { localNumber, type Currency } from './markets';
import { confLines, erpLines, premiumMonthly, sumLines, type PriceLine } from './priceList';
import type { EstimateRequest } from './request';

/**
 * The same price as amountsIn(), split in its lines. In another currency only the total is
 * rounded to a neat amount; the lines share it, the first one takes the difference.
 */
export async function breakdownIn(r: EstimateRequest, currency: Currency): Promise<{ lines: PriceLine[]; once: number; monthly: number }> {
  const lines = r.kind === 'erp' ? erpLines(r) : confLines(r.conf);
  if (!lines.length) return { lines, once: 0, monthly: 0 };
  const sum = sumLines(lines);
  if (r.kind === 'erp' && r.premium) {
    lines.push({ family: 'premium', key: 'premium', once: 0, monthly: premiumMonthly(sum.monthly) - sum.monthly });
    sum.monthly = premiumMonthly(sum.monthly);
  }
  const total = { once: await localNumber(sum.once, currency, 10), monthly: await localNumber(sum.monthly, currency, 1) };
  if (currency !== 'EUR') {
    for (const k of ['once', 'monthly'] as const) {
      const rate = sum[k] ? total[k] / sum[k] : 1;
      for (const l of lines) l[k] = Math.round(l[k] * rate);
      lines[0][k] += total[k] - lines.reduce((n, l) => n + l[k], 0);
    }
  }
  return { lines, ...total };
}
