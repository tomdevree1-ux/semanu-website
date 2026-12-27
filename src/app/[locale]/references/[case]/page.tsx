import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { SiteShell } from '@/components/SiteShell';
import { TrackedLink } from '@/components/TrackedLink';
import { CASE_STUDIES, REVIEW_COPY, type CaseLocale, type CaseReview } from '@/content/caseStudies';
import { CASE_TEMPLATE } from '@/content/caseTemplate';
import { REFERENCES } from '@/content/references';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { env } from '@/lib/env';
import { pageMetadata } from '@/lib/seo/metadata';

type Props = { params: Promise<{ locale: string; case: string }> };

const SECTION = 'bg-paper pt-[clamp(36px,4.6vw,68px)] text-ink';
const ROUND = 'rounded-[24px]';
const PAD = 'p-[clamp(24px,2.8vw,44px)]';
const GAP = '[--gap:clamp(14px,1.4vw,24px)]';
const H3 = 'font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy';
const H2 = 'max-w-[24ch] text-balance font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(28px,3.2vw,48px)]';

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
    { '@context': 'https://schema.org', '@type': 'Article', headline: c.h1, description: c.metaDescription, image: `${env.siteUrl}${study.image}`, inLanguage: locale, mainEntityOfPage: url, about: { '@type': 'Organization', name: study.client }, author: org, publisher: org },
  ];

  const review = study.review && (study.review.copy as Partial<Record<string, CaseReview>>)[locale];

  return (
    <SiteShell>
      <JsonLd data={ld} />
      {/* Same opening as the product pages: title left, picture right */}
      <section className="bg-paper pt-[clamp(32px,4.6vw,72px)] text-ink">
        <div className="container-site">
          <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="text-balance font-display font-semibold leading-[1.04] tracking-[-0.035em] text-navy text-[clamp(36px,4vw,68px)]">{c.h1}</h1>
              <p className="mt-[clamp(22px,2.2vw,34px)] max-w-[48ch] text-[clamp(17px,1.3vw,21px)] leading-[1.6] text-ink-soft"><BrandText>{c.intro}</BrandText></p>
              <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap gap-3">
                <TrackedLink href="/contact" className="btn btn-primary" event="service_cta_clicked" eventParams={{ service: `case-${slug}`, from: 'case_hero' }}>
                  {c.finalCta} <span aria-hidden className="btn-arrow" />
                </TrackedLink>
                <Link href={study.service} className="btn btn-ghost-ink">{c.serviceLink}</Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className={`relative aspect-[3/2] overflow-hidden shadow-[var(--shadow-device)] ${ROUND}`}>
                <Image src={study.image} alt={c.imageAlt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
          <dl className={`${GAP} mt-[clamp(36px,4.6vw,68px)] grid gap-[var(--gap)] md:grid-cols-3`}>
            {c.facts.map((f, i) => (
              <div key={f.label} className={`flex flex-col-reverse justify-end ${ROUND} ${PAD} ${i === 0 ? 'bg-navy' : 'bg-white'}`}>
                <dt className={`mt-3 text-[18px] leading-snug ${i === 0 ? 'text-paper/85' : 'text-ink-soft'}`}>{f.label}</dt>
                <dd className={`font-display text-[clamp(44px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] ${i === 0 ? 'text-mint' : 'text-navy'}`}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={SECTION}>
        <div className={`container-site ${GAP}`}>
          <div className={`bg-white ${ROUND} ${PAD}`}>
            <h2 className={H2}>{c.problemTitle}</h2>
            <div className="mt-[clamp(24px,2.6vw,40px)] grid gap-[var(--gap)] md:grid-cols-3">
              {c.problem.map((b) => (
                <div key={b.title} className="rounded-[20px] bg-paper p-[clamp(20px,2vw,30px)]">
                  <h3 className={H3}>{b.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className={`container-site ${GAP}`}>
          <h2 className={H2}>{c.builtTitle}</h2>
          <ol className={`mt-[clamp(24px,2.6vw,40px)] flex flex-col gap-5 bg-white lg:flex-row lg:gap-0 ${ROUND} ${PAD}`}>
            {c.flow.map((step, i) => (
              <li key={step} className="relative flex flex-1 items-center gap-4 lg:flex-col lg:gap-3 lg:text-center">
                {i > 0 && <span aria-hidden className="absolute -top-5 left-[21px] h-5 w-0.5 bg-mint lg:left-[calc(-50%+22px)] lg:right-[calc(50%+22px)] lg:top-[21px] lg:h-0.5 lg:w-auto" />}
                <span aria-hidden className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-[17px] font-semibold ${i === c.flow.length - 1 ? 'bg-navy text-mint' : 'bg-mint-wash text-navy'}`}>{i + 1}</span>
                <span className="text-[17px] font-semibold leading-snug text-navy">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-[var(--gap)] grid gap-[var(--gap)] lg:grid-cols-5">
            {c.built.map((b, i) => (
              <div key={b.title} className={`${ROUND} ${PAD} ${i % 4 === 0 || i % 4 === 3 ? 'bg-hero-wash lg:col-span-3' : 'bg-white lg:col-span-2'}`}>
                <h3 className={H3}>{b.title}</h3>
                <p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-ink-soft">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {study.review && review && (
        <section className={SECTION}>
          <div className="container-site">
            <figure className={`bg-white ${ROUND} ${PAD}`}>
              <p className="text-[18px] font-semibold text-navy">
                <span aria-hidden className="mr-2 tracking-[0.08em] text-mint-deep">{'★'.repeat(study.review.stars)}</span>
                {REVIEW_COPY[locale as CaseLocale].stars.replace('{n}', String(study.review.stars))}
              </p>
              <blockquote className="mt-5 max-w-[42ch] font-display text-[clamp(22px,2.4vw,36px)] font-medium leading-snug tracking-[-0.02em] text-navy">“{review.text}”</blockquote>
              <figcaption className="mt-6 text-[17px] text-ink-soft"><strong className="font-semibold text-navy">{review.author}</strong>, {review.role}</figcaption>
              <a href={study.review.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-mint-deep underline underline-offset-4">{REVIEW_COPY[locale as CaseLocale].link}</a>
            </figure>
          </div>
        </section>
      )}

      <section className={SECTION}>
        <div className="container-site">
          <div className={`grid gap-8 bg-white lg:grid-cols-[2fr_3fr] ${ROUND} ${PAD}`}>
            <h2 className={H2}>{c.projectTitle}</h2>
            <dl className="grid gap-6">
              {c.project.map((f) => (
                <div key={f.label}>
                  <dt className="text-[16px] font-semibold text-mint-deep">{f.label}</dt>
                  <dd className="mt-1 text-[18px] leading-relaxed text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-paper py-[clamp(36px,4.6vw,68px)]">
        <div className="container-site">
          <div className={`bg-navy ${ROUND} p-[clamp(28px,4.4vw,72px)]`}>
            <h2 className="max-w-[20ch] text-balance font-display text-[clamp(30px,3.8vw,56px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">{c.finalTitle}</h2>
            <p className="mt-5 max-w-[56ch] text-[clamp(17px,1.3vw,20px)] leading-[1.6] text-paper/85">{c.finalText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink href="/contact" className="btn btn-spark" event="service_cta_clicked" eventParams={{ service: `case-${slug}`, from: 'case_final' }}>
                {c.finalCta} <span aria-hidden className="btn-arrow" />
              </TrackedLink>
              <Link href={study.service} className="btn btn-ghost">{c.serviceLink}</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
