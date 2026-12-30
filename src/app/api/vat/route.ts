import { readJson } from '@/lib/security/read-json';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { lookupVat } from '@/lib/vat/vies';
import { clientIp } from '@/lib/security/client-ip';
import { hitRateLimit } from '@/lib/security/memory-ratelimit';

export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'no-store' };

/** POST /api/vat: company and address of a VAT number, for the quote form. */
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!hitRateLimit(`vat:${ip}`, 10, 60) || !hitRateLimit(`vat-day:${ip}`, 60, 86_400)) return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers });
  const parsed = z.object({ vat: z.string().trim().min(4).max(24) }).safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ error: 'validation' }, { status: 422, headers });
  return NextResponse.json(await lookupVat(parsed.data.vat), { headers });
}
