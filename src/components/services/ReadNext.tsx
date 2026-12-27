import { Link } from '@/i18n/navigation';
import { getAllPosts } from '@/lib/blog';

const TITLE: Record<string, string> = { nl: 'Lees ook', en: 'Read next', de: 'Lesen Sie auch', fr: 'À lire aussi', es: 'Lea también' };

/** Articles that go deeper than the page, under its questions. A post that is not out yet stays away. */
export function ReadNext({ locale, slugs }: { locale: string; slugs: string[] }) {
  const all = getAllPosts(locale);
  const posts = slugs.flatMap((slug) => all.filter((p) => p.slug === slug));
  if (!posts.length) return null;
  return (
    <div className="mt-[clamp(28px,3vw,44px)]">
      {/* A label, not a heading: it is the same on every page (scripts/seo-cannibalisation.mjs). */}
      <p id="read-next" className="font-display text-[clamp(20px,1.7vw,26px)] font-semibold tracking-[-0.02em] text-navy">{TITLE[locale] ?? TITLE.en}</p>
      <ul aria-labelledby="read-next" className="mt-4 grid gap-4 md:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group block h-full rounded-[20px] border border-[var(--line)] bg-white p-[clamp(20px,1.8vw,28px)] transition-colors hover:border-mint-deep">
              <span className="block text-[18px] font-semibold leading-snug text-mint-deep underline-offset-4 group-hover:underline">{p.title}</span>
              <span className="mt-2 block text-[16px] leading-relaxed text-ink-soft">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
