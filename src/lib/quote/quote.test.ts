// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as engine } from '@/app/api/quote-engine/route';
import { POST as leads } from '@/app/api/leads/route';
import { CONF_PART_IDS, CONF_START } from '@/content/configuratorBuilder';
import { ERP_BUILDER_NL } from '@/content/erpBuilder';
import { ERP_QUOTE_NL, QUOTE_COPY } from '@/content/quoteCopy';
import { estimate } from '@/lib/pricing/estimate';
import { resetRates } from '@/lib/pricing/markets';
import { resetRateLimits } from '@/lib/security/memory-ratelimit';
import { customerLines, quoteContent, quoteFacts, sentence } from './content';
import { inCurrency, makeQuote, priceWithLevels, quoteAmounts } from './engine';
import { confChoices, erpChoices, QUOTE_LANGS, quoteInputSchema, toEstimate, type QuoteInput } from './input';

const SECRET = 's'.repeat(40);
const customer = { company: 'Voorbeeld NV', name: 'Jan Peeters', email: 'jan@voorbeeld.be', vat: 'BE 0123.456.789', vatStatus: 'valid', street: 'Voorbeeldstraat 1', postcode: '9000', city: 'Gent', country: 'BE' };
const conf = { ...CONF_START, size: 'fixed' as const, models: 'no' as const, parts: ['quote', 'bom'] as const, own: [{ group: 'documents' as const, text: 'Handleiding' }] };
const input = (o: Record<string, unknown> = {}): QuoteInput => quoteInputSchema.parse({ lang: 'nl', currency: 'EUR', customer, choices: { kind: 'configurator', conf, hosting: 'essential' }, ...o });
const modules = ERP_BUILDER_NL.phases.flatMap((p) => p.modules);
const fullErp = (hosting: 'essential' | 'premium' | 'self' = 'essential') => ({ kind: 'erp', modules: Object.fromEntries(modules.map((m) => [m.id, { parts: m.parts.map((_, i) => i), own: [] as string[] }])), conf: { ...conf, own: [] }, hosting });
const meta = { number: '2026-001', version: 1, issued: '2026-12-26', validUntil: '2027-01-25' };
const pages = (pdf: string) => (Buffer.from(pdf, 'base64').toString('latin1').match(/\/Type \/Page\b(?!s)/g) ?? []).length;

beforeEach(() => {
  resetRateLimits();
  resetRates();
  process.env.SEMANU_EU_FORWARD_SECRET = SECRET;
  process.env.SEMANU_SUPABASE_ANON_KEY = 'anon';
  vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('no network'); }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.SEMANU_EU_FORWARD_SECRET;
  delete process.env.SEMANU_SUPABASE_ANON_KEY;
});

