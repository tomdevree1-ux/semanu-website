// @vitest-environment node
import fs from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CONF_PART_IDS, CONF_START } from '@/content/configuratorBuilder';
import { ERP_BUILDER_NL } from '@/content/erpBuilder';
import { EXTRA_COPY, OFFER_COPY } from '@/content/offerCopy';
import { orderTerms } from '@/content/order/orderTerms';
import { resetRates } from '@/lib/pricing/markets';
import { quoteContent } from './content';
import { makeOrder, makeQuote, quoteAmounts } from './engine';
import { confChoices, erpChoices, QUOTE_LANGS, quoteInputSchema, type QuoteInput } from './input';
import { installments } from './pdfTerms';

const customer = { company: 'Voorbeeld NV', name: 'Jan Peeters', email: 'jan@voorbeeld.be', vat: 'BE 0123.456.789', vatStatus: 'valid', street: 'Voorbeeldstraat 1', postcode: '9000', city: 'Gent', country: 'BE' };
const conf = { ...CONF_START, size: 'free' as const, models: '' as const, families: 3, languages: 2, integrations: 2, dealers: 9, parts: ['quote', 'bom', 'dealers'] };
const own = { id: 'own-a1', name: 'Opmeting', text: 'Bij u ter plaatse', once: 500, monthly: 5, lines: [{ name: 'Laserscan', once: 250.5, monthly: 0 }] };
const parse = (o: Record<string, unknown> = {}): QuoteInput => quoteInputSchema.parse({ lang: 'nl', currency: 'EUR', customer, choices: { kind: 'configurator', conf, hosting: 'essential' }, ...o });
const modules = ERP_BUILDER_NL.phases.flatMap((p) => p.modules);
const erp = (hosting = 'essential') => ({ kind: 'erp', modules: Object.fromEntries(modules.map((m) => [m.id, { parts: m.parts.map((_, i) => i), own: [] as string[] }])), conf: { ...conf, parts: ['quote', 'bom'], models: '' }, hosting });
const terms = { subject: '3D configurator voor poorten', signer: 'Jan Peeters', signerRole: 'zaakvoerder', hourly: 95, planning: [{ name: 'Eerste testversie', when: '4 weken na de start' }], schedule: [{ pct: 30, trigger: 'signed' }, { pct: 30, trigger: 'date', date: '2027-03-01', due_days: 14 }, { pct: 40, trigger: 'delivered' }] };
const meta = { number: 'OF-2026-001', version: 1, issued: '2026-12-26', validUntil: '2027-01-25' };
const sum = (l: { once: number; monthly: number }[]) => [l.reduce((n, x) => n + x.once, 0), l.reduce((n, x) => n + x.monthly, 0)];
/** `QUOTE_OUT=/some/folder` keeps the pdfs to look at. */
const keep = (name: string, pdf: string | null) => { if (process.env.QUOTE_OUT && pdf) fs.writeFileSync(`${process.env.QUOTE_OUT}/${name}.pdf`, Buffer.from(pdf, 'base64')); };

beforeEach(() => {
  resetRates();
  vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('no network'); }));
});

describe('price per part', () => {
  it.each(['EUR', 'CHF', 'SEK'])('the lines add up to the total in %s', async (currency) => {
    for (const choices of [parse().choices, erp(), erp('premium')]) {
      const without = (await quoteAmounts(parse({ currency, choices })))!;
      const r = (await quoteAmounts(parse({ currency, choices, families: [own] })))!;
      expect(sum(r.lines)).toEqual([r.calculated.once, r.calculated.monthly]);
      expect(r.calculated.once).toBeCloseTo(without.calculated.once + 750.5);
      expect(r.calculated.monthly).toBeCloseTo(without.calculated.monthly + 5);
      expect(r.lines.every((l) => l.name && !l.name.includes('undefined'))).toBe(true);
    }
  });
  it('never reaches the client', async () => {
    const sent = { doc: 'offer', choices: erp(), terms: { ...terms, showPrices: true } };
    expect(parse(sent).terms).not.toHaveProperty('showPrices');
    const priced = (await quoteAmounts(parse(sent)))!;
    const made = (await makeQuote(parse(sent), meta))!;
    expect(priced.lines.length).toBeGreaterThan(20);
    expect(JSON.stringify([made.html, made.text, made.facts])).not.toContain('Prijs per onderdeel');
  });
});

