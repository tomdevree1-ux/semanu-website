import { describe, expect, it } from 'vitest';
import { contactLeadSchema } from '@/lib/validation';
import { CONF_MAX, CONF_PART_IDS, CONF_START, confChange, confMonthly, confNote, confPrice, needsModels, type ConfChoice } from './configuratorBuilder';
import { CONFIGURATOR_COPY } from './configuratorCopy';

const fixed: ConfChoice = { ...CONF_START, size: 'fixed' };
const free: ConfChoice = { ...CONF_START, size: 'free' };

describe('configurator price', () => {
  it('starts at the configurator and the price logic; free sizes triple only the logic', () => {
    expect(confPrice(fixed)).toBe(1500);
    expect(confPrice(free)).toBe(3000);
    expect(confMonthly(fixed)).toBe(124);
  });

  it('scales the quote and the lists, not the plans', () => {
    expect(confPrice({ ...fixed, parts: ['quote', 'bom', 'foundation'] })).toBe(1500 + 460 + 950 + 2500);
    expect(confPrice({ ...free, parts: ['quote', 'bom', 'foundation'] })).toBe(3000 + 1380 + 2850 + 2500);
  });

  it('adds 250 per model in a family and 2,500 per new family', () => {
    expect(confPrice({ ...fixed, products: 3 })).toBe(1500 + 500);
    expect(confPrice({ ...fixed, families: 2, products: 2 })).toBe(1500 + 2500);
    expect(confPrice({ ...fixed, families: 2, products: 5 })).toBe(1500 + 2500 + 750);
  });

  it('never has fewer models than families', () => {
    expect(confChange(fixed, { families: 3 })).toMatchObject({ families: 3, products: 3 });
    expect(confChange({ ...fixed, families: 3, products: 3 }, { products: 2 })).toMatchObject({ families: 2, products: 2 });
  });

  it('matches the full list with one model and one integration', () => {
    const all = { parts: CONF_PART_IDS, integrations: 1 };
    expect(confPrice({ ...fixed, ...all })).toBe(28130);
    expect(confPrice({ ...free, ...all })).toBe(36250);
    expect(confMonthly({ ...fixed, ...all })).toBe(439);
    expect(confMonthly({ ...free, ...all })).toBe(664);
  });

  it('counts dealers above five, languages and integrations', () => {
    expect(confMonthly({ ...fixed, parts: ['dealers'], dealers: 8 })).toBe(124 + 50 + 30);
    expect(confPrice({ ...fixed, languages: 2, integrations: 2 })).toBe(1500 + 920 + 3000);
    expect(confMonthly({ ...fixed, languages: 2, integrations: 2 })).toBe(124 + 30);
  });

  it('asks for 3D models only with fixed sizes', () => {
    expect(needsModels({ ...fixed, models: 'no' })).toBe(true);
    expect(needsModels({ ...free, models: 'no' })).toBe(false);
  });

  it('writes a Dutch note that fits in the form, also at its longest', () => {
    const note = confNote({ ...fixed, models: 'no', products: 2, parts: ['bom'] }, { price: '€2.700', product: 'Trappen', wishes: '', language: 'fr' });
    expect(note).toBe('Offerteaanvraag 3D-configurator\n- Vaste afmetingen\n- 2 modellen in 1 productfamilie\n- GEEN 3D-modellen: prijs op aanvraag\n- Stuklijst\n\nProduct: Trappen\nGetoonde richtprijs: €2.700\nTaal van de bezoeker: fr');
    const message = confNote({ size: 'free', models: '', parts: CONF_PART_IDS, ...CONF_MAX }, { price: 'x'.repeat(120), hosting: 'x'.repeat(80), product: 'x'.repeat(200), wishes: 'x'.repeat(800), language: 'nl' });
    expect(contactLeadSchema.safeParse({ formType: 'contact', firstname: 'A', lastname: 'B', company: 'C', phone: '+32 3 000 00 00', email: 'a@example.com', message, interests: ['3d-configurators'], consent: true, website: '' }).success).toBe(true);
  });

  it('has the same texts in every language', () => {
    const keys = (o: object): string[] => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map((x) => `${k}.${x}`) : [k])).sort();
    for (const c of Object.values(CONFIGURATOR_COPY)) {
      expect(keys(c)).toEqual(keys(CONFIGURATOR_COPY.nl));
      expect(c.includedItems).toHaveLength(5);
      for (const k of ['perMonth', 'priceHosting'] as const) expect(c[k]).toContain('{price}');
    }
  });
});
