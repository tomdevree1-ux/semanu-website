import { describe, expect, it } from 'vitest';
import { confItems, erpItems, itemChanges } from './calc-measure';
import { CONF_START, type ConfChoice } from '@/content/configuratorBuilder';
import { ERP_BUILDER_NL } from '@/content/erpBuilder';
import { priceBand } from '@/lib/pricing/estimate';

const conf: ConfChoice = { ...CONF_START, size: 'fixed', models: 'yes', parts: ['quote'], own: [{ group: 'documents', text: 'Jan Janssens, 0470 12 34 56' }] };
const modules = ERP_BUILDER_NL.phases.flatMap((p) => p.modules);

describe('use of the price calculators', () => {
  it('names the choices of the configurator, never what somebody typed', () => {
    const items = confItems(conf, 'premium');
    expect(items.quote.module).toBe('Documenten');
    expect(items.hosting).toEqual({ module: 'Hosting en SLA', choice: 'Ja, met SLA Premium' });
    expect(items['documents.own'].choice).toBe('eigen wens');
    expect(JSON.stringify(items)).not.toMatch(/Janssens|0470/);
    expect(confItems(CONF_START)).toEqual({});
  });

  it('names modules and parts of the ERP in Dutch, whatever the page language', () => {
    const m = modules.find((x) => x.parts.length > 1 && x.id !== 'configurator')!;
    const page = [{ ...m, name: 'Sales', parts: m.parts.map((_, i) => `part ${i}`) }];
    const items = erpItems(page, { [m.id]: ['part 1', 'my secret'] }, CONF_START, 'self');
    expect(items[m.id]).toEqual({ module: m.name });
    expect(items[`${m.id}.1`]).toEqual({ module: m.name, choice: m.parts[1] });
    expect(items[`${m.id}.own`].choice).toBe('eigen wens');
    expect(items.hosting.module).toBe('Hosting en SLA');
  });

  it('sees what was added, removed and changed', () => {
    const a = { x: { module: 'A' }, f: { module: 'B', choice: '2' } };
    const b = { y: { module: 'C' }, f: { module: 'B', choice: '3' } };
    expect(itemChanges(a, b).map((c) => `${c.type} ${c.code}`)).toEqual(['remove x', 'add y', 'change f']);
    expect(itemChanges(b, b)).toEqual([]);
  });

  it('puts a price in a range', () => {
    expect([0, 9999, 10000, 34999, 99999, 100000].map(priceBand)).toEqual(['0-10k', '0-10k', '10-20k', '20-35k', '75-100k', '100k+']);
  });
});