describe('own product families and article lines', () => {
  it('stand in the document and in the history', async () => {
    const input = parse({ families: [own, { id: 'configurator', lines: [{ name: 'Plaatsing op uw site', once: 100, monthly: 0 }] }] });
    const c = quoteContent(input);
    expect(c.groups.at(-1)).toEqual({ title: EXTRA_COPY.nl.ownGroup, rows: [{ name: 'Opmeting', text: 'Bij u ter plaatse. Laserscan' }] });
    expect(c.groups.find((g) => g.title === EXTRA_COPY.nl.extraGroup)!.rows[0].name).toBe('Plaatsing op uw site');
    expect((await makeQuote(input, meta))!.facts.join('\n')).toContain('Eigen prijs Laserscan: 250.5 eenmalig');
  });
  it('a price for something on request takes it off that list', () => {
    const before = quoteContent(parse({ choices: erp() })).onRequest.map((r) => r.name);
    const after = quoteContent(parse({ choices: erp(), families: [{ id: 'base', lines: [{ name: 'Migratie', once: 2000, settles: 'migration' }] }, { id: 'reporting', lines: [{ name: 'Dashboard', once: 900, settles: 'reporting' }] }] })).onRequest.map((r) => r.name);
    expect(before).toEqual(expect.arrayContaining(['Rapportage', 'Migratie van uw huidige systeem']));
    expect(after).toEqual([]);
  });
  it('can be the whole quote', async () => {
    const custom = parse({ choices: { kind: 'custom', hosting: 'essential' }, families: [own] });
    expect((await quoteAmounts(custom))!.amounts).toEqual({ once: 750.5, monthly: 5 });
    expect(quoteInputSchema.safeParse({ ...custom, families: [] }).success).toBe(false);
  });
});

describe('what the client typed himself', () => {
  // As the calculators on the website hold it: a typed part is a name the module does not know.
  const typed = { ...CONF_START, size: 'fixed' as const, models: 'no' as const, families: 2, parts: ['quote', 'bom', 'cutlist', 'dealers'] as const, own: [{ group: 'documents' as const, text: 'Montagehandleiding' }, { group: 'sales' as const, text: 'Bestelling via WhatsApp' }] };
  const siteConf = { ...typed, parts: [...typed.parts] };
  const selection = { crm: [modules.find((m) => m.id === 'crm')!.parts[0], 'Klantenkaart met punten'], stock: [modules.find((m) => m.id === 'stock')!.parts[0], 'Tellen met een drone'], configurator: [] };
  const cases = {
    configurator: { choices: confChoices(siteConf, 'essential'), names: ['Montagehandleiding', 'Bestelling via WhatsApp'] },
    erp: { choices: erpChoices(modules, selection, siteConf, 'essential'), names: ['Klantenkaart met punten', 'Tellen met een drone', 'Montagehandleiding', 'Bestelling via WhatsApp'] },
  };
  it.each(['configurator', 'erp'] as const)('stands under not included in every document: %s', async (kind) => {
    const { choices, names } = cases[kind];
    for (const lang of QUOTE_LANGS) for (const doc of ['estimate', 'offer']) {
      const input = parse({ lang, doc, choices, terms: { ...terms, subject: '', planning: [] } });
      const open = quoteContent(input).onRequest.map((r) => r.name).join('\n');
      const made = (await makeQuote(input, meta))!;
      for (const name of names) {
        expect(open, `${lang} ${doc}`).toContain(name);
        expect(made.html, `mail ${lang} ${doc}`).toContain(name);
      }
      if (lang === 'nl') keep(`typed-${kind}-${doc}`, made.pdf);
    }
    keep(`typed-${kind}-order`, (await makeOrder(parse({ doc: 'offer', choices, terms: { ...terms, subject: '', planning: [] } }), { number: '2026-000', issued: '2026-12-27' }))!.pdf);
  });
});