describe('amounts', () => {
  it.each(['EUR', 'CHF'] as const)('are those of the calculator in %s', async (currency) => {
    for (const choices of [input().choices, input({ choices: fullErp() }).choices, input({ choices: fullErp('premium') }).choices]) {
      const made = (await makeQuote(input({ currency, choices }), meta))!;
      const shown = (await estimate(toEstimate(choices)!, currency === 'CHF' ? 'CH' : null, 'nl'))!;
      const plain = (s: string) => s.replace(/\s/g, '');
      expect(plain(made.text.once)).toBe(plain(shown.once));
      expect(plain(made.text.monthly)).toBe(plain((choices.hosting === 'premium' && shown.premium) || shown.monthly));
    }
  });
  it('Premium of a configurator is a quarter more per month', async () => {
    const of = async (hosting: string) => (await quoteAmounts(input({ choices: { kind: 'configurator', conf, hosting } })))!.amounts;
    const [essential, premium] = [await of('essential'), await of('premium')];
    expect(premium).toEqual({ once: essential.once, monthly: Math.round(essential.monthly * 1.25) });
    // The wizard in OPS shows both, also when the client hosts it or the amount is set by hand.
    for (const extra of [{}, { monthly: 5 }]) {
      const r = await priceWithLevels(input({ choices: { kind: 'configurator', conf, hosting: 'self' }, ...extra }));
      expect(r).toMatchObject({ levels: { essential: essential.monthly, premium: premium.monthly } });
    }
  });
  it('the hourly rate comes from OPS: without one the documents do not name it', async () => {
    expect(quoteFacts(input({ doc: 'offer' }), { once: '', monthly: '' }).join()).not.toContain('Meerwerk');
    expect(quoteFacts(input({ doc: 'offer', terms: { hourly: 100 } }), { once: '', monthly: '' })).toContain('Meerwerk: 100 per uur');
    expect(await inCurrency([95], 'AUD', 5)).toEqual([165]);
    expect(await inCurrency([95], 'CHF', 5)).toEqual([100]);
    expect(await inCurrency([95], 'EUR', 5)).toEqual([95]);
  });
  it('set by hand win, the calculated ones stay known', async () => {
    const r = (await quoteAmounts(input({ once: 9000, monthly: 0 })))!;
    expect(r.amounts).toEqual({ once: 9000, monthly: 0 });
    expect(r.calculated.once).toBeGreaterThan(0);
  });
  it('no monthly amount for who hosts himself', async () => {
    expect((await quoteAmounts(input({ choices: { kind: 'configurator', conf, hosting: 'self' } })))!.amounts.monthly).toBe(0);
  });
});

describe('VAT', () => {
  it.each(QUOTE_LANGS)('the quote says that amounts exclude it, at the total and at the end, in %s', (lang) => {
    const word = { nl: 'xclusief btw', en: 'xcluding VAT', de: 'exkl. MwSt.', fr: 'ors TVA', es: 'IVA no incluido' }[lang].toLowerCase();
    const c = QUOTE_COPY[lang];
    for (const text of [c.totalText, c.onRequestTotal, c.indicative]) expect(text.toLowerCase()).toContain(word);
    expect(ERP_QUOTE_NL.totalText).toContain('Exclusief btw');
  });
});

describe('content', () => {
  it('lists what has no price yet, migration always for an ERP', () => {
    expect(quoteContent(input()).onRequest.map((r) => r.name)).toEqual([QUOTE_COPY.nl.models, 'Handleiding']);
    const erp = quoteContent(input({ choices: fullErp() })).onRequest.map((r) => r.name);
    expect(erp).toContain('Rapportage');
    expect(erp.at(-1)).toBe(ERP_QUOTE_NL.migration);
  });
  it('never shows a price per part', async () => {
    const { html, facts } = (await makeQuote(input({ choices: fullErp() }), meta))!;
    expect(html.match(/€/g)).toHaveLength(2);
    expect(facts.filter((f) => f.includes('€'))).toHaveLength(2);
  });
  it('writes a list as a sentence', () => {
    expect(sentence(['Stuklijst', 'Zaaglijst', 'CAD- of CNC-bestand', 'IJking van meetmiddelen'], 'nl')).toBe('Stuklijst, zaaglijst, CAD- of CNC-bestand, ijking van meetmiddelen');
    expect(sentence(['Angebot', 'Stückliste'], 'de')).toBe('Angebot, Stückliste');
  });
  it('prints a VAT number that was found or could not be checked, not a wrong one', () => {
    const of = (vatStatus: string) => customerLines(input({ customer: { ...customer, vatStatus } }).customer).includes(customer.vat);
    expect([of('valid'), of('unchecked'), of('not_found'), of('none')]).toEqual([true, true, false, false]);
    expect(customerLines(input({ customer: { ...customer, vatStatus: 'none', street: '', postcode: '', city: '' } }).customer)).toEqual(['Jan Peeters']);
  });
  it('has facts that show every change', () => {
    const a = quoteFacts(input(), { once: '1', monthly: '2' });
    const b = quoteFacts(input({ customer: { ...customer, city: 'Aalst' }, choices: { kind: 'configurator', conf: { ...conf, parts: ['quote'] }, hosting: 'self' } }), { once: '3', monthly: '2' });
    expect(a.filter((x) => !b.includes(x)).length).toBeGreaterThanOrEqual(4);
  });
  it('has the same texts in every language', () => {
    const shape = (o: unknown): unknown => (Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o === 'string' ? (o.match(/\{\w+\}/g) ?? []).sort().join() : typeof o);
    for (const l of QUOTE_LANGS) expect(shape(QUOTE_COPY[l]), l).toEqual(shape(QUOTE_COPY.nl));
  });
});

