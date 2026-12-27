import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SERVICE_SLUGS } from '@/content/services';
import { getServiceDetail } from '@/content/serviceDetail';
import { CUSTOM_ERP } from '@/content/customErp';
import { getBusinessSoftware } from '@/content/businessSoftware';
import { solutionLinks } from '@/content/solutions';
import { PRODUCT_PAGES, getProductPage, productLocales, productPath, productTiles } from '.';

const LOCALES = ['nl', 'en', 'de', 'fr', 'es'] as const;
type Locale = (typeof LOCALES)[number];
const pages = PRODUCT_PAGES.flatMap((p) => Object.entries(p.copy).map(([locale, copy]) => ({ page: p, slug: p.slug, locale: locale as Locale, copy: copy! })));
const words = (s: string) => s.trim().split(/\s+/).length;
const sentences = (s: string) => s.split(/[.?!](?:\s|$)/).filter(Boolean).length;
const groups = (l: Locale) => getServiceDetail(l, '3d-configurators')!.useCases;
const inPublic = (file: string) => fs.existsSync(path.join(process.cwd(), 'public', file));

afterEach(() => vi.unstubAllEnvs());

describe.each(pages)('configurator page $slug in $locale', ({ page, locale, copy }) => {
  it('has every section, short enough to scan', () => {
    expect(copy.pains.length).toBeGreaterThanOrEqual(3);
    expect(copy.pains.length).toBeLessThanOrEqual(4);
    expect(copy.features.length).toBeGreaterThanOrEqual(4);
    expect(copy.features.length).toBeLessThanOrEqual(6);
    // Cards with an image are two columns wide: the grid of three must fill up.
    expect(copy.features.reduce((n, f) => n + (f.image ? 2 : 1), 0) % 3).toBe(0);
    if (copy.facts) expect(copy.facts.items).toHaveLength(3);
    expect(sentences(copy.heroSub)).toBeLessThanOrEqual(2);
    expect(words(copy.demo.text)).toBeLessThanOrEqual(40);
    for (const f of copy.features) expect(sentences(f.text)).toBeLessThanOrEqual(2);
  });

  it('answers five to seven questions in 40 to 60 words', () => {
    expect(copy.faq.length).toBeGreaterThanOrEqual(5);
    expect(copy.faq.length).toBeLessThanOrEqual(7);
    for (const f of copy.faq) {
      expect(words(f.a), f.q).toBeGreaterThanOrEqual(40);
      expect(words(f.a), f.q).toBeLessThanOrEqual(60);
    }
  });

  it('follows the house style and fits the search result', () => {
    expect(JSON.stringify(copy)).not.toMatch(/[—–·]/);
    if (locale === 'nl') expect(JSON.stringify(copy)).not.toMatch(/, (en|of|maar) /);
    expect(copy.metaTitle.length).toBeLessThanOrEqual(60);
    expect(copy.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(copy.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it('does not share its title or description with another page', () => {
    const others = [
      ...SERVICE_SLUGS.map((s) => getServiceDetail(locale, s)),
      getBusinessSoftware(locale),
      CUSTOM_ERP[locale],
      ...pages.filter((p) => p.locale === locale && p.page !== page).map((p) => p.copy),
    ].flatMap((x) => (x ? [x.metaTitle, x.metaDescription] : []));
    expect(others).not.toContain(copy.metaTitle);
    expect(others).not.toContain(copy.metaDescription);
  });

  it('has its files and leaves a group that exists', () => {
    const files = [page.media.video, page.media.poster, ...copy.features.flatMap((f) => (f.image ? [f.image.src] : [])), ...Object.values(page.demo?.posters ?? {})];
    for (const f of files) expect(inPublic(f), f).toBe(true);
    if (copy.leavesGroup) expect(groups(locale).map((g) => g.title)).toContain(copy.leavesGroup.title);
  });
});

describe('where the configurator pages show', () => {
  it('links the tile and the footer only where the page exists', () => {
    for (const siteEnv of ['staging', 'production']) {
      vi.stubEnv('SITE_ENV', siteEnv);
      for (const l of LOCALES) {
        const available = PRODUCT_PAGES.filter((p) => productLocales(p).includes(l));
        const tiles = productTiles(l, groups(l));
        expect(tiles.flatMap((t) => t.href ?? [])).toEqual(available.map((p) => productPath(p.slug)));
        if (!available.length) expect(tiles).toEqual(groups(l));
        for (const p of PRODUCT_PAGES) {
          const shown = available.includes(p);
          expect(Boolean(getProductPage(p.slug, l))).toBe(shown);
          expect(solutionLinks(l).some((s) => s.href === productPath(p.slug))).toBe(shown);
        }
      }
    }
  });

  it('takes the product out of its group', () => {
    vi.stubEnv('SITE_ENV', 'staging');
    for (const { copy, locale } of pages) {
      const tiles = productTiles(locale, groups(locale));
      expect(tiles.map((t) => t.title)).toContain(copy.tile.title);
      if (copy.leavesGroup) expect(tiles.find((t) => t.title === copy.leavesGroup!.title)?.text).toBe(copy.leavesGroup.text);
    }
  });

  it('stays hidden on production until approved', () => {
    vi.stubEnv('SITE_ENV', 'production');
    for (const p of PRODUCT_PAGES) if (!p.approved) expect(productLocales(p)).toEqual([]);
  });
});
