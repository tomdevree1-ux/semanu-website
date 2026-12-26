import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import { getAllPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';
import { serviceLinks, type ServicesLocale } from '@/content/services';

// Descriptive page title (Tom, December 2026) instead of the bare nav label.
const BLOG_TITLE: Record<string, string> = {
  nl: 'Blog over configuratoren, bedrijfssoftware en AI',
  en: 'Blog on configurators, business software and AI',
  de: 'Blog über Konfiguratoren, Unternehmenssoftware und AI',
  fr: 'Blog sur les configurateurs, les logiciels d’entreprise et l’AI',
  es: 'Blog sobre configuradores, software empresarial y AI',
};

/** Articles in the list beside the newest one. */
const RECENT = 4;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tb = await getTranslations({ locale, namespace: 'blog' });
  return pageMetadata({
    title: BLOG_TITLE[locale] ?? `${t('blog')}`,
    description: tb('metaDescription'),
    path: '/blog',
    locale,
  });
}

function formatDate(date: string, locale: string) {
  if (!date) return '';
  const d = new Date(date);
  return Number.isNaN(d.getTime())
    ? date
    : new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(d);
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  const posts = getAllPosts(locale);
  // The front page: the newest article large, the next four beside it, the rest below.
  const [latest, ...others] = posts;
  const recent = others.slice(0, RECENT);
  const rest = others.slice(RECENT);
  // The blog is small; the two service pages below give readers a next step and
  // give the index real substance next to the post list.
  const services = serviceLinks(
    (['de', 'fr', 'en', 'es', 'nl'].includes(locale) ? locale : 'en') as ServicesLocale,
  );

  // A Blog collection node + an ItemList of the posts so search + AI can read the
  // index as a list of articles, with the publisher tied to the single org @id.
  const blogUrl = `${env.siteUrl}/${locale}/blog`;
  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${blogUrl}#blog`,
    name: `${t('title')}`,
    description: t('intro'),
    url: blogUrl,
    inLanguage: locale,
    isPartOf: { '@id': `${env.siteUrl}/#website` },
    publisher: { '@id': `${env.siteUrl}/#organization` },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${blogUrl}/${post.slug}`,
      datePublished: post.date || undefined,
    })),
  };
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: posts.map((post, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: post.title,
      url: `${blogUrl}/${post.slug}`,
    })),
  };

  return (
    <SiteShell>
      <JsonLd data={[blogLd, itemListLd]} />
      {/* Front page: a large title, the newest article on navy and the next ones as a list. No photo. */}
      <section className="bg-paper pb-[clamp(64px,7vw,104px)] pt-[clamp(32px,3.8vw,56px)] text-ink">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <h1 className="font-display text-[clamp(72px,11vw,152px)] font-semibold leading-[0.86] tracking-[-0.055em] text-navy">
              {t('title')}
            </h1>
            <p className="max-w-[44ch] text-[clamp(17px,1.35vw,20px)] leading-[1.55] text-ink-soft">{t('intro')}</p>
          </div>
          {!latest ? (
            <p className="mt-14 text-ink-soft">{t('empty')}</p>
          ) : (
            <>
              <div className="mt-[clamp(40px,4vw,56px)] grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                <Link
                  href={`/blog/${latest.slug}`}
                  className="group flex flex-col rounded-[24px] bg-navy p-[clamp(26px,3.1vw,46px)] text-white lg:min-h-[452px]"
                >
                  <p className="text-[16px] font-semibold text-mint">{t('latest')}</p>
                  <h2 className="mt-5 text-balance break-words font-display text-[clamp(28px,3.7vw,53px)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                    {latest.title}
                  </h2>
                  <p className="mb-8 mt-5 max-w-[54ch] text-[clamp(16px,1.25vw,18px)] leading-relaxed text-paper/80">{latest.description}</p>
                  <span className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4">
                    <span className="btn btn-spark">
                      {t('readMore')} <span aria-hidden className="btn-arrow" />
                    </span>
                    <span className="text-[16px] text-paper/80">
                      <time dateTime={latest.date}>{formatDate(latest.date, locale)}</time>, {t('minutes', { count: latest.minutes })}
                    </span>
                  </span>
                </Link>
                {recent.length > 0 && (
                  <div className="flex flex-col rounded-[24px] border border-[var(--line)] bg-white px-[clamp(24px,2.5vw,36px)] pb-5 pt-[clamp(26px,2.5vw,36px)]">
                    <h2 className="font-display text-[24px] font-semibold leading-tight tracking-[-0.025em] text-navy">{t('alsoRecent')}</h2>
                    <ul className="mt-1.5 flex grow flex-col justify-between">
                      {recent.map((post) => (
                        <li key={post.slug} className="border-t border-[var(--line)] first:border-t-0">
                          <Link href={`/blog/${post.slug}`} className="group block py-4">
                            <h3 className="font-display text-[clamp(18px,1.4vw,20px)] font-semibold leading-tight tracking-[-0.02em] text-navy group-hover:text-mint-deep">
                              {post.title}
                            </h3>
                            <p className="mt-1.5 text-[15px] text-ink-soft">
                              <time dateTime={post.date}>{formatDate(post.date, locale)}</time>, {t('minutes', { count: post.minutes })}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* The rest: three columns with cover thumbnails. */}
              <div className="mt-[clamp(36px,3.6vw,52px)] grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[var(--line)] bg-paper-2">
                      {post.cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.cover}
                          alt={post.coverAlt || post.title}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500"
                        />
                      ) : null}
                    </div>
                    <time className="mt-5 text-sm text-ink-soft">
                      {formatDate(post.date, locale)}
                    </time>
                    <h2 className="mt-2 font-display text-[clamp(20px,1.6vw,24px)] font-semibold leading-[1.15] tracking-[-0.02em] text-navy group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{post.description}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Next step: title left (4/12), the two service cards right (8/12). */}
      <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)] lg:col-span-4">
            {t('servicesTitle')}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {services.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="group flex min-h-[260px] flex-col rounded-[28px] border border-[var(--line)] p-[clamp(28px,2.6vw,40px)] transition-shadow hover:shadow-[var(--shadow-pop)]"
                style={{ backgroundImage: 'linear-gradient(180deg, var(--color-line-blue) 0%, var(--color-white) 68%)' }}
              >
                <span className="mt-auto font-display text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.02em] text-navy">{s.title}</span>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.short}</p>
                <span className="mt-6 text-sm text-red">
                  {t('readMore')}{' '}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
