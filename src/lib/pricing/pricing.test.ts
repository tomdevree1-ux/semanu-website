// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { GET as examples } from '@/app/api/price-examples/route';
import { POST } from '@/app/api/estimate/route';
import { CONF_NOT_IN_ERP, CONF_PART_IDS, CONF_START, type ConfChoice, type ConfPart } from '@/content/configuratorBuilder';
import { ERP_BUILDER_NL as copy, SHARED_PARTS, type ErpSelection } from '@/content/erpBuilder';
import { resetRateLimits } from '@/lib/security/memory-ratelimit';
import { estimate, estimateNote } from './estimate';
import { convert, formatAmount, marketOf, ratesOfMonth, resetRates } from './markets';
import { confMonthly, confPrice, ERP_MODULES, erpPrice, sharedAmount } from './priceList';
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
    expect(confPrice(conf({}))).toBe(2000);
    expect(confPrice(conf({ size: 'free' }))).toBe(4000);
    expect(confMonthly(conf({}))).toBe(124);
  });

  it('scales the quote and the lists, not the plans', () => {
    expect(confPrice(conf({ parts: ['quote', 'bom', 'foundation'] }))).toBe(2000 + 499 + 999 + 2500);
    expect(confPrice(conf({ size: 'free', parts: ['quote', 'bom', 'foundation'] }))).toBe(4000 + 1497 + 2997 + 2500);
  });

  it('adds 1,900 per extra family', () => {
    expect(confPrice(conf({ families: 2 }))).toBe(2000 + 1900);
  });

  it('adds 350 per extra family for every export file, not for the sales options', () => {
    const files = { parts: ['quote', 'bom', 'siteplan', 'ar'] as ConfPart[] };
    expect(confPrice(conf({ ...files, families: 4 })) - confPrice(conf(files))).toBe(3 * 1900 + 3 * 3 * 350);
    expect(confPrice(conf({ ...files, size: 'free', families: 2 })) - confPrice(conf({ ...files, size: 'free' }))).toBe(1900 + 3 * 350);
    // Only in the configurator: a file picked in an ERP module keeps its own price.
    const c: ConfChoice = { ...CONF_START, size: 'fixed', families: 3, parts: ['quote'] };
    expect(erp({ configurator: [], documents: ['Zaaglijst'] }, c)!.once - erp({ configurator: [], documents: [] }, c)!.once).toBe(999);
  });

  it('matches the full list with one model and one integration', () => {
    const all = { parts: CONF_PART_IDS, integrations: 1 };
    expect(confPrice(conf(all))).toBe(28816);
    expect(confPrice(conf({ size: 'free', ...all }))).toBe(37808);
    expect(confMonthly(conf(all))).toBe(439);
    expect(confMonthly(conf({ size: 'free', ...all }))).toBe(664);
  });

  it('counts dealers above five, languages and integrations', () => {
    expect(confMonthly(conf({ parts: ['dealers'], dealers: 8 }))).toBe(124 + 50 + 3 * 25);
    expect(confPrice(conf({ languages: 2, integrations: 2 }))).toBe(2000 + 998 + 3000);
    expect(confMonthly(conf({ languages: 2, integrations: 2 }))).toBe(124 + 30);
  });
});

