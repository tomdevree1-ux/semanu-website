import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

// Postcode -> places, from GeoNames (scripts/postcodes.mjs). On our own server, so it
// answers at once and nobody else sees what is typed.

const COUNTRIES = ['BE', 'NL', 'LU', 'DE', 'FR', 'CH', 'LI', 'AT', 'ES', 'IT', 'DK', 'SE', 'NO'];
const loaded = new Map<string, Record<string, string[]>>();

/** GeoNames has the French names of Belgian cities that have a Dutch name too. */
const DUTCH: Record<string, string> = {
  Bruxelles: 'Brussel', Laeken: 'Laken', Schaerbeek: 'Schaarbeek', Etterbeek: 'Etterbeek', Ixelles: 'Elsene', 'Saint-Gilles': 'Sint-Gillis', Anderlecht: 'Anderlecht',
  'Molenbeek-Saint-Jean': 'Sint-Jans-Molenbeek', 'Berchem-Sainte-Agathe': 'Sint-Agatha-Berchem', Evere: 'Evere', 'Woluwe-Saint-Pierre': 'Sint-Pieters-Woluwe',
  Auderghem: 'Oudergem', 'Watermael-Boitsfort': 'Watermaal-Bosvoorde', Uccle: 'Ukkel', Forest: 'Vorst', 'Woluwe-Saint-Lambert': 'Sint-Lambrechts-Woluwe',
  'Saint-Josse-Ten-Noode': 'Sint-Joost-ten-Node', Liège: 'Luik', Namur: 'Namen', Mons: 'Bergen', Tournai: 'Doornik',
};

function table(country: string): Record<string, string[]> {
  const known = loaded.get(country);
  if (known) return known;
  let places: Record<string, string[]> = {};
  try {
    places = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', 'postcodes', `${country}.json`), 'utf8'));
  } catch (err) {
    console.error('[address] no postcodes for', country, err);
  }
  loaded.set(country, places);
  return places;
}

/** "1271 AB" -> "1271" (the Dutch list has the digits only), "L-1234" -> "1234". */
export function postcodeKey(country: string, postcode: string): string {
  const code = postcode.toUpperCase().replace(new RegExp(`^${country}-|^[A-Z]-`), '').replace(/[\s-]/g, '');
  return country === 'NL' ? code.slice(0, 4) : code;
}

/** Places of a postcode, the most likely one first. Empty when unknown. */
export function placesOf(country: string, postcode: string, locale = 'nl'): string[] {
  if (!COUNTRIES.includes(country)) return [];
  const found = table(country)[postcodeKey(country, postcode)] ?? [];
  return country === 'BE' && locale === 'nl' ? found.map((p) => DUTCH[p] ?? p) : found;
}
