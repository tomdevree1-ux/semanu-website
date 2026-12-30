// Which articles a page offers under its questions ("Lees ook"). Two are shown at
// a time; with more than two every refresh shows the next two (ReadNextCards).
// Rule (Tom, 30 December 2026): a new blog is placed here on every page where it
// helps the reader, or in NO_PAGE with the reason. readNext.test.ts guards this.

const CONFIGURATOR_POSTS = ['3d-configurator-cost', 'configurator-to-production', 'sell-custom-products-online'];

export const READ_NEXT = {
  configurators: CONFIGURATOR_POSTS,
  product: CONFIGURATOR_POSTS,
  configuratorCase: ['sell-custom-products-online', 'configurator-to-production'],
  businessSoftware: ['erp-integration-mistakes', 'ai-roadmap', 'erp-total-cost-of-ownership'],
  customErp: ['erp-total-cost-of-ownership', 'erp-integration-mistakes', 'build-or-outsource-software-ai'],
} satisfies Record<string, string[]>;

export type ReadNextPage = keyof typeof READ_NEXT;

const MERGE = 'will be merged into another article with a redirect';
const NO_SERVICE = 'about being found online, which is not a service with its own page';
export const NO_PAGE: Record<string, string> = {
  'ai-budgets': MERGE,
  'ai-data-silos': MERGE,
  'ai-finance-automation': MERGE,
  'ai-first-digital-business': MERGE,
  'business-data-for-ai': MERGE,
  'software-built-with-ai': MERGE,
  'getting-found-by-ai': NO_SERVICE,
  'seo-geo-smb-checklist': NO_SERVICE,
};
