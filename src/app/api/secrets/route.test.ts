// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/secrets/route';
import { resetRateLimits } from '@/lib/security/memory-ratelimit';

const SECRET = 'f'.repeat(64);
type Sent = { url: string; headers: Record<string, string>; body: Record<string, unknown> };
let sent: Sent[];
let upstream: { status: number; body: unknown };

function post(body: unknown, headers: Record<string, string> = { 'X-Real-IP': '203.0.113.9' }) {
  return POST(new NextRequest('http://localhost/api/secrets', {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }));
}

beforeEach(() => {
  resetRateLimits();
  sent = [];
  upstream = { status: 200, body: { ok: true, id: 'x', session: 'y' } };
  process.env.SEMANU_SUPABASE_ANON_KEY = 'anon-test';
  process.env.SEMANU_EU_FORWARD_SECRET = SECRET;
  delete process.env.TURNSTILE_SECRET_KEY;
  vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
    if (String(url).includes('turnstile')) return new Response(JSON.stringify({ success: false }));
    sent.push({ url: String(url), headers: init.headers as Record<string, string>, body: JSON.parse(String(init.body)) });
    return new Response(JSON.stringify(upstream.body), { status: upstream.status });
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.SEMANU_EU_FORWARD_SECRET;
  delete process.env.SEMANU_SUPABASE_ANON_KEY;
  delete process.env.TURNSTILE_SECRET_KEY;
});

describe('/api/secrets', () => {
  it('forwards a known action to secret-share with the shared secret and the visitor IP', async () => {
    const res = await post({ action: 'start', sender: 'a@firma.be', recipient: 'tom@semanu.eu', lang: 'nl', turnstileToken: 't' });
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toMatch(/\/functions\/v1\/secret-share$/);
    expect(sent[0].headers['X-Forward-Secret']).toBe(SECRET);
    expect(sent[0].headers['X-Visitor-IP']).toBe('203.0.113.9');
    expect(sent[0].body).toEqual({ action: 'start', sender: 'a@firma.be', recipient: 'tom@semanu.eu', lang: 'nl' });
  });

  it('drops fields that do not belong to the action', async () => {
    await post({ action: 'open', id: 'i', access: 'a', code: '123456', check: 'c', sender: 'x', ciphertext: 'zzz' });
    expect(sent[0].body).toEqual({ action: 'open', id: 'i', access: 'a', code: '123456', check: 'c' });
  });

  it('refuses unknown actions, bad JSON and oversized bodies without forwarding', async () => {
    expect((await post({ action: 'delete_all' })).status).toBe(400);
    expect((await post('{nope')).status).toBe(400);
    expect((await post({ action: 'create', ciphertext: 'a'.repeat(50_000) })).status).toBe(413);
    expect(sent).toHaveLength(0);
  });

  it('checks Turnstile on start when a secret is configured', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'ts-secret';
    const res = await post({ action: 'start', sender: 'a@firma.be', recipient: 'tom@semanu.eu', turnstileToken: 'bad' });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ ok: false, error: 'captcha' });
    expect(sent).toHaveLength(0);
    // other actions do not need Turnstile
    expect((await post({ action: 'peek', id: 'i', access: 'a' })).status).toBe(200);
  });

  it('passes the upstream status and body through', async () => {
    upstream = { status: 422, body: { ok: false, error: 'bad_code', left: 3 } };
    const res = await post({ action: 'create', id: 'i', session: 's', code: '000000' });
    expect(res.status).toBe(422);
    expect(await res.json()).toEqual({ ok: false, error: 'bad_code', left: 3 });
  });

  it('limits start to 10 per IP per hour', async () => {
    for (let i = 0; i < 10; i++) await post({ action: 'start', sender: 'a@firma.be', recipient: 'tom@semanu.eu' });
    expect((await post({ action: 'start', sender: 'a@firma.be', recipient: 'tom@semanu.eu' })).status).toBe(429);
    expect((await post({ action: 'peek', id: 'i', access: 'a' })).status).toBe(200);
  });

  it('fails cleanly without the forward secret', async () => {
    delete process.env.SEMANU_EU_FORWARD_SECRET;
    const res = await post({ action: 'peek', id: 'i', access: 'a' });
    expect(res.status).toBe(503);
    expect(sent).toHaveLength(0);
  });
});
