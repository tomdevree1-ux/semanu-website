import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import de from '@/messages/de.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import { AI_NATIVE_FAQ } from './aiNativeFaq';
import { BUSINESS_SOFTWARE } from './businessSoftware';
import { SERVICES } from './services';
import { CASE_STUDIES } from './caseStudies';
import { PRICE_EXAMPLES_COPY } from './priceExamples';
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
  'price examples': PRICE_EXAMPLES_COPY,
  ...Object.fromEntries(CASE_STUDIES.map((c) => [`case ${c.slug}`, c.copy])),
  ...Object.fromEntries(PRODUCT_PAGES.map((p) => [p.slug, p.copy])),
};

// A product page starts in Dutch and English; a language it does not have yet is not published.
const LANGS = (name: string) => ['en', 'de', 'fr', 'es'].filter((l) => l === 'en' || !PRODUCT_PAGES.some((p) => p.slug === name && !p.copy[l]));

describe.each(Object.entries(CONTENT))('translations of the %s', (name, copy) => {
  it.each(LANGS(name))('has everything the Dutch text has in %s', (lang) => {
    expect(shape({ ...(copy[lang] as object), media: 0 })).toEqual(shape({ ...(copy.nl as object), media: 0 }));
  });
  it.each(LANGS(name))('has no Dutch left in %s', (lang) => {
    // Notes for SEMANU OPS stay Dutch.
    const text = JSON.stringify(copy[lang], (k, v) => (/^(note|img|src)/.test(k) ? undefined : v));
    expect(text.match(DUTCH)?.[0]).toBeUndefined();
  });
});

describe('native words', () => {
  it('says KI in German and IA in French and Spanish, except in AI-first', () => {
    for (const [name, copy] of Object.entries({ ...CONTENT, services: SERVICES, software: BUSINESS_SOFTWARE, faq: AI_NATIVE_FAQ, messages: { de, fr, es } } as Record<string, Record<string, unknown>>)) for (const l of LANGS(name).slice(1)) {
      expect(JSON.stringify(copy[l], (k, v) => (/^note/.test(k) ? undefined : v)).match(/.{0,20}\bAI\b(?![-\u2011 ]first).{0,20}/)?.[0], `${name} ${l}`).toBeUndefined();
    }
  });
  it('keeps the title and description of a case within what Google shows', () => {
    for (const c of CASE_STUDIES) for (const copy of Object.values(c.copy)) {
      expect(copy.metaTitle.length).toBeLessThanOrEqual(60);
      expect(copy.metaDescription.length).toBeGreaterThanOrEqual(110);
      expect(copy.metaDescription.length).toBeLessThanOrEqual(160);
    }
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
