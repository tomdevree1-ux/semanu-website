// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/estimate/route';
import { CONF_NOT_IN_ERP, CONF_PART_IDS, CONF_START, type ConfChoice } from '@/content/configuratorBuilder';
import { ERP_BUILDER_NL as copy, type ErpSelection } from '@/content/erpBuilder';
import { resetRateLimits } from '@/lib/security/memory-ratelimit';
import { estimate, estimateNote } from './estimate';
import { convert, formatAmount, marketOf, ratesOfMonth, resetRates } from './markets';
import { confMonthly, confPrice, erpPrice } from './priceList';
import { confRequest, erpRequest, type ErpEstimate } from './request';

const modules = copy.phases.flatMap((p) => p.modules);
const conf = (c: Partial<ConfChoice>) => {
  const r = confRequest({ ...CONF_START, size: 'fixed', ...c });
  if (r?.kind !== 'configurator') throw new Error('no request');
  return r.conf;
};
const erp = (s: ErpSelection, c: ConfChoice = CONF_START) => erpPrice(erpRequest(modules, s, c) as ErpEstimate);

beforeEach(() => {
  resetRates();
  resetRateLimits();
  vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 503 })));
});
afterEach(() => vi.unstubAllGlobals());

describe('configurator price', () => {
  it('starts at the configurator and the price logic; free sizes triple only the logic', () => {
    expect(confPrice(conf({}))).toBe(1500);
    expect(confPrice(conf({ size: 'free' }))).toBe(3000);
    expect(confMonthly(conf({}))).toBe(124);
  });

  it('scales the quote and the lists, not the plans', () => {
    expect(confPrice(conf({ parts: ['quote', 'bom', 'foundation'] }))).toBe(1500 + 460 + 950 + 2500);
    expect(confPrice(conf({ size: 'free', parts: ['quote', 'bom', 'foundation'] }))).toBe(3000 + 1380 + 2850 + 2500);
  });

  it('adds 250 per model in a family and 2,500 per new family', () => {
    expect(confPrice(conf({ products: 3 }))).toBe(1500 + 500);
    expect(confPrice(conf({ families: 2, products: 2 }))).toBe(1500 + 2500);
    expect(confPrice(conf({ families: 2, products: 5 }))).toBe(1500 + 2500 + 750);
  });

  it('matches the full list with one model and one integration', () => {
    const all = { parts: CONF_PART_IDS, integrations: 1 };
    expect(confPrice(conf(all))).toBe(28130);
    expect(confPrice(conf({ size: 'free', ...all }))).toBe(36250);
    expect(confMonthly(conf(all))).toBe(439);
    expect(confMonthly(conf({ size: 'free', ...all }))).toBe(664);
  });

  it('counts dealers above five, languages and integrations', () => {
    expect(confMonthly(conf({ parts: ['dealers'], dealers: 8 }))).toBe(124 + 50 + 30);
    expect(confPrice(conf({ languages: 2, integrations: 2 }))).toBe(1500 + 920 + 3000);
    expect(confMonthly(conf({ languages: 2, integrations: 2 }))).toBe(124 + 30);
  });
});

describe('ERP price', () => {
  it('prices medium and heavy modules and sharpens with the parts', () => {
    expect(erpRequest(modules, {}, CONF_START)).toBeNull();
    expect(erp({ crm: [] })).toBe(3000);
    expect(erp({ crm: [], quotes: [], invoicing: [] })).toBe(10800);
    // (2500 + 380 + 1140) x 1.2
    expect(erp({ crm: ['Leads en opvolging', 'Mails in het dossier'] })).toBe(4800);
    expect(erp({ crm: ['Zelf getypt'] })).toBe(erp({ crm: ['Leads en opvolging'] }));
    expect(erp({ configurator: [], quotes: [] })).toBe(6300); // 1500 without the margin + 4000 x 1.2
    expect(erp({ invoicing: ['Peppol'] })).toBe(4400);
    expect(erp({ invoicing: ["Creditnota's"] })).toBe(3500);
    expect(erp({ production: ['Koppeling met CNC-machines'] })).toBe(6200);
    // Everything together, the configurator with free sizes and every part.
    const full: ConfChoice = { ...CONF_START, size: 'free', parts: CONF_PART_IDS.filter((p) => !CONF_NOT_IN_ERP.includes(p)) };
    expect(erp(Object.fromEntries(modules.map((m) => [m.id, m.parts])), full)).toBe(192300);
  });
});

