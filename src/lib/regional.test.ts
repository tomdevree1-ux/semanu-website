import { describe, expect, it } from 'vitest';
import { QUOTE_LANGS, quoteInputSchema } from '@/lib/quote/input';
import { quoteContent } from '@/lib/quote/content';
import { CONF_START } from '@/content/configuratorBuilder';
import nl from '@/messages/nl.json';
import { countryOfZone, regional, regionalDeep, regionOf } from './regional';

describe('words per country', () => {
  it('Switzerland and Liechtenstein write ss, only in German', () => {
    expect(regional('Maßgeschneidert, große Maße', regionOf('CH', 'de'))).toBe('Massgeschneidert, grosse Masse');
    expect(regionOf('LI', 'de')).toBe('CH');
    for (const lang of ['nl', 'en', 'fr', 'es']) expect(regionOf('CH', lang)).toBeNull();
    for (const country of ['DE', 'AT', 'BE', '', null]) expect(regionOf(country, 'de')).toBeNull();
  });
  it('the Netherlands reads mkb', () => {
    const r = regionOf('NL', 'nl');
    expect(regional('Voor kmo’s in Europa. Kmo\'s verdienen dat.', r)).toBe('Voor mkb-bedrijven in Europa. Mkb-bedrijven verdienen dat.');
    expect(regional('Wij willen dat geen enkele kmo achterblijft. Een kmo in de kmo-wereld.', r)).toBe('Wij willen dat geen enkel mkb-bedrijf achterblijft. Een mkb-bedrijf in de mkb-wereld.');
    expect(JSON.stringify(regionalDeep(nl, r))).not.toMatch(/\bkmo/i);
  });
  it('the United States has tax, a VAT number stays', () => {
    const r = regionOf('US', 'en');
    expect(regional('One-off, excluding VAT. Quote excl. VAT. VAT number (optional)', r)).toBe('One-off, excluding tax. Quote excl. tax. VAT number (optional)');
    expect(regionOf('GB', 'en')).toBeNull();
  });
  it('goes by the clock of the device', () => {
    expect(['Europe/Zurich', 'Europe/Amsterdam', 'America/Indiana/Knox', 'Pacific/Honolulu'].map(countryOfZone)).toEqual(['CH', 'NL', 'US', 'US']);
    expect(['Europe/Brussels', 'Europe/Berlin', 'America/Toronto', 'America/Sao_Paulo', 'UTC'].map(countryOfZone)).toEqual([null, null, null, null, null]);
  });
});

describe('documents', () => {
  const input = (lang: string, country: string) => quoteInputSchema.parse({
    lang, currency: 'EUR', customer: { company: 'Großmann AG', name: 'Eva Weiß', email: 'e@example.ch', vat: '', vatStatus: 'none', street: '', postcode: '', city: '', country },
    choices: { kind: 'configurator', hosting: 'essential', conf: { ...CONF_START, size: 'free', parts: ['quote'], own: [{ group: 'documents', text: 'Maßblatt' }] } },
  });
  it('for a Swiss client have no ß, and OPS still recognises a wish', () => {
    const c = quoteContent(input('de', 'CH'));
    expect(c.onRequest.at(-1)).toMatchObject({ name: 'Massblatt', wish: 'Maßblatt' });
    expect(JSON.stringify({ ...c, onRequest: c.onRequest.map((o) => o.name) })).not.toContain('ß');
    expect(JSON.stringify(quoteContent(input('de', 'DE')))).toContain('ß');
  });
  it('for an American client say tax', () => {
    expect(quoteContent(input('en', 'US')).copy.totalText).toBe('Excluding tax');
    for (const lang of QUOTE_LANGS) expect(quoteContent(input(lang, 'BE'))).toEqual(quoteContent({ ...input(lang, 'BE'), customer: undefined }));
  });
});
