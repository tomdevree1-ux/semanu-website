import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { CasePictures } from '@/components/CasePictures';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { SiteShell } from '@/components/SiteShell';
import { CARD, CARD_H2, CARD_TEXT, CARD_TITLE, DARK_GRADIENT, FeatureCard, GRID, H2, LEAD, PAD, SECTION } from '@/components/configurator/landingParts';
import { DocScroll } from '@/components/configurator/DocScroll';
import { ReadNext } from '@/components/services/ReadNext';
import { FlowLine } from '@/components/services/FlowLine';
import { TrackedLink } from '@/components/TrackedLink';
import { publishedCases, REVIEW_COPY, TRY_CONFIGURATOR, type CaseLocale, type CaseReview } from '@/content/caseStudies';
import { CASE_TEMPLATE } from '@/content/caseTemplate';
import { REFERENCES } from '@/content/references';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { env } from '@/lib/env';
import { pageMetadata } from '@/lib/seo/metadata';

type Props = { params: Promise<{ locale: string; case: string }> };

// The template is there to look at, on staging only.
const CASES = env.isProduction ? publishedCases(true) : [...publishedCases(false), CASE_TEMPLATE];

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
    { '@context': 'https://schema.org', '@type': 'Article', headline: c.h1, description: c.metaDescription, image: `${env.siteUrl}${study.image}`, inLanguage: locale, mainEntityOfPage: url, about: { '@type': 'Organization', name: study.client, ...(study.clientUrl && { url: study.clientUrl }) }, author: org, publisher: org },
  ];

  const review = study.review && (study.review.copy as Partial<Record<string, CaseReview>>)[locale];

  const named = study.clientUrl && c.intro.startsWith(study.client);
  const cta = (from: string) => ({ event: 'service_cta_clicked', eventParams: { service: `case-${slug}`, from } });
  const arrow = <span aria-hidden className="btn-arrow" />;

  return (
    <SiteShell>
      <JsonLd data={ld} />
      <section className="bg-paper pb-[clamp(36px,4.6vw,68px)] pt-[clamp(32px,4.6vw,72px)] text-ink">
        <div className="container-site grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-balance font-display font-semibold leading-[1.04] tracking-[-0.035em] text-navy text-[clamp(36px,4vw,68px)]">{c.h1}</h1>
            <p className="mt-[clamp(22px,2.2vw,34px)] max-w-[48ch] text-[clamp(17px,1.3vw,21px)] leading-[1.6] text-ink-soft">
              {named && <a href={study.clientUrl} target="_blank" rel="noopener" className="font-semibold text-mint-deep underline underline-offset-4">{study.client}</a>}
              <BrandText>{named ? c.intro.slice(study.client.length) : c.intro}</BrandText>
            </p>
            <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap gap-3">
              <TrackedLink href="/contact" className="btn btn-primary" {...cta('case_hero')}>{c.finalCta} {arrow}</TrackedLink>
              <Link href={study.service} className="btn btn-ghost-ink">{c.serviceLink}</Link>
            </div>
            {study.configuratorUrl && (
              <a href={study.configuratorUrl} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold text-mint-deep underline underline-offset-4">
                {TRY_CONFIGURATOR[locale as CaseLocale].replace('{client}', study.client)}
              </a>
            )}
          </div>
          <div className="lg:col-span-7">
            {study.moreImages ? (
              <CasePictures images={[study.image, ...study.moreImages]} alt={c.imageAlt} sizes="(min-width:1024px) 55vw, 100vw" />
            ) : (
              <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] shadow-[var(--shadow-device)]">
                <Image src={study.image} alt={c.imageAlt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.problemTitle}</h2>
          <p className={LEAD}>{c.problemText}</p>
          <div className={`${GRID} md:grid-cols-3`}>
            {c.problem.map((p) => (
              <div key={p.title} className={CARD}>
                <h3 className={CARD_TITLE}>{p.title}</h3>
                <p className={CARD_TEXT}>{p.today}</p>
                <p className="mt-5 flex gap-3 text-[clamp(16px,1.15vw,18px)] font-medium leading-relaxed text-navy">
                  <span aria-hidden className="text-mint-deep">✓</span>
                  <span>{p.solution}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <div className={`rounded-[24px] bg-navy text-white ${PAD}`} style={{ backgroundImage: DARK_GRADIENT }}>
            <div className="grid gap-x-12 gap-y-4 lg:grid-cols-2 lg:items-end">
              <h2 className={`${H2} !text-white`}>{c.flowTitle}</h2>
              <p className="max-w-[60ch] text-[clamp(17px,1.2vw,19px)] leading-[1.6] text-paper/85">{c.flowText}</p>
            </div>
            <FlowLine steps={c.flow} />
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.factsTitle}</h2>
          <div className={`${GRID} md:grid-cols-3`}>
            {c.facts.map((f, i) => (
              <div key={i} className={CARD}>
                <p className={`font-display font-semibold leading-none tracking-[-0.04em] text-mint-deep ${c.facts.some((x) => x.value.length > 6) ? 'text-[56px] md:text-[clamp(32px,4.4vw,72px)]' : 'text-[clamp(56px,6vw,96px)]'}`}>{f.value}</p>
                <p className="mt-4 text-[clamp(17px,1.3vw,20px)] leading-snug text-navy">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.builtTitle}</h2>
          <div className={`${GRID} lg:grid-cols-3`}>
            {c.built.map((f, i) => <FeatureCard key={i} feature={f} />)}
            <div className={`${CARD} lg:col-span-2`}>
              <h3 className={CARD_H2}>{c.focus.title}</h3>
              <p className={LEAD}>{c.focus.text}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {c.focus.tags.map((t) => <li key={t} className="rounded-xl bg-paper px-4 py-2.5 text-[16px] font-semibold text-navy">{t}</li>)}
              </ul>
            </div>
            <div className={`rounded-[24px] bg-mint/20 ${PAD}`}>
              <h3 className="text-balance font-display text-[clamp(22px,2.1vw,32px)] font-semibold leading-tight tracking-[-0.03em] text-navy">{c.focusAside.title}</h3>
              <p className={CARD_TEXT}>{c.focusAside.text}</p>
            </div>
          </div>
        </div>
      </section>

      {c.documents && (
        <section className={SECTION}>
          <div className="container-site">
            <div className={`${CARD} grid items-center gap-x-14 gap-y-8 lg:grid-cols-[2fr_3fr]`}>
              <div>
                <h2 className={CARD_H2}>{c.documents.title}</h2>
                <p className={LEAD}>{c.documents.text}</p>
              </div>
              <DocScroll docs={c.documents.items} locale={locale} sizes="(min-width:1024px) 55vw, 92vw" />
            </div>
          </div>
        </section>
      )}

      {study.review && review && (
        <section className={SECTION}>
          <div className="container-site">
            <figure className={CARD}>
              <p className="text-[18px] font-semibold text-navy">
                <span aria-hidden className="mr-2 text-mint-deep">{'★'.repeat(study.review.stars)}</span>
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
          <h2 className={H2}>{c.projectTitle}</h2>
          <dl className={`${GRID} ${c.project.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {c.project.map((f) => (
              <div key={f.label} className={CARD}>
                <dt className={CARD_TITLE}>{f.label}</dt>
                <dd className={CARD_TEXT}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {study.service === '/services/3d-configurators' && (
        <section className={SECTION}>
          <div className="container-site"><ReadNext locale={locale} page="configuratorCase" /></div>
        </section>
      )}

      <section className="bg-paper pb-[clamp(56px,7vw,104px)] pt-[clamp(36px,4.6vw,68px)]">
        <div className="container-site">
          <div className="rounded-[24px] bg-navy p-[clamp(28px,5vw,80px)] text-white" style={{ backgroundImage: DARK_GRADIENT }}>
            <h2 className={`${H2} !text-white`}>{c.finalTitle}</h2>
            <p className="mt-5 max-w-[56ch] text-[clamp(17px,1.3vw,20px)] leading-[1.6] text-paper/85">{c.finalText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedLink href="/contact" className="btn btn-spark" {...cta('case_final')}>{c.finalCta} {arrow}</TrackedLink>
              <Link href={study.service} className="btn btn-ghost">{c.serviceLink}</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
