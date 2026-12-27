import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { SiteShell } from '@/components/SiteShell';
import { FinalCTA } from '@/components/services/blocks';
import { CASE_STUDIES, READ_REVIEW, type CaseLocale } from '@/content/caseStudies';
import { CASE_TEMPLATE } from '@/content/caseTemplate';
import { REFERENCES } from '@/content/references';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { env } from '@/lib/env';
import { pageMetadata } from '@/lib/seo/metadata';

type Props = { params: Promise<{ locale: string; case: string }> };

const SECTION = 'bg-paper py-[clamp(36px,4.6vw,68px)] text-ink';
const H2 = 'max-w-[24ch] text-balance font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(28px,3.2vw,48px)]';
const TEXT = 'max-w-[62ch] text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft';

// The template is there to look at, on staging only.
const CASES = env.isProduction ? CASE_STUDIES : [...CASE_STUDIES, CASE_TEMPLATE];

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => CASES.filter((c) => c.copy[locale as CaseLocale]).map((c) => ({ locale, case: c.slug })));
}

const find = (slug: string, locale: string) => {
  const study = CASES.find((c) => c.slug === slug);
  const copy = study?.copy[locale as CaseLocale];
  return study && copy && { study, copy };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, case: slug } = await params;
  const found = find(slug, locale);
  if (!found) return {};
  return pageMetadata({ title: found.copy.metaTitle, description: found.copy.metaDescription, path: `/references/${slug}`, locale, ogType: 'article' });
}

export default async function CasePage({ params }: Props) {
  const { locale, case: slug } = await params;
  setRequestLocale(locale);
  const found = find(slug, locale);
  if (!found) notFound();
  const { study, copy: c } = found;
  const url = `${env.siteUrl}/${locale}/references/${slug}`;
  const org = { '@id': `${env.siteUrl}/#organization` };
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: REFERENCES[locale as CaseLocale].eyebrow, item: `${env.siteUrl}/${locale}/references` },
        { '@type': 'ListItem', position: 2, name: c.metaTitle, item: url },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'Article', headline: c.h1, description: c.metaDescription, image: `${env.siteUrl}${study.image}`, inLanguage: locale, mainEntityOfPage: url, author: org, publisher: org },
  ];

  return (
    <SiteShell>
      <JsonLd data={ld} />
      <section className={SECTION}>
        <div className="container-site">
          <h1 className="max-w-[22ch] text-balance font-display font-semibold leading-[1.08] tracking-[-0.035em] text-navy text-[clamp(34px,4.4vw,68px)]">{c.h1}</h1>
          <p className={`mt-6 ${TEXT}`}><BrandText>{c.intro}</BrandText></p>
          <div className="relative mt-[clamp(28px,3vw,44px)] aspect-[3/2] overflow-hidden rounded-[24px] lg:aspect-[2/1]">
            <Image src={study.image} alt={c.imageAlt} fill priority sizes="(min-width:1440px) 1296px, 100vw" className="object-cover" />
          </div>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {c.facts.map((f) => (
              <div key={f.label} className="rounded-[20px] bg-white p-[clamp(20px,1.8vw,28px)]">
                <dt className="text-[15px] font-semibold text-mint-deep">{f.label}</dt>
                <dd className="mt-1 text-[18px] font-semibold leading-snug text-navy">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.problemTitle}</h2>
          {c.problem.map((p) => <p key={p} className={`mt-5 ${TEXT}`}>{p}</p>)}
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.builtTitle}</h2>
          <p className={`mt-5 ${TEXT}`}>{c.builtText}</p>
          <div className="mt-[clamp(24px,2.6vw,40px)] grid gap-6 md:grid-cols-2">
            {c.built.map((b) => (
              <div key={b.title} className="rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
                <h3 className="font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{b.title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.resultTitle}</h2>
          {c.result.map((p) => <p key={p} className={`mt-5 ${TEXT}`}>{p}</p>)}
          {c.quote && (
            <figure className="mt-[clamp(28px,3vw,44px)] max-w-[900px] rounded-[24px] bg-white p-[clamp(24px,2.8vw,44px)]">
              <blockquote className="text-[clamp(19px,1.6vw,24px)] font-medium leading-snug text-navy">“{c.quote.text}”</blockquote>
              <figcaption className="mt-4 text-[16px] text-ink-soft">
                <strong className="font-semibold text-navy">{c.quote.author}</strong>, {c.quote.role}
                {study.reviewUrl && <> - <a href={study.reviewUrl} target="_blank" rel="noopener noreferrer" className="text-mint-deep underline underline-offset-4">{READ_REVIEW[locale as CaseLocale]}</a></>}
              </figcaption>
            </figure>
          )}
          <p className={`mt-8 ${TEXT}`}>
            {c.serviceText}{' '}
            <Link href={study.service} className="font-semibold text-mint-deep underline underline-offset-4">{c.serviceLink}</Link>
          </p>
        </div>
      </section>

      <FinalCTA title={c.finalTitle} text={c.finalText} ctaLabel={c.finalCta} ctaHref="/contact" secondaryLabel={c.finalSecondary} secondaryHref="/references" serviceId={`case-${slug}`} />
    </SiteShell>
  );
}
