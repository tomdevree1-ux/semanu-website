import { READ_NEXT, type ReadNextPage } from '@/content/readNext';
import { getAllPosts } from '@/lib/blog';
import { ReadNextCards } from './ReadNextCards';

const TITLE: Record<string, string> = { nl: 'Lees ook', en: 'Read next', de: 'Lesen Sie auch', fr: 'À lire aussi', es: 'Lea también' };

/** Articles that go deeper than the page, under its questions. A post that is not out yet stays away. */
export function ReadNext({ locale, page }: { locale: string; page: ReadNextPage }) {
  const all = getAllPosts(locale);
  const posts = READ_NEXT[page].flatMap((slug) => all.filter((p) => p.slug === slug));
  if (!posts.length) return null;
  return (
    <div className="mt-[clamp(28px,3vw,44px)]">
      {/* A label, not a heading: it is the same on every page (scripts/seo-cannibalisation.mjs). */}
      <p id="read-next" className="font-display text-[clamp(20px,1.7vw,26px)] font-semibold tracking-[-0.02em] text-navy">{TITLE[locale] ?? TITLE.en}</p>
      <ReadNextCards
        page={page}
        labelId="read-next"
        posts={posts.map(({ slug, title, description, cover, coverAlt }) => ({ slug, title, description, cover, coverAlt }))}
      />
    </div>
  );
}
