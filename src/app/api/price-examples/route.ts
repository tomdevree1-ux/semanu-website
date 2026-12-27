import { NextResponse, type NextRequest } from 'next/server';
import { estimate, requestMarket } from '@/lib/pricing/estimate';
import { confRequest } from '@/lib/pricing/request';
import { PRICE_EXAMPLES } from '@/content/priceExamples';

export const runtime = 'nodejs';

/** GET /api/price-examples?locale=de: the examples on the page in the currency of the visitor; null where that is the euro. */
export async function GET(req: NextRequest) {
  const market = requestMarket(req);
  const locale = req.nextUrl.searchParams.get('locale') ?? 'en';
  const prices = market ? await Promise.all(PRICE_EXAMPLES.map((conf) => estimate(confRequest(conf)!, market, locale))) : null;
  return NextResponse.json({ prices }, { headers: { 'Cache-Control': 'private, no-store' } });
}
