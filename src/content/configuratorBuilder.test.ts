import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { CONF_MAX, CONF_PART_IDS, CONF_START, confLines, confNote, needsModels, type ConfChoice } from './configuratorBuilder';
import { CONFIGURATOR_COPY } from './configuratorCopy';

const fixed: ConfChoice = { ...CONF_START, size: 'fixed' };
const free: ConfChoice = { ...CONF_START, size: 'free' };

describe('configurator builder', () => {
  it('asks for 3D models only with fixed sizes', () => {
    expect(needsModels({ ...fixed, models: 'no' })).toBe(true);
    expect(needsModels({ ...free, models: 'no' })).toBe(false);
  });

  it('writes a Dutch note that fits in the form, also at its longest', () => {
    const note = confNote({ ...fixed, models: 'no', families: 2, parts: ['bom'] }, { product: 'Trappen', wishes: '', language: 'fr' });
    expect(note).toBe('Offerteaanvraag 3D-configurator\n- Vaste afmetingen\n- 2 productfamilies\n- GEEN 3D-modellen: prijs op aanvraag\n- Stuklijst\n\nProduct: Trappen\nTaal van de bezoeker: fr');
    const message = confNote({ size: 'free', models: '', parts: CONF_PART_IDS, own: [], ...CONF_MAX }, { hosting: 'x'.repeat(80), product: 'x'.repeat(200), wishes: 'x'.repeat(800), language: 'nl' });
    expect(contactLeadSchema.safeParse({ formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com', message, interests: ['3d-configurators'], consent: true, website: '' }).success).toBe(true);
  });

  it('takes one line out of the summary at a time', () => {
    const c: ConfChoice = { ...fixed, models: 'yes', families: 3, parts: ['bom', 'dealers'], own: [{ group: 'plans', text: 'Lichtplan' }], languages: 2, integrations: 1 };
    const lines = confLines(c, CONFIGURATOR_COPY.nl);
    expect(lines).toHaveLength(7);
    for (const l of lines.slice(1)) {
      expect(confLines({ ...c, ...l.without }, CONFIGURATOR_COPY.nl).map((x) => x.text)).toEqual(lines.filter((x) => x !== l).map((x) => x.text));
    }
    expect({ ...c, ...lines[0].without }).toMatchObject({ size: '', models: '', families: 3 });
  });

  it('has the same texts in every language', () => {
    const keys = (o: object): string[] => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map((x) => `${k}.${x}`) : [k])).sort();
    for (const c of Object.values(CONFIGURATOR_COPY)) {
      expect(keys(c)).toEqual(keys(CONFIGURATOR_COPY.nl));
      for (const k of ['perMonth', 'priceHosting'] as const) expect(c[k]).toContain('{price}');
    }
  });
});
