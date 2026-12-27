import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

/**
 * Internal links of every blog post, per locale (rule in CLAUDE.md, Tom, 23 Dec 2026).
 * Read from the Markdown itself, so scheduled posts are checked before they go live.
 */
const DIR = path.join(process.cwd(), 'content', 'blog');
/** Posts dated from here on need links from two other posts; older ones need one. */
const NEW_RULE_FROM = '2027-01-01';
/** Older AI strategy posts that will be merged into ai-roadmap with a redirect. */
const TO_BE_MERGED = new Set([
  'ai-finance-automation',
  'ai-budgets',
  'ai-first-digital-business',
  'ai-data-silos',
  'business-data-for-ai',
]);

type Post = { slug: string; date: string; blogs: Set<string>; services: number };

function posts(locale: string): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(`.${locale}.md`))
    .map((f) => {
      const slug = f.slice(0, -`.${locale}.md`.length);
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
      const hrefs = [...content.matchAll(/\]\((\/[^)\s]+)\)|href="(\/[^"]+)"/g)].map((m) => m[1] ?? m[2]);
      const inLocale = (kind: string) =>
        hrefs.filter((h) => h.startsWith(`/${locale}/${kind}/`)).map((h) => h.split('/')[3].split(/[?#]/)[0]);
      return {
        slug,
        date: String(data.date ?? ''),
        blogs: new Set(inLocale('blog').filter((s) => s !== slug)),
        services: inLocale('services').length,
      };
    });
}

describe.each(['nl', 'en', 'de', 'fr', 'es'])('internal blog links (%s)', (locale) => {
  const all = posts(locale);
  const slugs = new Set(all.map((p) => p.slug));

  it('has no link to a post that does not exist', () => {
    expect(all.flatMap((p) => [...p.blogs].filter((s) => !slugs.has(s)).map((s) => `${p.slug} -> ${s}`))).toEqual([]);
  });

  it('links every post to a service page', () => {
    expect(all.filter((p) => p.services === 0).map((p) => p.slug)).toEqual([]);
  });

  it('links every post to a related post', () => {
    expect(all.filter((p) => !TO_BE_MERGED.has(p.slug) && p.blogs.size === 0).map((p) => p.slug)).toEqual([]);
  });

  it('gives every post enough incoming links', () => {
    const short = all
      .filter((p) => !TO_BE_MERGED.has(p.slug))
      .map((p) => ({ slug: p.slug, has: all.filter((q) => q.blogs.has(p.slug)).length, needs: p.date >= NEW_RULE_FROM ? 2 : 1 }))
      .filter((x) => x.has < x.needs);
    expect(short).toEqual([]);
  });

  // Not in the menu (Tom, 27 December 2026): visitors and search engines reach it from the footer and the blogs.
  it('leads to the custom ERP page from at least four posts', () => {
    const from = fs.readdirSync(DIR).filter((f) => f.endsWith(`.${locale}.md`) && fs.readFileSync(path.join(DIR, f), 'utf8').includes(`/${locale}/services/custom-erp`));
    expect(from.length).toBeGreaterThanOrEqual(4);
  });
});
