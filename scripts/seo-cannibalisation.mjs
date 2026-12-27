// SEO check: no keyword cannibalisation between public pages (Tom, December 2026).
// Two pages must never target the same search query, otherwise Google picks one
// itself and buries the other. That is a property of the whole set of pages, so
// it is checked over all pages at once, on what Google really gets: the HTML of
// every URL in the sitemap of the given site.
//
// Rules, per language:
//   1. no two pages with the same title
//   2. no two pages with the same meta description
//   3. no two titles that share 75 % or more of their content words
//      (stop words and the brand do not count; share of the shorter title). A title
//      with fewer than two content words ("Over SEMANU") claims no query, and the
//      blog index is a hub that lists articles, so neither takes part in rule 3.
//   4. no two pages with the same H1, and no two service or product pages with the same
//      H2 or H3: every title answers something only that page answers.
//
// Usage:
//   node scripts/seo-cannibalisation.mjs https://acc.semanu.eu   # before going live
//   node scripts/seo-cannibalisation.mjs                          # live site
// Exit code 1 on a collision. deploy.sh runs it against acc before a live deploy.

const BASE = (process.argv[2] || 'https://www.semanu.eu').replace(/\/$/, '');
const THRESHOLD = 0.75;

// Pairs of path fragments that may share keywords on purpose (keep this empty if you can).
const ALLOWED = [
  // "ERP op maat laten bouwen" and "Bedrijfssoftware op maat laten bouwen" share the
  // verbs but name a different product, so each wins its own query.
  ['/services/custom-erp', '/services/business-software'],
];

const STOP = new Set([
  'semanu', 'semanu.eu',
  'voor', 'van', 'en', 'de', 'het', 'een', 'je', 'jouw', 'uw', 'met', 'in', 'op', 'wat', 'hoe', 'als', 'naar', 'bij', 'zo',
  'the', 'for', 'and', 'of', 'your', 'you', 'a', 'to', 'with', 'what', 'how', 'on', 'in', 'as', 'is',
  'und', 'für', 'die', 'der', 'das', 'ein', 'eine', 'ihre', 'ihr', 'mit', 'was', 'wie', 'zur', 'zum', 'von', 'im', 'sie',
  'et', 'pour', 'les', 'des', 'un', 'une', 'la', 'le', 'vos', 'votre', 'du', 'au', 'aux', "l'", 'comment',
  'y', 'para', 'los', 'las', 'el', 'del', 'su', 'sus', 'con', 'por', 'qué', 'cómo',
]);

const keywords = (title) =>
  new Set(
    title
      .toLowerCase()
      .replace(/[’']/g, ' ')
      .replace(/[|·–—:?¿!¡,.()«»"]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w)),
  );

function overlap(a, b) {
  const A = keywords(a), B = keywords(b);
  if (Math.min(A.size, B.size) < 2) return 0;
  let shared = 0;
  for (const w of A) if (B.has(w)) shared++;
  return shared / Math.min(A.size, B.size);
}

const allowed = (a, b) => ALLOWED.some(([x, y]) => (a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x)));
// The ERP builder opens the price wizard of the configurator page: the same questions on purpose.
const sharesWizard = (a, b) => [a, b].every((p) => /\/services\/(custom-erp|3d-configurators)$/.test(p));
const isHub = (path) => /^\/[a-z]{2}\/blog\/?$/.test(path);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();

// acc.semanu.eu is behind basic auth only if configured; pass SEO_CHECK_AUTH=user:pass then.
const headers = process.env.SEO_CHECK_AUTH ? { Authorization: `Basic ${Buffer.from(process.env.SEO_CHECK_AUTH).toString('base64')}` } : {};

const sitemap = await (await fetch(`${BASE}/sitemap.xml`, { headers })).text();
// The sitemap lists live URLs; check them on the host that was asked for.
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https:\/\/www\.semanu\.eu/, BASE));
if (!urls.length) {
  console.error(`No URLs in ${BASE}/sitemap.xml`);
  process.exit(1);
}

const pages = [];
for (let i = 0; i < urls.length; i += 8) {
  const batch = await Promise.all(
    urls.slice(i, i + 8).map(async (u) => {
      try {
        const html = await (await fetch(u, { headers })).text();
        if (/<meta name="robots"[^>]*noindex/i.test(html) && !/acc\.|localhost/.test(BASE)) return null;
        const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
        const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
        const path = u.replace(BASE, '');
        const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0].replace(/<script[\s\S]*?<\/script>/g, '');
        const heads = [...main.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [m[1], decode(m[2].replace(/<[^>]+>/g, '')).toLowerCase()]);
        const h1 = heads.filter(([n]) => n === '1').map(([, t]) => t);
        const subs = new Set(heads.filter(([n]) => n !== '1').map(([, t]) => t));
        return { path, lang: path.split('/')[1] || '?', title, desc, h1, subs };
      } catch {
        return null;
      }
    }),
  );
  pages.push(...batch.filter(Boolean));
}

// An empty set would pass every rule, so treat it as a failure.
if (!pages.length) {
  console.error(`Could not read a single indexable page on ${BASE}`);
  process.exit(1);
}

const problems = [];
for (const lang of [...new Set(pages.map((p) => p.lang))]) {
  const set = pages.filter((p) => p.lang === lang && p.title);
  const seenTitle = new Map(), seenDesc = new Map();
  for (const p of set) {
    if (seenTitle.has(p.title)) problems.push(`${lang}: same title on ${p.path} and ${seenTitle.get(p.title)}\n    "${p.title}"`);
    else seenTitle.set(p.title, p.path);
    if (p.desc && seenDesc.has(p.desc)) problems.push(`${lang}: same description on ${p.path} and ${seenDesc.get(p.desc)}`);
    else if (p.desc) seenDesc.set(p.desc, p.path);
  }
  for (let i = 0; i < set.length; i++)
    for (let j = i + 1; j < set.length; j++) {
      const a = set[i], b = set[j];
      for (const t of a.h1) if (t && b.h1.includes(t)) problems.push(`${lang}: same H1 on ${a.path} and ${b.path}\n    "${t}"`);
      if (a.path.includes('/services/') && b.path.includes('/services/') && !sharesWizard(a.path, b.path))
        for (const t of a.subs) if (b.subs.has(t)) problems.push(`${lang}: same heading on ${a.path} and ${b.path}\n    "${t}"`);
      if (isHub(a.path) || isHub(b.path) || allowed(a.path, b.path)) continue;
      const score = overlap(a.title, b.title);
      if (score >= THRESHOLD)
        problems.push(`${lang}: ${a.path} <> ${b.path} (${Math.round(score * 100)}% shared keywords)\n    "${a.title}"\n    "${b.title}"`);
    }
}

console.log(`SEO cannibalisation check on ${BASE}: ${pages.length} pages`);
if (problems.length) {
  console.error(`\n${problems.length} collision(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('OK: no two pages claim the same search query.');
