import 'server-only';
import { postcodeKey } from './places';

// Street suggestions from Photon, the open search service on OpenStreetMap (komoot, Germany).
// Our server asks, so Photon never sees the visitor. It is a help only: any error is an empty list.

export type Street = { street: string; postcode: string; city: string };

const cache = new Map<string, Street[]>();
const same = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;

type Feature = { properties?: { name?: string; postcode?: string; city?: string; locality?: string; countrycode?: string } };

/** Streets that match what is typed, in the postcode or city when that is known. */
export function pickStreets(features: Feature[], country: string, postcode: string, city: string): Street[] {
  const key = postcode && postcodeKey(country, postcode);
  const all = features
    .map((f) => f.properties ?? {})
    .filter((p) => p.name && p.countrycode === country)
    .map((p) => ({ street: p.name!, postcode: p.postcode ?? '', city: p.city ?? p.locality ?? '' }));
  const near = key || city ? all.filter((s) => (key && postcodeKey(country, s.postcode) === key) || (city && same(s.city, city))) : all;
  const seen = new Set<string>();
  return near.filter((s) => {
    const id = `${s.street}|${key || city ? '' : s.city}`.toLowerCase();
    return !seen.has(id) && seen.add(id);
  }).slice(0, 6);
}

export async function streetsLike(country: string, text: string, postcode = '', city = ''): Promise<Street[]> {
  // The house number is not part of the street.
  const street = text.replace(/\s+\d.*$/, '').trim();
  if (street.length < 3) return [];
  const id = [country, street, postcode, city].join('|').toLowerCase();
  const known = cache.get(id);
  if (known) return known;
  const q = new URLSearchParams({ q: [street, postcode && postcodeKey(country, postcode), city].filter(Boolean).join(' '), layer: 'street', limit: '20', countrycode: country });
  try {
    const res = await fetch(`https://photon.komoot.io/api/?${q}`, { signal: AbortSignal.timeout(2500), headers: { 'User-Agent': 'semanu.eu address help (hello@semanu.eu)' } });
    if (!res.ok) return [];
    const streets = pickStreets(((await res.json()) as { features?: Feature[] }).features ?? [], country, postcode, city);
    if (cache.size > 500) cache.clear();
    cache.set(id, streets);
    return streets;
  } catch {
    return [];
  }
}
