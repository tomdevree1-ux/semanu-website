import { env } from '@/lib/env';
import { today } from '@/lib/publish';
import { CABINETS } from './cabinets';
import { SHUTTERS } from './shutters';
import { SOFA } from './sofa';
import type { ProductPage, ProductPageCopy } from './types';

// Registry of the configurator landing pages. New product: add its content file
// here; the route, sitemap, footer and product grid follow from this list.
export const PRODUCT_PAGES: ProductPage[] = [SOFA, SHUTTERS, CABINETS];

export const CONFIGURATORS_PATH = '/services/3d-configurators';
export const productPath = (slug: string) => `${CONFIGURATORS_PATH}/${slug}`;

/** Staging shows every page; production only an approved one whose planned date has come. */
export const isProductLive = (page: ProductPage): boolean => !env.isProduction || (page.approved && (!page.liveFrom || page.liveFrom <= today()));

/** Languages a page can be shown in right now. */
export const productLocales = (page: ProductPage): string[] => (isProductLive(page) ? Object.keys(page.copy) : []);

export function getProductPage(slug: string, locale: string): { page: ProductPage; copy: ProductPageCopy } | null {
  const page = PRODUCT_PAGES.find((p) => p.slug === slug);
  const copy = page?.copy[locale];
  return page && copy && productLocales(page).includes(locale) ? { page, copy } : null;
}

export type ProductTile = { title: string; text: string; href?: string };

/**
 * Product grid of the general configurator page. A product with its own page gets
 * its own linked tile in front and leaves its group; without a page nothing changes.
 */
export function productTiles(locale: string, groups: ProductTile[]): ProductTile[] {
  const live = PRODUCT_PAGES.flatMap((p) => getProductPage(p.slug, locale) ?? []);
  const rest = groups.map((g) => {
    // Several products can leave one group: the text of the last one leaves them all out.
    const left = live.filter((l) => l.copy.leavesGroup?.title === g.title).at(-1)?.copy.leavesGroup;
    return left ? { ...g, text: left.text } : g;
  });
  return [...live.map(({ page, copy }) => ({ ...copy.tile, href: productPath(page.slug) })), ...rest];
}
