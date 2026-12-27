import { describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { CONF_START } from '@/content/configuratorBuilder';
import { defaultPlanning, weeks } from './planning';
import type { QuoteInput } from './input';

describe('planning by the size of the work', () => {
  it('follows the price, a border belongs to the smaller step', () => {
    expect(weeks('configurator', 5_000, false)).toEqual({ test: [2, 3], live: [4, 6] });
    expect(weeks('configurator', 5_001, false)).toEqual({ test: [3, 5], live: [6, 9] });
    expect(weeks('configurator', 15_000, false)).toEqual({ test: [4, 6], live: [9, 13] });
    expect(weeks('configurator', 30_000, false)).toEqual({ test: [6, 10], live: [13, 18] });
    expect(weeks('erp', 50_000, false)).toEqual({ test: [8, 12], live: [16, 22] });
    expect(weeks('erp', 150_000, false)).toEqual({ test: [10, 14], live: null });
  });
  it('adds one to two weeks when SEMANU makes the 3D models', () => {
    expect(weeks('configurator', 5_000, true)).toEqual({ test: [3, 5], live: [5, 8] });
  });
  it('fills in the weeks in every language', () => {
    const choices = { kind: 'configurator', conf: { ...CONF_START, models: 'yes', own: [] }, hosting: 'self' } as unknown as QuoteInput['choices'];
    for (const lang of ['nl', 'en', 'de', 'fr', 'es'] as const) {
      const all = defaultPlanning({ choices, lang }, 4_000);
      expect(all).toHaveLength(5);
      expect(all[2].when).toMatch(/2 \S+ 3/);
      expect(all[4].when).toMatch(/4 \S+ 6/);
      expect(JSON.stringify(all)).not.toMatch(/[{}](?=[^,\]"])\w+\}/);
      expect(defaultPlanning({ choices: { ...choices, kind: 'erp' } as QuoteInput['choices'], lang }, 200_000)[4].when).not.toMatch(/\d/);
    }
  });
});