describe('pdf and mail', () => {
  it.each(QUOTE_LANGS)('makes one in %s', async (lang) => {
    const r = (await makeQuote(input({ lang }), meta))!;
    expect(Buffer.from(r.pdf, 'base64').subarray(0, 5).toString()).toBe('%PDF-');
    expect(pages(r.pdf)).toBeGreaterThanOrEqual(3);
    expect(r.subject).toContain('2026-001');
    expect(r.filename).toMatch(/^Voorbeeld NV - .+ \S*2026-001 - SEMANU\.pdf$/);
  });
  it('holds the biggest ERP with every wish typed', async () => {
    const all = fullErp();
    for (const id of ['crm', 'stock', 'service']) all.modules[id].own = Array.from({ length: 12 }, (_, i) => `Wens ${i} ${'x'.repeat(40)}`);
    const n = pages((await makeQuote(input({ choices: all, customer: { ...customer, company: 'A'.repeat(150) } }), meta))!.pdf);
    expect(n).toBeGreaterThan(6);
    expect(n).toBeLessThan(13);
  });
  it('names a later version in the file', async () => {
    expect((await makeQuote(input(), { ...meta, version: 2 }))!.filename).toContain('2026-001 v2');
  });
  it('escapes what a visitor typed', async () => {
    const { html } = (await makeQuote(input({ customer: { ...customer, name: '<img/src=x> B' }, choices: { kind: 'configurator', conf: { ...conf, own: [{ group: 'sales', text: '<script>x</script>' }] }, hosting: 'self' } }), meta))!;
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img/src=x>');
  });
});

describe('from the calculators', () => {
  it('takes the state of both builders', () => {
    expect(confChoices(CONF_START, 'essential')).toBeNull();
    expect(confChoices({ ...CONF_START, size: 'free' }, '')).toMatchObject({ hosting: 'self' });
    expect(confChoices({ ...CONF_START, size: 'free' }, 'premium')).toMatchObject({ hosting: 'premium' });
    const crm = modules.find((m) => m.id === 'crm')!;
    expect(erpChoices(modules, { crm: [crm.parts[2], 'Beurscontacten'], configurator: [] }, CONF_START, 'premium')).toEqual({ kind: 'erp', modules: { crm: { parts: [2], own: ['Beurscontacten'] } }, conf: null, hosting: 'premium' });
  });
  it('refuses a configurator module without a configurator', () => {
    expect(quoteInputSchema.safeParse({ lang: 'nl', currency: 'EUR', customer, choices: { kind: 'erp', modules: { configurator: { parts: [], own: [] } }, conf: null, hosting: 'self' } }).success).toBe(false);
  });
});

