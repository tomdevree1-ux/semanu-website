import { CUSTOM_ERP_PATH, customErpLocales } from './customErp';
import { PRODUCT_PAGES, productLocales, productPath } from './configurators';

// Footer column "Quick links": landing pages that are not in the main menu. A new
// landing page (verandas, stables, ...) gets one entry here once it is online;
// a page only shows in the languages it exists in, so there is never a dead link.

type Solution = { href: string; names: Record<string, string>; /** Default: every language in `names`. */ locales?: () => string[] };

const SOLUTIONS: Solution[] = [
  {
    href: CUSTOM_ERP_PATH,
    names: { nl: 'ERP op maat', en: 'Custom ERP', de: 'Individuelles ERP', fr: 'ERP sur mesure', es: 'ERP a medida' },
    locales: customErpLocales,
  },
  {
    href: '/services/3d-configurators#builder',
    names: { nl: 'Richtprijs 3D-configurator', en: '3D configurator price', de: 'Richtpreis 3D-Konfigurator', fr: 'Prix d’un configurateur 3D', es: 'Precio de un configurador 3D' },
  },
  // Configurator landing pages come from their own registry.
  ...PRODUCT_PAGES.map((p) => ({
    href: productPath(p.slug),
    names: Object.fromEntries(Object.entries(p.copy).map(([l, c]) => [l, c!.footerName])),
    locales: () => productLocales(p),
  })),
];

export const SOLUTIONS_TITLE: Record<string, string> = { nl: 'Direct naar', en: 'Quick links', de: 'Direkt zu', fr: 'Accès direct', es: 'Acceso directo' };

export const solutionLinks = (locale: string) =>
  SOLUTIONS.filter((s) => s.names[locale] && (s.locales?.() ?? Object.keys(s.names)).includes(locale)).map((s) => ({ href: s.href, title: s.names[locale] }));
