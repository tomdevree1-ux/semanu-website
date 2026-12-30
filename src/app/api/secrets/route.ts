import { readText } from '@/lib/security/read-json';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyTurnstile } from '@/lib/security/turnstile';
import { clientIp } from '@/lib/security/client-ip';
import { hitRateLimit } from '@/lib/security/memory-ratelimit';
import { forwardToSecretShare, isSecretAction, pickFields } from '@/lib/secrets/forward';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY = 40_000; // ciphertext of 10 000 characters plus fields
const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

/**
 * POST /api/secrets: the browser of www.semanu.eu/secrets talks only to this
 * route. It checks size, action and a per IP limit, verifies Cloudflare
 * Turnstile on "start" (the only step that mails an address typed by the
 * visitor), and forwards to the SEMANU edge function secret-share. Nothing is
 * stored or logged here; the request body holds only ciphertext.
 */
export async function POST(req: NextRequest) {
  const raw = await readText(req, MAX_BODY);
  if (!raw) return NextResponse.json({ ok: false, error: 'generic' }, { status: 413, headers: NO_STORE });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: 'generic' }, { status: 400, headers: NO_STORE });
  }
  if (!body || typeof body !== 'object' || !isSecretAction(body.action)) {
    return NextResponse.json({ ok: false, error: 'generic' }, { status: 400, headers: NO_STORE });
  }
  const action = body.action;
  const ip = clientIp(req);
  if (!hitRateLimit(`secrets:${ip}`, 60, 3600) || (action === 'start' && !hitRateLimit(`secrets-start:${ip}`, 10, 3600))) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: NO_STORE });
  }
  if (action === 'start' && !(await verifyTurnstile(String(body.turnstileToken ?? ''), ip))) {
    return NextResponse.json({ ok: false, error: 'captcha' }, { status: 400, headers: NO_STORE });
  }
  const { status, data } = await forwardToSecretShare(pickFields(action, body), ip === 'unknown' ? undefined : ip);
  return NextResponse.json(data, { status, headers: NO_STORE });
}
