import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SERVICE_DETAIL } from './serviceDetail';
import { REFERENCES } from './references';
import { PRODUCT_PAGES } from './configurators';
import { CUSTOM_ERP } from './customErp';
import { ERP_BUILDER_NL, inDutch } from './erpBuilder';
import { ERP_BUILDER } from './erpBuilderCopy';
import { ERP_QUOTE } from './erpQuoteCopy';

/** The structure without the words: a translation that misses a row or a field stands out. */
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, shape(x)])) : typeof v;

const DUTCH = /\b(een|het|voor|jouw|wij|niet|klanten|offerte|bekijk|werkplaats|zetel|stuklijst)\b/i;
const CONTENT: Record<string, Record<string, unknown>> = {
  'ERP page': CUSTOM_ERP,
  'ERP builder': ERP_BUILDER,
  'ERP quote': ERP_QUOTE,
  'service pages': SERVICE_DETAIL,
  ...Object.fromEntries(PRODUCT_PAGES.map((p) => [p.slug, p.copy])),
};

describe.each(Object.entries(CONTENT))('translations of the %s', (_, copy) => {
  it.each(['en', 'de', 'fr', 'es'])('has everything the Dutch text has in %s', (lang) => {
    expect(shape({ ...(copy[lang] as object), media: 0 })).toEqual(shape({ ...(copy.nl as object), media: 0 }));
  });
  it.each(['en', 'de', 'fr', 'es'])('has no Dutch left in %s', (lang) => {
    // Notes for SEMANU OPS stay Dutch.
    const text = JSON.stringify(copy[lang], (k, v) => (/^(note|img|src)/.test(k) ? undefined : v));
    expect(text.match(DUTCH)?.[0]).toBeUndefined();
  });
});

describe('the selection for SEMANU OPS', () => {
  it('is Dutch whatever the visitor sees, own wishes stay', () => {
    const fr = ERP_BUILDER.fr.phases.flatMap((p) => p.modules);
    const nl = ERP_BUILDER_NL.phases.flatMap((p) => p.modules);
    expect(inDutch(fr, { crm: [fr.find((m) => m.id === 'crm')!.parts[1], 'Salon'] })).toEqual({ crm: [nl.find((m) => m.id === 'crm')!.parts[1], 'Salon'] });
  });
});

describe('texts per language in the code', () => {
  // Dutch and English only, by decision: the order form and its terms.
  const TWO = /content\/order\/|lib\/quote\/orderPdf|CompanyFields/;
  const files = fs.readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f) && !TWO.test(f));

  it('never misses a language', () => {
    const missing = files.flatMap((f) => {
      const code = fs.readFileSync(path.join('src', f), 'utf8');
      return [...code.matchAll(/\{((?:[^{}]|\{[^{}]*\})*)\}/g)].flatMap((m) => {
        const langs = new Set([...m[1].matchAll(/(?:^|[\s,{])(nl|en|de|fr|es): ['"`{]/g)].map((x) => x[1]));
        return langs.size > 1 && langs.size < 5 ? [`${f}:${code.slice(0, m.index).split('\n').length} ${[...langs]}`] : [];
      });
    });
    expect(missing).toEqual([]);
  });
  it('shows a case with its name in the language of the page', () => {
    for (const l of ['en', 'de', 'fr', 'es'] as const) for (const c of REFERENCES[l].cases) expect(`${c.title ?? c.name} ${c.tag} ${c.company}`).not.toMatch(/interactieve|configurator\b(?<!3D configurator|3D Configurator)|automatisering|klanten/);
  });
});
