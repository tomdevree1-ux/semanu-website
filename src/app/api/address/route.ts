import { readJson } from '@/lib/security/read-json';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { placesOf } from '@/lib/address/places';
import { streetsLike } from '@/lib/address/streets';
import { clientIp } from '@/lib/security/client-ip';
import { hitRateLimit } from '@/lib/security/memory-ratelimit';

export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'no-store' };

const schema = z.object({
  country: z.string().regex(/^[A-Z]{2}$/),
  postcode: z.string().trim().max(12).default(''),
  city: z.string().trim().max(80).default(''),
  /** Asks for street suggestions; without it the answer is the places of the postcode. */
  street: z.string().trim().max(80).optional(),
  locale: z.string().max(5).default('nl'),
});

/** POST /api/address: help while typing an address. POST, so no address ends up in a log. */
export async function POST(req: NextRequest) {
  if (!hitRateLimit(`address:${clientIp(req)}`, 120, 60)) return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers });
  const parsed = schema.safeParse(await readJson(req));
  if (!parsed.success) return NextResponse.json({ error: 'validation' }, { status: 422, headers });
  const { country, postcode, city, street, locale } = parsed.data;
  if (street === undefined) return NextResponse.json({ places: placesOf(country, postcode, locale) }, { headers });
  return NextResponse.json({ streets: await streetsLike(country, street, postcode, city) }, { headers });
}
