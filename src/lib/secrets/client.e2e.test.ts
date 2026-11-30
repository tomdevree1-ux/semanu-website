// @vitest-environment node
// Runs the real browser script of /secrets in jsdom against an in-memory fake
// of the edge function: encrypt in the create page, open in the open page.
import { describe, it, expect } from 'vitest';
import { JSDOM } from 'jsdom';
import { webcrypto } from 'node:crypto';
import { renderSecretsPage } from './page';

type Row = Record<string, any>;
function fakeServer() {
  const rows = new Map<string, Row>();
  const calls: Record<string, unknown>[] = [];
  let n = 0;
  const handle = (b: Record<string, any>): [number, Record<string, unknown>] => {
    calls.push(b);
    if (b.action === 'start') { const id = `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`; rows.set(id, { status: 'awaiting', sender: b.sender, label: b.label }); return [200, { ok: true, id, session: 'S'.repeat(43) }]; }
    const r = rows.get(b.id);
    if (!r) return [404, { ok: false, error: 'not_found' }];
    if (b.action === 'create') {
      if (b.code !== '111111') return [422, { ok: false, error: 'bad_code', left: 4 }];
      Object.assign(r, { status: 'sent', ct: b.ciphertext, iv: b.iv, salt: b.kdf_salt, hasPw: b.has_password, check: b.key_check, mode: b.mode, key: b.key, attempts: 0 });
      return [200, { ok: true, link: 'x' }];
    }
    if (r.status !== 'sent') return [410, { ok: false, error: 'closed', status: r.status }];
    if (b.access !== 'A'.repeat(43)) return [404, { ok: false, error: 'not_found' }];
    if (b.action === 'peek' || b.action === 'request_code') return [200, { ok: true, sender: r.sender, label: r.label, has_password: r.hasPw, kdf_salt: r.salt }];
    if (b.action === 'open') {
      if (b.code !== '222222') return [422, { ok: false, error: 'bad_code', left: 4 }];
      if (b.check !== r.check) { r.attempts++; return [422, { ok: false, error: 'bad_key', left: 5 - r.attempts }]; }
      const out = { ok: true, ciphertext: r.ct, iv: r.iv, kdf_salt: r.salt };
      r.status = 'read'; delete r.ct;
      return [200, out];
    }
    return [400, { ok: false }];
  };
  return { rows, calls, handle };
}

async function page(view: 'create' | 'open', srv: ReturnType<typeof fakeServer>, hash = '') {
  const { html } = renderSecretsPage('nl', view, '');
  const dom = new JSDOM(html, {
    url: `https://www.semanu.eu/nl/secrets${view === 'open' ? '/open' : ''}${hash}`,
    runScripts: 'dangerously',
    beforeParse(w: any) {
      Object.defineProperty(w, 'crypto', { value: webcrypto });
      w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      w.fetch = async (_u: string, init: any) => {
        const [status, body] = srv.handle(JSON.parse(init.body));
        return { status, json: async () => body };
      };
    },
  });
  return dom.window as any;
}
const tick = async (w: any, ms = 30) => { for (let i = 0; i < ms; i++) await new Promise((r) => setTimeout(r, 5)); };
const submit = (w: any, id: string) => w.document.getElementById(id).dispatchEvent(new w.Event('submit', { cancelable: true }));
async function until(w: any, cond: () => boolean, max = 400) { for (let i = 0; i < max && !cond(); i++) await tick(w, 2); }