describe('/api/quote-engine', () => {
  const ask = (body: unknown, secret?: string) => engine(new NextRequest('http://localhost/api/quote-engine', { method: 'POST', headers: secret ? { 'X-Engine-Secret': secret } : {}, body: JSON.stringify(body) }));
  it('does not exist for who has no secret', async () => {
    for (const s of [undefined, 'x', 'x'.repeat(40)]) expect((await ask({ action: 'catalog' }, s)).status).toBe(404);
    delete process.env.SEMANU_EU_FORWARD_SECRET;
    expect((await ask({ action: 'catalog' }, '')).status).toBe(404);
  });
  it('gives the wizard names and prices, only with the secret', async () => {
    expect((await ask({ action: 'catalog' }, 'x'.repeat(40))).status).toBe(404);
    const c = await (await ask({ action: 'catalog' }, SECRET)).json();
    expect(c.configurator.parts.find((p: { id: string }) => p.id === 'bom')).toMatchObject({ name: 'Stuklijst', price: [999, 25] });
    for (const m of c.erp.flatMap((p: { modules: { parts: string[]; prices: unknown[] }[] }) => p.modules)) expect(m.prices).toHaveLength(m.parts.length);
  });
  it('looks up a VAT number for OPS', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ isValid: true, name: 'V', address: 'Straat 1\n9000 Gent' }))));
    expect(await (await ask({ action: 'vat', vat: 'BE0403170701' }, SECRET)).json()).toMatchObject({ status: 'valid', city: 'Gent' });
  });
  it('makes a quote and refuses a wrong one', async () => {
    const ok = await ask({ action: 'make', input: input(), meta }, SECRET);
    expect(ok.status).toBe(200);
    expect((await ok.json()).pdf.length).toBeGreaterThan(10_000);
    expect((await ask({ action: 'make', input: { ...input(), lang: 'xx' }, meta }, SECRET)).status).toBe(422);
  });
});

describe('request on the website', () => {
  const lead = { formType: 'contact', firstname: 'Jan', lastname: 'Peeters', email: 'jan@voorbeeld.be', company: 'Voorbeeld NV', phone: '+32 3 123 45 67', message: 'x', consent: true, sourceLocale: 'fr', interests: ['3d-configurators'], quote: input().choices, vat: '0123.456.789' };
  const send = async (upstream: unknown, extra: Record<string, unknown> = {}) => {
    const calls: { url: string; body: Record<string, unknown> }[] = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url: String(url), body: init?.body ? JSON.parse(String(init.body)) : {} });
      if (String(url).includes('vies')) return new Response(JSON.stringify({ isValid: true, name: 'V', address: 'Straat 1\n9000 Gent' }));
      return new Response(JSON.stringify(upstream));
    }));
    const res = await leads(new NextRequest('http://localhost/api/leads', { method: 'POST', headers: { 'X-Real-IP': '203.0.113.7' }, body: JSON.stringify({ ...lead, ...extra }) }));
    expect(res.status).toBe(200);
    await vi.waitFor(() => expect(calls.length).toBeGreaterThan(0));
    await new Promise((r) => setTimeout(r, 30));
    return calls;
  };
  it('asks OPS for the quote in the currency of the country, with the VAT number checked on the server', async () => {
    const calls = await send({ ok: true, project_id: 'p1' });
    const q = calls.find((c) => c.url.endsWith('/indicative-quotes'))!;
    expect(q.body).toMatchObject({ action: 'site', project_id: 'p1', input: { lang: 'fr', currency: 'AUD', once: null, customer: { vatStatus: 'valid', city: 'Gent', street: 'Straat 1' } } });
  });
  it('keeps the address the visitor typed', async () => {
    const calls = await send({ ok: true, project_id: 'p1' }, { street: 'Eigen straat 2', postalCode: '2000', city: 'Antwerpen', country: 'BE' });
    expect(calls.at(-1)!.body).toMatchObject({ input: { customer: { street: 'Eigen straat 2', city: 'Antwerpen' } } });
    expect(String(calls[0].body.message)).toContain('Adres: Eigen straat 2, 2000 Antwerpen, BE');
  });
  it('sends none for spam in quarantine or a plain contact form', async () => {
    expect((await send({ ok: true })).some((c) => c.url.includes('indicative'))).toBe(false);
    expect((await send({ ok: true, project_id: 'p1' }, { quote: undefined })).some((c) => c.url.includes('indicative'))).toBe(false);
  });
});
