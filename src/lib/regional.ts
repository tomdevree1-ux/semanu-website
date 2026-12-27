// Words that differ per country within one language (Tom, 27 December 2026). The page keeps
// its address and its text in the source, which is what a search engine reads; these words
// change for the visitor and in the documents for a client from that country.

export type Region = 'CH' | 'NL' | 'US';
type Rule = [RegExp, string];

/** Region, and the language it applies to. A replaced text never matches again. */
const RULES: Record<Region, { lang: string; tag: string; rules: Rule[] }> = {
  // Switzerland does not use the ß.
  CH: { lang: 'de', tag: 'de-CH', rules: [[/ß/g, 'ss']] },
  // Belgium says kmo, the Netherlands says mkb. A kmo is one company, the mkb is all of them.
  NL: {
    lang: 'nl', tag: 'nl-NL',
    rules: [
      [/\bgeen enkele kmo\b(?!['’-])/g, 'geen enkel mkb-bedrijf'],
      [/\bde kmo\b(?!['’-])/g, 'het mkb-bedrijf'],
      [/\bkmo['’]s\b/g, 'mkb-bedrijven'], [/\bKmo['’]s\b/g, 'Mkb-bedrijven'],
      [/\bkmo-/g, 'mkb-'], [/\bKmo-/g, 'Mkb-'],
      [/\bkmo\b/g, 'mkb-bedrijf'], [/\bKmo\b/g, 'Mkb-bedrijf'],
    ],
  },
  // There is no VAT in the United States. A VAT number keeps its name.
  US: { lang: 'en', tag: 'en-US', rules: [[/\b(excluding|excl\.|exclusive of|including|incl\.|inclusive of) VAT\b(?! number)/gi, '$1 tax']] },
};

const isRegion = (s: string): s is Region => Object.hasOwn(RULES, s);

/** The variant for a country, or null when the language has none there. */
export function regionOf(country: string | null | undefined, lang: string): Region | null {
  const c = String(country ?? '').toUpperCase().replace(/^LI$/, 'CH');
  return isRegion(c) && RULES[c].lang === lang ? c : null;
}
export const regionTag = (r: Region) => RULES[r].tag;
export const regional = (text: string, r: Region | null) => (r ? RULES[r].rules.reduce((s, [from, to]) => s.replace(from, to), text) : text);

/** Every text in an object. `keep`: fields that hold what a client typed, to recognise it by. */
export function regionalDeep<T>(value: T, r: Region | null, keep: string[] = []): T {
  if (!r) return value;
  if (typeof value === 'string') return regional(value, r) as T;
  if (Array.isArray(value)) return value.map((v) => regionalDeep(v, r, keep)) as T;
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, keep.includes(k) ? v : regionalDeep(v, r, keep)])) as T;
  }
  return value;
}

const US_ZONES = /^(America\/(New_York|Detroit|Chicago|Menominee|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Nome|Yakutat|Metlakatla|Adak|Indianapolis|Louisville|Fort_Wayne|(Indiana|Kentucky|North_Dakota)\/.+)|Pacific\/Honolulu|US\/.+)$/;

/** Country by the clock of the device: nothing to look up, nothing to send. */
export function countryOfZone(zone: string): string | null {
  if (/^Europe\/(Zurich|Vaduz|Busingen)$/.test(zone)) return 'CH';
  if (zone === 'Europe/Amsterdam') return 'NL';
  return US_ZONES.test(zone) ? 'US' : null;
}

/** In the browser. On staging ?land=NL shows another country, as it does for the prices. */
export function browserRegion(lang: string): Region | null {
  const asked = /^(acc\.|localhost)/.test(location.hostname) ? new URLSearchParams(location.search).get('land') : null;
  return regionOf(asked ?? countryOfZone(Intl.DateTimeFormat().resolvedOptions().timeZone), lang);
}