describe('offer', () => {
  it.each(QUOTE_LANGS)('is a full document in %s', async (lang) => {
    const made = (await makeQuote(parse({ lang, doc: 'offer', families: [own], terms: { ...terms, term: 12, renewal: 12 } }), meta))!;
    keep(`offer-${lang}`, made.pdf);
    expect(made.subject).toContain('OF-2026-001');
    expect(made.filename).toContain(OFFER_COPY[lang].file);
    expect(made.html).not.toMatch(/\{\w+\}/);
  });
  it('an ERP offer no longer sells the business analysis as the next step', async () => {
    const made = (await makeQuote(parse({ doc: 'offer', choices: erp('premium'), terms: { ...terms, subject: 'ERP op maat', planning: [] } }), meta))!;
    keep('offer-erp', made.pdf);
    expect(made.html).not.toContain('Business analyse');
  });
  it('writes an ERP in every language', async () => {
    for (const lang of QUOTE_LANGS) {
      const made = (await makeQuote(parse({ lang, choices: erp(), terms: { ...terms, planning: [] } }), meta))!;
      keep(`erp-${lang}`, made.pdf);
      const text = JSON.stringify(quoteContent(parse({ lang, choices: erp() })).groups);
      expect(/\b(het|voor|niet|koppelingen|talen)\b/.test(text)).toBe(lang === 'nl');
    }
  });
  it('without a planning of its own still says what happens when', async () => {
    const made = (await makeQuote(parse({ doc: 'offer', choices: { kind: 'configurator', conf: { ...conf, size: 'fixed', models: 'no', parts: ['quote', 'bom', 'cutlist', 'dealers'] }, hosting: 'essential' }, terms: { hourly: 95 }, families: [{ id: 'configurator', lines: [{ name: '3D-modellen voor uw configurator', once: 900, settles: 'models' }] }] }), meta))!;
    keep('offer-plan', made.pdf);
    keep('estimate', (await makeQuote(parse(), { ...meta, number: 'PR-2026-001' }))!.pdf);
    for (const lang of QUOTE_LANGS) expect(EXTRA_COPY[lang].milestones).toHaveLength(5);
  });
  it('3D models: on request on top of the total, or in it once they have a price', async () => {
    const choices = { kind: 'configurator', conf: { ...conf, size: 'fixed', models: 'no', parts: ['quote', 'bom', 'cutlist', 'dealers'] }, hosting: 'essential' };
    const row = (families: unknown[]) => quoteContent(parse({ choices, families })).groups.at(-1)!.rows.at(-1)!;
    expect(row([])).toMatchObject({ onRequest: true, text: expect.stringContaining('komt nog bij het totaal') });
    const priced = row([{ id: 'configurator', lines: [{ name: '3D-modellen', once: 900, settles: 'models' }] }]);
    expect(priced.onRequest).toBeUndefined();
    expect(priced.text).toContain('zit in het totaal');
    keep('offer-models', (await makeQuote(parse({ doc: 'offer', choices, terms: { hourly: 95 } }), meta))!.pdf);
  });
  it('no part without a description', () => {
    for (const lang of QUOTE_LANGS) {
      const all = parse({ lang, choices: { kind: 'configurator', conf: { ...conf, parts: CONF_PART_IDS }, hosting: 'essential' }, families: [{ id: 'configurator', lines: [{ name: 'Modellen', settles: 'models' }] }] });
      for (const r of quoteContent(all).groups.flatMap((g) => g.rows)) expect(r.text.length, `${lang}: ${r.name}`).toBeGreaterThan(20);
    }
    for (const r of quoteContent(parse({ choices: erp() })).groups.flatMap((g) => g.rows)) expect(r.text.length, r.name).toBeGreaterThan(20);
  });
  it('splits the total in whole cents', () => {
    expect(installments(100.01, [{ pct: 33.33 }, { pct: 33.33 }, { pct: 33.34 }]).map((i) => i.amount)).toEqual([33.33, 33.33, 33.35]);
  });
  it('names the phases of a larger project in every language', async () => {
    const schedule = (['signed', 'phase1', 'phase2', 'phase3', 'delivered'] as const).map((trigger) => ({ pct: 20, trigger }));
    for (const lang of QUOTE_LANGS) {
      const made = (await makeQuote(parse({ lang, doc: 'offer', choices: erp(), terms: { ...terms, schedule } }), meta))!;
      keep(`offer-phases-${lang}`, made.pdf);
      expect(new Set(Object.values(EXTRA_COPY[lang].trigger)).size).toBe(6);
    }
  });
  it('refuses instalments that are not 100%', () => {
    expect(quoteInputSchema.safeParse({ ...parse(), terms: { ...terms, schedule: [{ pct: 50, trigger: 'signed' }] } }).success).toBe(false);
  });
});