describe('currencies', () => {
  it('adds 10% for Switzerland and Scandinavia and 5% elsewhere, rounded up', () => {
    expect(convert(1500, 1, 'EUR', 10)).toBe(1500);
    expect(convert(1500, 0.9193, 'CHF', 10)).toBe(1520); // 1516.8
    expect(convert(1500, 11.196, 'SEK', 10)).toBe(18500); // 18,473
    expect(convert(1500, 0.83543, 'GBP', 10)).toBe(1320); // 1315.8
    expect(convert(1500, 368.55, 'HUF', 10)).toBe(581000); // 580,466
    expect(convert(124, 0.9193, 'CHF', 1)).toBe(126);
  });

  it('formats in the language of the page', () => {
    expect(formatAmount(1500, 'EUR', 'nl')).toBe('€1.500');
    expect(formatAmount(1520, 'CHF', 'de')).toBe('CHF\u00a01.520');
    expect(formatAmount(1320, 'GBP', 'en')).toBe('£1,320');
    expect(formatAmount(1500, 'EUR', 'es')).toBe('€1.500');
  });

  it('takes the rates of the first of the month, or the last working day before it', () => {
    const day = (d: string, r: string) => `<Cube time="${d}"><Cube currency="USD" rate="1.1"/><Cube currency="CHF" rate="${r}"/></Cube>`;
    const xml = `<Cube>${day('2026-12-24', '0.92')}${day('2026-12-01', '0.91')}${day('2026-11-30', '0.90')}</Cube>`;
    expect(ratesOfMonth(xml, '2026-12')).toEqual({ USD: 1.1, CHF: 0.91 });
    expect(ratesOfMonth(xml, '2027-01')).toEqual({ USD: 1.1, CHF: 0.92 });
    expect(ratesOfMonth('<html>', '2027-01')).toBeNull();
  });

  it('finds the market of an address', () => {
    expect(marketOf('130.59.31.80')).toBe('CH'); // SWITCH
    expect(marketOf('8.8.8.8')).toBe('US');
    expect(marketOf('193.190.198.27')).toBeNull(); // Belnet: euro
    expect(marketOf('2001:620::1')).toBe('CH');
    expect(marketOf('::ffff:130.59.31.80')).toBe('CH');
    expect(marketOf('127.0.0.1')).toBeNull();
    expect(marketOf('unknown')).toBeNull();
  });

  it('shows one market price and tells OPS the price in euro too', async () => {
    const r = confRequest({ ...CONF_START, size: 'fixed' })!;
    expect(await estimate(r, 'CH', 'nl')).toEqual({ once: 'CHF\u00a01.520', monthly: 'CHF\u00a0126' });
    expect(await estimateNote(r, 'CH')).toBe('Getoonde richtprijs: CHF\u00a01.520 (€1.500) exclusief btw\nHosting en SLA via SEMANU: CHF\u00a0126 (€124) per maand\nLand van de bezoeker: CH');
    expect(await estimateNote(r, null)).toBe('Getoonde richtprijs: €1.500 exclusief btw\nHosting en SLA via SEMANU: €124 per maand');
  });
});

describe('/api/estimate', () => {
  const ask = (body: unknown, ip = '130.59.31.80') =>
    POST(new NextRequest('http://localhost/api/estimate', { method: 'POST', headers: { 'X-Real-IP': ip }, body: JSON.stringify(body) }));
  const choices = confRequest({ ...CONF_START, size: 'fixed' });

  it('answers with finished amounts and nothing else', async () => {
    const res = await ask({ locale: 'en', choices });
    expect(await res.json()).toEqual({ once: 'CHF\u00a01,520', monthly: 'CHF\u00a0126' });
    expect((await ask({ locale: 'en', choices: { kind: 'configurator', conf: { size: 'huge' } } })).status).toBe(422);
  });

  it('stops a script that asks too much', async () => {
    for (let i = 0; i < 90; i++) await ask({ choices });
    expect((await ask({ choices })).status).toBe(429);
  });
});

describe('price list stays on the server', () => {
  it('is never imported by a component or by content', () => {
    const files = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(dir, f.name)) : [path.join(dir, f.name)]));
    const bad = [...files('src/components'), ...files('src/content')].filter((f) => /from '[^']*pricing\/(priceList|markets|estimate)'/.test(fs.readFileSync(f, 'utf8')));
    expect(bad).toEqual([]);
  });
});
