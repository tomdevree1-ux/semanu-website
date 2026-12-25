import { afterEach, describe, expect, it, vi } from 'vitest';
import { CUSTOM_ERP_APPROVED, customErpLocales } from './customErp';
import { SOLUTIONS_TITLE, solutionLinks } from './solutions';

afterEach(() => vi.unstubAllEnvs());

describe('footer solutions', () => {
  it('links the ERP page only where it exists', () => {
    for (const env of ['staging', 'production']) {
      vi.stubEnv('SITE_ENV', env);
      for (const l of ['nl', 'en', 'de', 'fr', 'es']) {
        const links = solutionLinks(l);
        expect(SOLUTIONS_TITLE[l]).toBeTruthy();
        expect(links.length).toBeGreaterThan(0);
        expect(links.some((x) => x.href.includes('custom-erp'))).toBe(customErpLocales().includes(l));
      }
    }
    if (!CUSTOM_ERP_APPROVED) expect(solutionLinks('nl')).toHaveLength(1);
  });
});
