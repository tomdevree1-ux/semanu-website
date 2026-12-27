import { describe, it, expect } from 'vitest';
import { AI_NATIVE_FAQ, getAiNativeFaq } from '@/content/aiNativeFaq';
import { getServiceDetail } from '@/content/serviceDetail';
import { getFaq } from '@/content/faqServices';

// Guards against German FAQ copy leaking into other locales (the ai-native and
// 3D configurator FAQs were once German in every locale).
const LOCALES = ['nl', 'en', 'de', 'fr', 'es'] as const;
const GERMAN_STOPWORDS = [
  'und', 'oder', 'nicht', 'Sie', 'Ihre', 'Ihr', 'Ihren', 'Ihrem', 'wir', 'der', 'das', 'ist',
  'ein', 'eine', 'einen', 'auf', 'für', 'sich', 'werden', 'können', 'kann', 'Unternehmen',
  'Unternehmenssoftware', 'Konfigurator', 'Offerten', 'Angebote', 'maßgeschneiderte',
];

function germanWords(text: string): string[] {
  const words = text.split(/[^\p{L}]+/u);
  return GERMAN_STOPWORDS.filter((w) => words.includes(w));
}

function faqsFor(locale: (typeof LOCALES)[number]) {
  return {
    'ai-native': getAiNativeFaq(locale),
    '3d-configurators': { title: getServiceDetail(locale, '3d-configurators')!.faqTitle, items: getServiceDetail(locale, '3d-configurators')!.faq },
  };
}

describe('FAQ content is localized', () => {
  for (const loc of LOCALES) {
    for (const [page, faq] of Object.entries(faqsFor(loc))) {
      it(`${loc}/${page} has non-empty questions and answers`, () => {
        expect(faq.title.trim()).not.toBe('');
        expect(faq.items.length).toBeGreaterThanOrEqual(4);
        for (const { q, a } of faq.items) {
          expect(q.trim(), `${loc}/${page} question`).not.toBe('');
          expect(a.trim(), `${loc}/${page} answer to "${q}"`).not.toBe('');
        }
      });
      if (loc !== 'de') {
        it(`${loc}/${page} contains no German`, () => {
          for (const { q, a } of [{ q: faq.title, a: '' }, ...faq.items]) {
            expect(germanWords(`${q} ${a}`), `${loc}/${page}: "${q}"`).toEqual([]);
          }
        });
      }
    }
  }

  it('same number of FAQ items in every locale', () => {
    const ai = LOCALES.map((l) => AI_NATIVE_FAQ[l].items.length);
    const conf = LOCALES.map((l) => getServiceDetail(l, '3d-configurators')!.faq.length);
    expect(new Set(ai).size).toBe(1);
    expect(new Set(conf).size).toBe(1);
  });

  it('the German blocks really are German (sanity check of the detector)', () => {
    expect(germanWords(AI_NATIVE_FAQ.de.items.map((i) => i.a).join(' ')).length).toBeGreaterThan(0);
  });

  it('unknown locale falls back to Dutch', () => {
    expect(getAiNativeFaq('xx')).toBe(AI_NATIVE_FAQ.nl);
  });

  it('FAQ page: general questions only, never one that a service page answers', () => {
    const banned = /webshop|google ads|gratis|kostenlos|gratuit|€|chf/i;
    for (const l of LOCALES) {
      const onService = new Set(Object.values(faqsFor(l)).flatMap((f) => f.items.map((i) => i.q)));
      expect(getFaq(l).map((g) => g.faqs.length), l).toEqual([3, 2, 2]);
      for (const { q, a } of getFaq(l).flatMap((g) => g.faqs)) {
        expect(onService.has(q), `${l}: "${q}"`).toBe(false);
        expect(banned.test(`${q} ${a}`), `${l}: "${q}"`).toBe(false);
        if (l !== 'de') expect(germanWords(`${q} ${a}`), `${l}: "${q}"`).toEqual([]);
      }
    }
  });

  it('copy rules: no em/en dashes and no comma before a coordinating conjunction', () => {
    const conj: Record<string, RegExp> = {
      nl: /, (en|of|maar|met) /,
      en: /, (and|or|but|with) /,
      fr: /, (et|ou|mais|avec) /,
      es: /, (y|o|pero|con) /,
    };
    for (const loc of ['nl', 'en', 'fr', 'es'] as const) {
      const faqPage = { items: getFaq(loc).flatMap((g) => g.faqs) };
      for (const faq of [...Object.values(faqsFor(loc)), faqPage]) {
        for (const { q, a } of faq.items) {
          const text = `${q} ${a}`;
          expect(/[–—]/.test(text), `${loc} dash: "${q}"`).toBe(false);
          expect(conj[loc].test(text), `${loc} comma before conjunction: "${q}"`).toBe(false);
        }
      }
    }
  });
});
