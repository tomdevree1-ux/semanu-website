import { readJson } from '@/lib/security/read-json';
import { timingSafeEqual } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { placesOf } from '@/lib/address/places';
import { streetsLike } from '@/lib/address/streets';
import { env } from '@/lib/env';
import { CURRENCIES } from '@/lib/pricing/markets';
import { inCurrency, makeOrder, makeQuote, priceWithLevels, quoteCatalog } from '@/lib/quote/engine';
import { quoteInputSchema } from '@/lib/quote/input';
import { lookupVat } from '@/lib/vat/vies';

export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'no-store' };
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const schema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('catalog') }),
  z.object({ action: z.literal('price'), input: quoteInputSchema }),
  z.object({ action: z.literal('make'), input: quoteInputSchema, meta: z.object({ number: z.string().max(20), version: z.number().int().min(1).max(999), issued: day, validUntil: day }) }),
  z.object({ action: z.literal('order'), input: quoteInputSchema, meta: z.object({ number: z.string().max(20), issued: day }) }),
  z.object({ action: z.literal('convert'), currency: z.string().refine((c) => (CURRENCIES as string[]).includes(c)), amounts: z.array(z.number().min(0).max(10_000_000)).max(100), step: z.union([z.literal(1), z.literal(5)]).default(1) }),
  z.object({ action: z.literal('vat'), vat: z.string().trim().min(4).max(24) }),
  z.object({ action: z.literal('address'), country: z.string().regex(/^[A-Z]{2}$/), postcode: z.string().max(12).default(''), city: z.string().max(80).default(''), street: z.string().max(80).optional() }),
]);

/** The secret SEMANU OPS and this site already share for the contact form. */
function trusted(req: NextRequest): boolean {
  const expected = Buffer.from(env.semanuEuForwardSecret);
  const given = Buffer.from(req.headers.get('x-engine-secret') ?? '');
  return expected.length >= 16 && given.length === expected.length && timingSafeEqual(given, expected);
}

/** POST /api/quote-engine: only for the edge functions of SEMANU OPS. */
export async function POST(req: NextRequest) {
  if (!trusted(req)) return NextResponse.json({ error: 'not_found' }, { status: 404, headers });
  const parsed = schema.safeParse(await readJson(req, 512_000));
  if (!parsed.success) return NextResponse.json({ error: 'validation', issues: parsed.error.flatten() }, { status: 422, headers });
  const body = parsed.data;
  if (body.action === 'catalog') return NextResponse.json(quoteCatalog(), { headers });
  if (body.action === 'convert') return NextResponse.json({ amounts: await inCurrency(body.amounts, body.currency, body.step) }, { headers });
  if (body.action === 'vat') return NextResponse.json(await lookupVat(body.vat), { headers });
  if (body.action === 'address') {
    const { country, postcode, city, street } = body;
    return NextResponse.json(street === undefined ? { places: placesOf(country, postcode) } : { streets: await streetsLike(country, street, postcode, city) }, { headers });
  }
  const result = body.action === 'price' ? await priceWithLevels(body.input) : body.action === 'order' ? await makeOrder(body.input, body.meta) : await makeQuote(body.input, body.meta);
  return result ? NextResponse.json(result, { headers }) : NextResponse.json({ error: 'no_price' }, { status: 422, headers });
}
