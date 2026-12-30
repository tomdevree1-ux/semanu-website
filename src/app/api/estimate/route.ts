import { readJson } from '@/lib/security/read-json';
import { NextResponse, type NextRequest } from 'next/server';
import { estimate, requestMarket } from '@/lib/pricing/estimate';
import { estimateSchema } from '@/lib/pricing/request';
import { clientIp } from '@/lib/security/client-ip';
import { hitRateLimit } from '@/lib/security/memory-ratelimit';

export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'no-store' };

/**
 * POST /api/estimate: the indicative price for the choices in the ERP and the
 * configurator builder. The price list stays on the server; the answer holds
 * only finished amounts in the currency of the visitor's country. The limits
 * leave room for a visitor who tries everything, not for a script that maps the list.
 */
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!hitRateLimit(`estimate:${ip}`, 90, 60) || !hitRateLimit(`estimate-day:${ip}`, 600, 86_400)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers });
  }
  const body = (await readJson(req)) as { locale?: unknown; choices?: unknown } | null;
  const parsed = estimateSchema.safeParse(body?.choices);
  if (!parsed.success) return NextResponse.json({ error: 'validation' }, { status: 422, headers });
  const result = await estimate(parsed.data, requestMarket(req), typeof body?.locale === 'string' ? body.locale : 'en');
  return NextResponse.json(result ?? { error: 'empty' }, { status: result ? 200 : 422, headers });
}
