import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEMO_ROW, demoCards, demoHref } from './demo';

afterEach(() => vi.unstubAllEnvs());

describe('row of demo configurators', () => {
  it('shows a demo of a page that is not approved on staging only', () => {
    vi.stubEnv('SITE_ENV', 'staging');
    expect(demoCards('nl').map((c) => c.id)).toEqual(['cabinets', 'sofa', 'shutters', 'table']);
    vi.stubEnv('SITE_ENV', 'production');
    expect(demoCards('nl').map((c) => c.id)).not.toContain('shutters');
    expect(demoCards('nl').find((c) => c.id === 'sofa')?.more).toBe('/services/3d-configurators/sofa');
  });

  it.each(Object.keys(DEMO_ROW))('is complete in %s, with pictures that exist', (locale) => {
    vi.stubEnv('SITE_ENV', 'staging');
    for (const c of demoCards(locale)) {
      expect(c.name && c.text).toBeTruthy();
      expect(c.href).not.toContain('[locale]');
      expect(fs.existsSync(path.join(process.cwd(), 'public', c.image)), c.image).toBe(true);
    }
  });

  it('opens every demo in the language of the page', () => {
    expect(demoHref('/[locale]/demo/cabinets', 'fr')).toBe('/fr/demo/cabinets');
    expect(demoHref('/sofa/', 'nl')).toBe('/sofa/?locale=nl');
    expect(demoHref('/sofa/', 'de')).toBe('/sofa/?locale=de');
  });
});
