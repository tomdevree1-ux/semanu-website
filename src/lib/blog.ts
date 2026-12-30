import { CASE_STUDIES } from '@/content/caseStudies';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { env } from '@/lib/env';
import { today } from '@/lib/publish';

/**
 * Minimal file-based blog: Markdown with frontmatter in `content/blog/`.
 * Filename convention: `<slug>.<locale>.md` (e.g. `getting-found-by-ai.de.md`).
 *
 * This is the lightweight "best practice" start. If non-technical editors need
 * to publish later, swap this module for a CMS without touching the pages.
 */
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export type PostMeta = {
  slug: string;
  locale: string;
  title: string;
  description: string;
  date: string;
  /** Optional last-updated date (frontmatter `updated`); falls back to `date`. */
  updated: string;
  author: string;
  authorImage: string;
  cover: string;
  /** Optional description of the cover image (frontmatter `coverAlt`); falls back to the title. */
  coverAlt: string;
  /** Show the cover in a taller 16:9 frame, for a picture that may not be cropped (frontmatter `coverTall`). */
  coverTall: boolean;
  /** Zooms in on the middle of the cover in the overview only, for a picture with a small subject (frontmatter `coverZoom`, 1.3 = 30% closer). */
  coverZoom: number;
  /** Optional extra schema.org type next to BlogPosting (frontmatter `articleType`). */
  articleType: string;
  /** Optional shorter title for search results (frontmatter `seoTitle`); the H1 keeps `title`. */
  seoTitle: string;
  /** Optional list of cited source URLs (frontmatter `citations`), for schema.org `citation`. */
  citations: string[];
  /** Reading time in whole minutes, at 200 words a minute. */
  minutes: number;
};

/**
 * Scheduled publishing. The site is built at deploy time, so a post whose `date`
 * lies in the future is left out of every list, the sitemap and llms.txt, and its
 * page answers 404 until a build on or after that date (Europe/Brussels).
 * Staging (acc.semanu.eu, noindex) shows scheduled posts so they can be checked.
 */
function isPublishedDate(date: string): boolean {
  return !env.isProduction || !date || date <= today();
}

function parseFilename(file: string): { slug: string; locale: string } | null {
  const m = file.match(/^(.+)\.([a-z]{2})\.md$/);
  return m ? { slug: m[1], locale: m[2] } : null;
}

function toMeta(slug: string, locale: string, data: Record<string, unknown>, content: string): PostMeta {
  return {
    slug,
    locale,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date: String(data.date ?? ''),
    updated: String(data.updated ?? data.date ?? ''),
    author: String(data.author ?? ''),
    authorImage: String(data.authorImage ?? ''),
    cover: String(data.cover ?? ''),
    coverAlt: String(data.coverAlt ?? ''),
    coverTall: data.coverTall === true,
    coverZoom: Number(data.coverZoom) || 1,
    articleType: String(data.articleType ?? ''),
    seoTitle: String(data.seoTitle ?? ''),
    citations: Array.isArray(data.citations) ? data.citations.map(String) : [],
    minutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 200)),
  };
}

export function getAllPosts(locale: string): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .map((file) => ({ file, parsed: parseFilename(file) }))
    .filter((x): x is { file: string; parsed: { slug: string; locale: string } } =>
      x.parsed !== null && x.parsed.locale === locale,
    )
    .map(({ file, parsed }) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      return toMeta(parsed.slug, locale, data, content);
    })
    .filter((p) => isPublishedDate(p.date))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(
  locale: string,
  slug: string,
): Promise<{ meta: PostMeta; html: string; headings: Heading[] } | null> {
  const file = path.join(BLOG_DIR, `${slug}.${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const meta = toMeta(slug, locale, data, content);
  if (!isPublishedDate(meta.date)) return null;
  const { html, headings } = addHeadingIds(unlinkUnpublished(await marked.parse(content), locale));
  return { meta, html, headings };
}

export type Heading = { id: string; text: string };

/**
 * Gives every h2 a stable id (so the table of contents and shared links can jump
 * to it) and returns the list of h2 headings in reading order.
 */
function addHeadingIds(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2(?: id="[^"]*")?>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').trim();
    const base =
      text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'section';
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    headings.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, headings };
}

/** True when a post exists in this locale and its publication date has passed. */
export function isPostPublished(locale: string, slug: string): boolean {
  return getAllPosts(locale).some((p) => p.slug === slug);
}

/**
 * A paragraph that links to a post that is not published yet is left out, so an
 * older article can already point to a scheduled one without a 404 or a dangling
 * reference. Any other link to such a post becomes plain text.
 */
function unlinkUnpublished(html: string, locale: string): string {
  const published = new Set(getAllPosts(locale).map((p) => p.slug));
  // A case that is still a draft counts as not published either.
  const drafts = CASE_STUDIES.filter((c) => env.isProduction && c.draft).map((c) => `/references/${c.slug}"`);
  const link = /<a href="(?:\/[a-z]{2})?\/blog\/([^"#?/]+)"[^>]*>([\s\S]*?)<\/a>/g;
  const pointsAtUnpublished = (fragment: string) =>
    [...fragment.matchAll(link)].some((m) => !published.has(m[1]));
  return html
    .replace(/<p>[\s\S]*?<\/p>\n?/g, (para) => (pointsAtUnpublished(para) || drafts.some((d) => para.includes(d)) ? '' : para))
    .replace(link, (match, slug: string, text: string) => (published.has(slug) ? match : text));
}
