import { NextResponse, type NextRequest } from 'next/server';
import { requestMarket } from '@/lib/pricing/estimate';
import { currencyOf, demoRate, numberLocale } from '@/lib/pricing/markets';

export const runtime = 'nodejs';

/** GET /api/demo-currency: currency for the fictional prices in the demo configurators. */
export async function GET(req: NextRequest) {
  const currency = currencyOf(requestMarket(req));
  return NextResponse.json({ currency, fx: await demoRate(currency), numbers: numberLocale(currency) }, { headers: { 'Cache-Control': 'private, no-store' } });
}
