import { afterEach, describe, expect, it, vi } from 'vitest';

// env is read at import time in some modules, so load the content fresh per case.
async function load(siteEnv: string) {
  vi.resetModules();
  vi.stubEnv('SITE_ENV', siteEnv);
  return import('./customErp');
}

afterEach(() => vi.unstubAllEnvs());

describe('custom ERP page', () => {
  it('is visible on staging', async () => {
    const m = await load('staging');
    expect(m.getCustomErp('nl')?.h1).toBe('ERP op maat laten bouwen met AI');
    expect(m.customErpLocales().sort()).toEqual(['de', 'en', 'es', 'fr', 'nl']);
  });

  it('stays hidden on production until approved', async () => {
    const m = await load('production');
    if (!m.CUSTOM_ERP_APPROVED) expect(m.customErpLocales()).toEqual([]);
  });

  it('follows the house style', async () => {
    const m = await load('staging');
    for (const c of Object.values(m.CUSTOM_ERP)) {
      expect(JSON.stringify(c)).not.toMatch(/[—–·]/);
      expect(c!.metaTitle.length).toBeLessThanOrEqual(60);
      expect(c!.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });
});
