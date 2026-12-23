// IndexNow ping: tells Bing (and every IndexNow partner) which URLs changed.
// ChatGPT search and Microsoft Copilot lean on the Bing index, so a fresh Bing
// index helps AI visibility too. Google ignores IndexNow (use Search Console).
//
// Setup: done (December 2026). The key is public/<key>.txt (file content = the key).
//
// Usage:
//   INDEXNOW_KEY=... node scripts/indexnow-ping.mjs                          # core pages
//   INDEXNOW_KEY=... node scripts/indexnow-ping.mjs https://www.semanu.eu/nl/x  # specific URLs
//
// Run it after a production deploy only (never for acc.semanu.eu).

import { readdirSync, readFileSync } from 'node:fs';

// The key is public by design (Bing fetches it from /<key>.txt), so it lives in
// public/ and the script reads it there; INDEXNOW_KEY still overrides it.
function keyFromPublic() {
  const file = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  return file ? readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8').trim() : '';
}
const KEY = (process.env.INDEXNOW_KEY ?? '').trim() || keyFromPublic();
if (!KEY) {
  console.error('No IndexNow key (public/<key>.txt or INDEXNOW_KEY); nothing pinged.');
  process.exit(1);
}
const HOST = 'www.semanu.eu';
const BASE = `https://${HOST}`;

const CORE_PAGES = ['/nl', '/en', '/de', '/fr', '/nl/references', '/nl/blog', '/nl/contact', '/nl/faq'].map(
  (p) => `${BASE}${p}`,
);

// No arguments: every URL in the live sitemap (all languages), else the core pages.
async function sitemapUrls() {
  try {
    const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
  } catch {
    return [];
  }
}
const args = process.argv.slice(2);
const fromSitemap = args.length ? [] : await sitemapUrls();
const urlList = args.length > 0 ? args : fromSitemap.length ? fromSitemap : CORE_PAGES;

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
});

// 200 = processed, 202 = accepted (key check pending). Both are success.
console.log(`IndexNow: ${res.status} ${res.statusText}, ${urlList.length} URLs`);
if (res.status >= 400) {
  console.error(await res.text());
  process.exit(1);
}