describe('price in the blog', () => {
  it('names the same amount as the calculator, in every language', () => {
    const eur = confPrice(conf({ parts: ['quote'] }));
    const written: Record<string, string> = { nl: 'nl-BE', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' };
    for (const [locale, format] of Object.entries(written)) {
      const text = fs.readFileSync(`content/blog/3d-configurator-cost.${locale}.md`, 'utf8').replace(/\s/g, ' ');
      expect(text, locale).toContain(`**€${eur.toLocaleString(format, { useGrouping: 'always' } as Intl.NumberFormatOptions).replace(/\s/g, ' ')}**`);
      expect(text, locale).toContain(`/${locale}/services/3d-configurators#builder`);
    }
  });
});

describe('ERP price', () => {
  const inErp = CONF_PART_IDS.filter((p) => !CONF_NOT_IN_ERP.includes(p));

  it('adds the base, the modules and their parts, once and per month', () => {
    expect(erpRequest(modules, {}, CONF_START)).toBeNull();
    expect(erp({ crm: [] })).toEqual({ once: 1000 + 1500, monthly: 99 + 10 });
    expect(erp({ crm: ['Leads en opvolging', 'Email automation'] })).toEqual({ once: 2500 + 750 + 955, monthly: 109 + 10 + 8 });
    expect(erp({ crm: [], invoicing: [], reporting: [] })!.once).toBe(2500 + 4500);
    // Typed by the visitor: analysed first, price on request.
    expect(erp({ crm: ['Zelf getypt'] })).toEqual(erp({ crm: [] }));
  });

  it('has an amount for every part, and only leaves out the shared ones', () => {
    for (const m of modules.filter((x) => x.id !== 'configurator')) {
      expect(ERP_MODULES[m.id].parts, m.id).toHaveLength(m.parts.length);
      ERP_MODULES[m.id].parts.forEach((p, i) => expect(p === null, `${m.id} ${m.parts[i]}`).toBe(!!SHARED_PARTS[m.id]?.[i]));
    }
  });

  it('points at the right parts for the shared prices', () => {
    const names = Object.fromEntries(Object.entries(SHARED_PARTS).flatMap(([id, map]) => Object.entries(map).map(([i, key]) => [key, modules.find((m) => m.id === id)!.parts[Number(i)]])));
    expect(names).toEqual({
      logic: 'Prijslogica en marges', language: 'Meerdere talen', integration: 'Koppeling met uw bestaande webshop', shop: 'Online betalen',
      cutlist: 'Zaaglijst', cad: 'CAD en DXF bestanden', siteplan: 'Inplantingsplan', foundation: 'Funderingsplan', electrical: 'Elektriciteitsplan', plumbing: 'Sanitair plan',
    });
  });

  it('charges a shared part what it adds to a configurator', () => {
    for (const size of ['fixed', 'free'] as const) {
      for (const part of ['cutlist', 'cad', 'siteplan', 'foundation', 'electrical', 'plumbing', 'shop'] as const) {
        const [once, monthly] = sharedAmount(part, size);
        expect(confPrice(conf({ size, parts: [part] })) - confPrice(conf({ size }))).toBe(once);
        expect(confMonthly(conf({ size, parts: [part] })) - confMonthly(conf({ size }))).toBe(monthly);
      }
      expect(sharedAmount('language', size)[0]).toBe(confPrice(conf({ size, languages: 1 })) - confPrice(conf({ size })));
      expect(sharedAmount('integration', size)[0]).toBe(confPrice(conf({ size, integrations: 1 })) - confPrice(conf({ size })));
    }
  });

  it('prices the configurator exactly as on its own page, its hosting included', async () => {
    const choices: Partial<ConfChoice>[] = [{}, { size: 'free' }, { families: 2 }, { size: 'free', parts: inErp, languages: 3 }, { parts: ['bom', 'cutlist'] }];
    for (const c of choices) {
      const choice = { ...CONF_START, size: 'fixed' as const, ...c };
      const alone = (await estimate(confRequest(choice)!, 'CH', 'nl'))!;
      expect(alone).toMatchObject((await estimate(erpRequest(modules, { configurator: [], crm: [] }, choice)!, 'CH', 'nl'))!.conf!);
      const without = erp({ crm: [] })!;
      expect(erp({ crm: [], configurator: [] }, choice)).toEqual({ once: without.once + confPrice(conf(c)), monthly: without.monthly + confMonthly(conf(c)) });
    }
  });

  it('does not charge twice what is in the configurator, and follows its sizes for the rest', () => {
    const c: ConfChoice = { ...CONF_START, size: 'free', parts: ['cutlist'] };
    expect(erp({ configurator: [], documents: ['Zaaglijst'], quotes: ['Prijslogica en marges'] }, c)).toEqual(erp({ configurator: [], documents: [], quotes: [] }, c));
    expect(erp({ configurator: [], documents: ['Zaaglijst'] }, { ...c, parts: [] })!.once).toBe(erp({ configurator: [], documents: [] }, { ...c, parts: [] })!.once + 2997);
    expect(erp({ documents: ['Zaaglijst'] })!.once).toBe(erp({ documents: [] })!.once + 999);
  });

  it('leaves the configurator out until it is put together', () => {
    expect(erpRequest(modules, { configurator: [] }, CONF_START)).toBeNull();
    expect(erp({ configurator: [], crm: [] }, CONF_START)).toEqual(erp({ crm: [] }));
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

  it('writes an amount the way its country does, the euro in the language of the page', () => {
    expect(formatAmount(1500, 'EUR', 'nl')).toBe('€1.500');
    for (const locale of ['nl', 'en', 'de', 'fr', 'es']) {
      expect(formatAmount(12520, 'CHF', locale)).toBe('CHF\u00a012’520');
      expect(formatAmount(1320, 'GBP', locale)).toBe('£1,320');
      expect(formatAmount(1320, 'USD', locale)).toBe('USD\u00a01,320');
      expect(formatAmount(1500, 'SEK', locale)).toBe('SEK\u00a01\u00a0500');
      expect(formatAmount(1500, 'DKK', locale)).toBe('DKK\u00a01.500');
    }
    expect(formatAmount(1250.5, 'CHF', 'nl')).toBe('CHF\u00a01’250.50');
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
    expect(await estimate(r, 'CH', 'nl')).toEqual({ band: '0-10k', once: 'CHF\u00a02’030', monthly: 'CHF\u00a0126', premium: 'CHF\u00a0157' });
    expect(await estimateNote({ ...r, hosted: true }, 'CH')).toBe('Getoonde richtprijs: CHF\u00a02’030 (€2.000) exclusief btw\nHosting en SLA Essential via SEMANU: CHF\u00a0126 (€124) per maand\nLand van de bezoeker: CH');
    expect(await estimateNote({ ...r, hosted: false }, null)).toBe('Getoonde richtprijs: €2.000 exclusief btw');
  });
});

describe('SLA levels', () => {
  it('asks 1.5 times as much for Premium, and tells OPS the level', async () => {
    const r = erpRequest(modules, { crm: [] }, CONF_START)!;
    expect(await estimate(r, null, 'nl')).toEqual({ band: '0-10k', once: '€2.500', monthly: '€109', premium: '€164' });
    expect(await estimateNote({ ...r, hosted: true }, null)).toContain('Hosting en SLA Essential via SEMANU: €109 per maand');
    expect(await estimateNote({ ...r, hosted: true, premium: true } as typeof r, null)).toContain('Hosting en SLA Premium via SEMANU: €164 per maand');
  });
});

describe('/api/estimate', () => {
  const ask = (body: unknown, ip = '130.59.31.80') =>
    POST(new NextRequest('http://localhost/api/estimate', { method: 'POST', headers: { 'X-Real-IP': ip }, body: JSON.stringify(body) }));
  const choices = confRequest({ ...CONF_START, size: 'fixed' });

  it('answers with finished amounts and nothing else', async () => {
    const res = await ask({ locale: 'en', choices });
    expect(await res.json()).toEqual({ band: '0-10k', once: 'CHF\u00a02’030', monthly: 'CHF\u00a0126', premium: 'CHF\u00a0157' });
    expect((await ask({ locale: 'en', choices: { kind: 'configurator', conf: { size: 'huge' } } })).status).toBe(422);
  });

  it('stops a script that asks too much', async () => {
    for (let i = 0; i < 90; i++) await ask({ choices });
    expect((await ask({ choices })).status).toBe(429);
  });
});

describe('/api/price-examples', () => {
  const ask = async (ip: string) => (await (await examples(new NextRequest('http://localhost/api/price-examples?locale=de', { headers: { 'X-Real-IP': ip } }))).json()).prices;
  it('gives a visitor outside the euro the currency of the calculator', async () => {
    const swiss = await ask('130.59.31.80');
    expect(swiss).toHaveLength(3);
    for (const p of swiss) expect(p.once).toMatch(/^CHF\u00a0\d+’\d{3}$/);
    expect(await ask('193.190.198.1')).toBeNull();
  });
});

describe('price list stays on the server', () => {
  it('is never imported by a component or by content', () => {
    const files = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(dir, f.name)) : [path.join(dir, f.name)]));
    const bad = [...files('src/components'), ...files('src/content')].filter((f) => /from '[^']*pricing\/(priceList|markets|estimate)'/.test(fs.readFileSync(f, 'utf8')));
    expect(bad).toEqual([]);
  });
});
