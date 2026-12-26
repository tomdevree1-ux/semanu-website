// Builds data/postcodes/<COUNTRY>.json: postcode -> places, for the address fields
// (src/lib/address). Source: GeoNames postal codes, CC BY 4.0, https://www.geonames.org.
//   node scripts/postcodes.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const COUNTRIES = ['BE', 'NL', 'LU', 'DE', 'FR', 'CH', 'LI', 'AT', 'ES', 'IT', 'DK', 'SE', 'NO'];
const out = path.join(import.meta.dirname, '..', 'data', 'postcodes');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'postcodes-'));
fs.mkdirSync(out, { recursive: true });

for (const cc of COUNTRIES) {
  const zip = path.join(tmp, `${cc}.zip`);
  const res = await fetch(`https://download.geonames.org/export/zip/${cc}.zip`);
  if (!res.ok) throw new Error(`${cc}: ${res.status}`);
  fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
  const text = execFileSync('unzip', ['-p', zip, `${cc}.txt`], { maxBuffer: 64e6 }).toString('utf8');
  const places = {};
  for (const line of text.split('\n')) {
    const [, code, full] = line.split('\t');
    if (!code || !full || /cedex/i.test(code + full)) continue;
    const name = full.replace(/\s+\d.*$/, ''); // "Bern 94", "Paris 01"
    const key = code.toUpperCase().replace(/^L-|[\s-]/g, '');
    (places[key] ??= []).includes(name) || places[key].push(name);
  }
  fs.writeFileSync(path.join(out, `${cc}.json`), JSON.stringify(places));
  console.log(cc, Object.keys(places).length);
}
fs.rmSync(tmp, { recursive: true });