async function createSecret(srv: ReturnType<typeof fakeServer>, opts: { text: string; pw?: string; mode?: 'strict' | 'fast' }) {
  const w = await page('create', srv);
  const d = w.document;
  d.getElementById('sender').value = 'klant@firma.be';
  d.getElementById('recipient').value = 'tom@semanu.eu';
  d.getElementById('label').value = 'WordPress';
  d.getElementById('secret').value = opts.text;
  if (opts.pw) { d.getElementById('use_pw').checked = true; d.getElementById('pw').value = opts.pw; d.getElementById('pw2').value = opts.pw; }
  if (opts.mode === 'fast') d.querySelector('input[value=fast]').checked = true;
  submit(w, 'f1');
  await until(w, () => !d.getElementById('step2').hidden);
  expect(d.getElementById('secret').value).toBe(''); // plaintext cleared after encrypting
  d.getElementById('code1').value = '111111';
  submit(w, 'f2');
  await until(w, () => !d.getElementById('step3').hidden);
  const id = [...srv.rows.keys()].pop()!;
  return { w, id, key: d.getElementById('keyOut').value as string };
}

async function openSecret(srv: ReturnType<typeof fakeServer>, hash: string, fill: { key?: string; pw?: string }) {
  const w = await page('open', srv, hash);
  const d = w.document;
  expect(w.location.hash).toBe(''); // the fragment is removed from the address bar
  await until(w, () => !d.getElementById('card').hidden || !d.getElementById('state').hidden);
  submit(w, 'fr');
  await until(w, () => !d.getElementById('codebox').hidden);
  d.getElementById('code2').value = '222222';
  if (fill.key) d.getElementById('key').value = fill.key;
  if (fill.pw !== undefined) d.getElementById('pw').value = fill.pw;
  submit(w, 'fo');
  await until(w, () => !d.getElementById('reveal').hidden || d.getElementById('err3').textContent !== '', 1500);
  return { w, d };
}

describe('secrets client end to end', () => {
  it('strict mode: the server never sees the key, the recipient opens it once with the key', async () => {
    const srv = fakeServer();
    const text = 'admin / Sup3r$geheim ✓ ünïcödé';
    const { id, key } = await createSecret(srv, { text });
    expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(JSON.stringify(srv.calls)).not.toContain(key);
    expect(JSON.stringify(srv.calls)).not.toContain('Sup3r');
    const A = 'A'.repeat(43);
    const { d } = await openSecret(srv, `#s=${id}.${A}`, { key });
    expect(d.getElementById('plain').value).toBe(text);
    expect(srv.rows.get(id)!.status).toBe('read');
    // second open: closed
    const again = await page('open', srv, `#s=${id}.${A}`);
    await until(again, () => !again.document.getElementById('state').hidden);
    expect(again.document.getElementById('state').textContent).toMatch(/al geopend/);
  }, 20000);

  it('a wrong password is refused without destroying the secret', async () => {
    const srv = fakeServer();
    const { id, key } = await createSecret(srv, { text: 'met wachtwoord', pw: 'correct horse' });
    const A = 'A'.repeat(43);
    const bad = await openSecret(srv, `#s=${id}.${A}.${key}`, { pw: 'wrong pass' });
    expect(bad.d.getElementById('err3').textContent).toMatch(/klopt niet/);
    expect(srv.rows.get(id)!.status).toBe('sent');
    const good = await openSecret(srv, `#s=${id}.${A}.${key}`, { pw: 'correct horse' });
    expect(good.d.getElementById('plain').value).toBe('met wachtwoord');
  }, 30000);

  it('fast mode sends the key along for the mail and still decrypts', async () => {
    const srv = fakeServer();
    const { id } = await createSecret(srv, { text: 'snel', mode: 'fast' });
    const key = srv.rows.get(id)!.key;
    expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/);
    const { d } = await openSecret(srv, `#s=${id}.${'A'.repeat(43)}.${key}`, {});
    expect(d.getElementById('plain').value).toBe('snel');
  }, 20000);

  it('rejects a broken link without calling the server', async () => {
    const srv = fakeServer();
    const w = await page('open', srv, '#s=nonsense');
    await tick(w);
    expect(w.document.getElementById('state').textContent).toMatch(/niet geldig/);
    expect(srv.calls).toHaveLength(0);
  });
});