describe('order form', () => {
  const order = { number: '2026-024', issued: '2026-12-26' };
  it.each([['nl', 'essential'], ['en', 'essential'], ['nl', 'self']])('configurator in %s with %s', async (lang, hosting) => {
    const made = (await makeOrder(parse({ lang, families: [own], choices: { kind: 'configurator', conf: { ...conf, own: [{ group: 'documents', text: 'Handleiding' }] }, hosting }, terms: { ...terms, domain: 'configurator.voorbeeld.be', extra: 'De Klant levert de 3D modellen aan.', reverseCharge: lang === 'en' } }), order))!;
    keep(`order-${lang}-${hosting}`, made.pdf);
    expect(made.pdf).toBeTruthy();
    expect(made.title).toBe(`${lang === 'nl' ? 'Opdrachtbon' : 'Order Form'} 2026-024 - 3D configurator voor poorten`);
    const { client, semanu, page } = made.fields!;
    expect(page).toBeGreaterThan(1);
    for (const f of [client, semanu]) expect(f.y).toBeGreaterThan(40);
    expect(client.x).toBeGreaterThan(semanu.x + semanu.w);
  });
  it('an ERP gets its own words', async () => {
    const made = (await makeOrder(parse({ choices: erp(), terms: { ...terms, subject: 'ERP op maat' } }), order))!;
    keep('order-erp', made.pdf);
    const t = JSON.stringify(orderTerms('erp', 'nl', false));
    expect(t).not.toMatch(/Configurator|Leads|bezoekers|iFrame/);
    for (const word of ['Back-ups en herstel', 'boekhoudpakket', '(EU) 2023/2854', 'terugkeren naar zijn oude systeem']) expect(t).toContain(word);
    expect(t).toContain('eigenaar van de Broncode');
  });
  it('no text, no pdf: other languages, and software terms on production', async () => {
    expect((await makeOrder(parse({ lang: 'de' }), order))!.pdf).toBeNull();
    expect(orderTerms('erp', 'nl', true)).toBeNull();
    expect(orderTerms('configurator', 'nl', true)).not.toBeNull();
  });
  it('nothing written for one client', () => {
    for (const lang of ['nl', 'en'] as const) expect(JSON.stringify(orderTerms('configurator', lang, true))).not.toMatch(/Austral|Outdoor|Stelacon/);
  });
  it('the client becomes the owner', () => {
    for (const lang of ['nl', 'en'] as const) expect(JSON.stringify(orderTerms('configurator', lang, true)!.terms[5])).toMatch(/wordt eigenaar van de Broncode|becomes the owner of the Source Code/);
  });
});
