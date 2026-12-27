import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { pageNav } from './pageNav';

const FILES = {
  configurators: 'src/components/services/ServiceFlow.tsx',
  erp: 'src/app/[locale]/services/custom-erp/page.tsx',
  product: 'src/components/configurator/ProductLanding.tsx',
} as const;

describe('side navigation', () => {
  it.each(Object.entries(FILES))('only names sections that are on the page: %s', (page, file) => {
    const code = fs.readFileSync(file, 'utf8');
    for (const { id } of pageNav(page as keyof typeof FILES, 'nl').items) expect(code, id).toContain(`id="${id}"`);
  });
  it('has short labels in every language', () => {
    for (const page of Object.keys(FILES) as (keyof typeof FILES)[]) for (const l of ['nl', 'en', 'de', 'fr', 'es']) {
      const labels = pageNav(page, l).items.map((i) => i.label);
      expect(new Set(labels).size).toBe(labels.length);
      for (const label of labels) expect(label.length, label).toBeLessThanOrEqual(18);
    }
  });
});
