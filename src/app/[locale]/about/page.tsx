import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { BookingPanel } from '@/components/BookingPanel';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const tn = await getTranslations({ locale, namespace: 'nav' });
  const ta = await getTranslations({ locale, namespace: 'about' });
  // Page title (Tom, December 2026): "About SEMANU" instead of the bare nav label.
  const ABOUT_TITLE: Record<string, string> = { nl: 'Over SEMANU', en: 'About SEMANU', de: 'Über SEMANU', fr: 'À propos de SEMANU', es: 'Sobre SEMANU' };
  return pageMetadata({ title: ABOUT_TITLE[locale] ?? tn('about'), description: ta('metaDescription'), path: '/about', locale });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const principles = t.raw('principles') as { title: string; text: string }[];

  const orgId = `${env.siteUrl}/#organization`;
  // A Person node for the founder, linked to the single canonical org by @id (the
  // org already names Tom de Vree as founder; this gives that founder a richer,
  // referenced entity for search + AI).
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${env.siteUrl}/#founder`,
    name: 'Tom de Vree',
    jobTitle: t('founderRole'),
    image: `${env.siteUrl}/team/tom.png`,
    worksFor: { '@id': orgId },
    url: `${env.siteUrl}/${locale}/about`,
  };
  const aboutPageLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t('title'),
    description: t('intro'),
    url: `${env.siteUrl}/${locale}/about`,
    inLanguage: locale,
    isPartOf: { '@id': `${env.siteUrl}/#website` },
    mainEntity: { '@id': orgId },
    about: { '@id': orgId },
  };
  // Restate the founder relationship on the org from this page so the Person and
  // the org @id resolve to the same founder entity.
  const orgFounderLd = {
    '@context': 'https://schema.org',
    '@id': orgId,
    founder: { '@id': `${env.siteUrl}/#founder` },
  };

  return (
    <SiteShell>
      <JsonLd data={[aboutPageLd, personLd, orgFounderLd]} />
      <section className="bg-paper py-24 text-ink">
        <div className="container-site">
          {/* Intro + story on the left, founder (Tom) card sticky on the right, so
              the right column stays occupied while the story scrolls instead of
              leaving a large void on wide screens. */}
          <div className="grid items-start gap-x-12 gap-y-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-spark text-red">{t('eyebrow')}</span>
              <h1 className="h1-svc mt-4">{t('title')}</h1>
              <p className="lead mt-5 text-ink-soft"><BrandText>{t('intro')}</BrandText></p>

              <div className="mt-14">
                {(['mission', 'saas', 'vision'] as const).map((key, i) => (
                  <div key={key} className={i > 0 ? 'mt-14' : undefined}>
                    <h2 className="h3"><BrandText>{t(`${key}Title`)}</BrandText></h2>
                    <p className="mt-3 leading-relaxed text-ink-soft"><BrandText>{t(`${key}Text`)}</BrandText></p>
                  </div>
                ))}
                <h2 className="h3 mt-14">{t('principlesTitle')}</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {principles.map((item) => (
                    <li key={item.title} className="rounded-2xl border border-[var(--line)] bg-white p-5">
                      <p className="font-semibold text-ink">{item.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft"><BrandText>{item.text}</BrandText></p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-white lg:sticky lg:top-28 lg:has-[iframe]:static">
              {/* Founder card on navy with the mint accent (Tom, 17 Nov 2026). */}
              <div className="bg-navy p-6 text-white sm:p-7">
                <span className="text-sm text-mint"><BrandText>{t('founderTitle')}</BrandText></span>
                <div className="mt-4 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/team/tom.png"
                    alt={`${t('founderName')}, ${t('founderRole')}`}
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-full bg-white object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white">{t('founderName')}</p>
                    <p className="text-sm text-mint">{t('founderRole')}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/80"><BrandText>{t('founderText')}</BrandText></p>
              </div>
              {/* Book a call, right below the founder (Tom, 23 Dec 2026). */}
              <BookingPanel />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper">
        <div className="container-site flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="h2 max-w-xl text-white">{t('ctaTitle')}</h2>
          <Link href="/contact" className="btn btn-spark">
            {t('ctaButton')} <span aria-hidden className="btn-arrow" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
