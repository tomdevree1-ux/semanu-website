import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { routing } from '@/i18n/routing';
import { getAllPosts, getPost } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';
import { serviceLinks, type ServicesLocale } from '@/content/services';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const post of getAllPosts(locale)) {
      params.push({ locale, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  // Only advertise hreflang for locales where this post actually exists, so a
  // translated post clusters correctly and an untranslated one does not point at
  // a missing page. Both current posts exist in de/fr/en.
  const availableLocales = routing.locales.filter((l) =>
    getAllPosts(l).some((p) => p.slug === slug),
  );
  return pageMetadata({
    title: post.meta.seoTitle || post.meta.title,
    description: post.meta.description,
    path: `/blog/${slug}`,
    locale,
    availableLocales,
    image: post.meta.cover || '/og.png?v=4',
    // A blog post is an article, not a generic website page.
    ogType: 'article',
  });
}

function formatDate(date: string, locale: string) {
  if (!date) return '';
  const d = new Date(date);
  return Number.isNaN(d.getTime())
    ? date
    : new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(d);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  const tn = await getTranslations('nav');
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const { meta } = post;
  const siteUrl = env.siteUrl;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': meta.articleType ? ['BlogPosting', meta.articleType] : 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updated || meta.date,
    inLanguage: locale,
    image: meta.cover ? [`${siteUrl}${meta.cover}`] : undefined,
    author:
      meta.author === 'Tom de Vree'
        ? { '@id': `${siteUrl}/#tom-de-vree` }
        : meta.author
          ? { '@type': 'Person', name: meta.author }
          : undefined,
    publisher: { '@id': `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/${locale}/blog/${slug}`,
    // The short answer under the intro (`.blog-tldr`) is what voice and AI
    // assistants should read out, next to the title.
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.blog-tldr'] },
    ...(meta.citations.length ? { citation: meta.citations } : {}),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'semanu.eu', item: `${siteUrl}/${locale}` },
      { '@type': 'ListItem', position: 2, name: tn('blog'), item: `${siteUrl}/${locale}/blog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: meta.title,
        item: `${siteUrl}/${locale}/blog/${slug}`,
      },
    ],
  };

  return (
    <SiteShell>
      <JsonLd data={[articleLd, breadcrumbLd]} />
      <article className="bg-paper text-ink">
        <div className="container-site pt-14">
          <Link
            href="/blog"
            className="text-sm text-red hover:underline"
          >
            ← {t('back')}
          </Link>
          {meta.cover ? (
            // SVG cover: a raw <img> with explicit dimensions is the right call —
            // next/image does not optimise SVG and would need dangerouslyAllowSVG.
            // width/height reserve the 1200×520 box so the cover cannot shift the
            // layout while it loads (CLS), and a real alt replaces the empty one.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={meta.cover}
              alt={meta.coverAlt || meta.title}
              width={1200}
              height={meta.coverTall ? 675 : 520}
              className={`mt-6 h-auto w-full rounded-lg object-cover ${meta.coverTall ? 'aspect-[16/9]' : 'aspect-[1200/520]'}`}
            />
          ) : null}
        </div>

        <div className="container-site pb-20 pt-10">
          <h1 className="h2 max-w-5xl">{meta.title}</h1>

          <div className="mt-6 flex items-center gap-3">
            {meta.authorImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={meta.authorImage}
                alt={meta.author}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : null}
            <div className="text-sm leading-tight">
              {meta.author ? (
                <span className="block font-semibold text-ink">
                  {t('by')} {meta.author}
                </span>
              ) : null}
              <time className="block text-sm text-ink-soft">
                {formatDate(meta.date, locale)}
              </time>
              {meta.updated && meta.updated !== meta.date ? (
                <time className="mt-0.5 block text-sm text-ink-soft">
                  {t('updatedLabel')} {formatDate(meta.updated, locale)}
                </time>
              ) : null}
            </div>
          </div>

          <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="min-w-0 max-w-[820px]">
          <div
            className="space-y-4 [&_h2]:scroll-mt-28 leading-relaxed text-ink-soft [&_a]:text-red [&_a]:underline [&_h2]:mt-9 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mt-1 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-ink [&_blockquote]:border-l-4 [&_blockquote]:border-[var(--line)] [&_blockquote]:pl-4 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm [&_th]:border [&_th]:border-[var(--line)] [&_th]:bg-white [&_th]:p-2 [&_th]:text-left [&_th]:text-ink [&_td]:border [&_td]:border-[var(--line)] [&_td]:p-2 [&_td]:align-top"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <div className="mt-14 flex items-start gap-4 rounded-lg border border-[var(--line)] bg-white p-6">
            {meta.authorImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={meta.authorImage}
                alt={t('authorName')}
                width={52}
                height={52}
                className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
              />
            ) : null}
            <div>
              <p className="font-semibold text-ink">
                {t('authorName')} <span className="font-normal text-ink-soft">, <BrandText>{t('authorRole')}</BrandText></span>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft"><BrandText>{t('authorBio')}</BrandText></p>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-ink p-8 text-paper">
            <h2 className="h3 max-w-md text-white">{t('ctaTitle')}</h2>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/contact" className="btn btn-spark">
                {t('ctaButton')} <span aria-hidden className="btn-arrow" />
              </Link>
              {serviceLinks(
                (['de', 'fr', 'en', 'es', 'nl'].includes(locale) ? locale : 'en') as ServicesLocale,
              ).map((s) => (
                <Link key={s.id} href={s.href} className="text-sm text-paper/80 underline-offset-4 hover:text-white hover:underline">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          </div>
          {post.headings.length > 2 ? (
            <aside className="hidden lg:block">
              <nav aria-label={t('toc')} className="sticky top-28 rounded-lg border border-[var(--line)] bg-white p-6">
                <p className="text-sm text-ink-soft">{t('toc')}</p>
                <ol className="mt-4 space-y-2.5 text-sm leading-snug">
                  {post.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink-soft hover:text-ink hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
