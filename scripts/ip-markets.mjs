// Builds data/ip-markets.bin: which IP ranges belong to a market outside the euro
// (src/lib/pricing/markets.ts). Source: @ip-location-db/geo-whois-asn-country, CC0.
// Refresh a few times a year:
//   npm pack @ip-location-db/geo-whois-asn-country && tar xzf ip-location-db-*.tgz
//   node scripts/ip-markets.mjs package
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) throw new Error('usage: node scripts/ip-markets.mjs <folder with the csv files>');
const source = fs.readFileSync(new URL('../src/lib/pricing/markets.ts', import.meta.url), 'utf8');
const list = source.slice(source.indexOf('MARKETS = {'), source.indexOf('} as const'));
const codes = [...list.matchAll(/([A-Z]{2}): '/g)].map((m) => m[1]);

/** Sorted [start, market] pairs; market 0 = euro or unknown. Neighbours are merged. */
function ranges(file, parse, one) {
  const out = [];
  let end = null;
  const push = (start, m) => {
    if (out.length && out[out.length - 1][1] === m) return;
    if (out.length && out[out.length - 1][0] === start) out.pop();
    out.push([start, m]);
  };
  for (const line of fs.readFileSync(path.join(dir, file), 'utf8').split('\n')) {
    const [a, b, country] = line.trim().split(',');
    if (!country) continue;
    const start = parse(a);
    if (end !== null && start > end + one) push(end + one, 0);
    push(start, codes.indexOf(country) + 1);
    end = parse(b);
  }
  return out;
}
const v4 = ranges('geo-whois-asn-country-ipv4-num.csv', Number, 1);
const v6 = ranges('geo-whois-asn-country-ipv6-num.csv', (s) => BigInt(s) >> 64n, 1n);
const buf = Buffer.alloc(8 + v6.length * 8 + v4.length * 4 + v6.length + v4.length);
buf.writeUInt32LE(v6.length, 0);
buf.writeUInt32LE(v4.length, 4);
let at = 8;
for (const [s] of v6) at = buf.writeBigUInt64LE(s, at);
for (const [s] of v4) at = buf.writeUInt32LE(s, at);
for (const [, m] of v6) at = buf.writeUInt8(m, at);
for (const [, m] of v4) at = buf.writeUInt8(m, at);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ip-markets.bin', buf);
console.log(`data/ip-markets.bin: ${v4.length} IPv4 and ${v6.length} IPv6 ranges, ${(buf.length / 1024).toFixed(0)} KB`);
