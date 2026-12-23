import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCTA } from '@/components/services/blocks';
import { TrackedLink } from '@/components/TrackedLink';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';
import { AREA_SERVED } from '@/lib/seo/area-served';
import { CUSTOM_ERP_PATH, customErpLocales, getCustomErp } from '@/content/customErp';

// Custom ERP landing page. Same visual language as the business-software page.
// Copy, approval switch and available locales live in src/content/customErp.ts.
const CTA_HREF = '/contact?interest=business-software';
const H2 = 'font-display font-semibold leading-[1.1] tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]';
const LEAD = 'mt-6 max-w-[60ch] text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft';
const SECTION = 'bg-paper py-[clamp(56px,8vw,112px)] text-ink';
const CARD = 'rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]';
const CARD_TITLE = 'font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy';
const CARD_TEXT = 'mt-3 text-[clamp(16px,1.15vw,17px)] leading-relaxed text-ink-soft';
const DARK_GRADIENT =
  'radial-gradient(120% 140% at 88% 8%, rgba(147,230,190,0.20), rgba(147,230,190,0) 55%), radial-gradient(90% 120% at 0% 100%, rgba(147,230,190,0.10), rgba(147,230,190,0) 50%)';

const Arrow = () => <span aria-hidden className="btn-arrow" />;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getCustomErp(locale);
  if (!c) return {};
  return pageMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: CUSTOM_ERP_PATH,
    locale,
    availableLocales: customErpLocales(),
  });
}

export default async function CustomErpPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = getCustomErp(locale);
  if (!c) notFound();

  const url = `${env.siteUrl}/${locale}${CUSTOM_ERP_PATH}`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'semanu.eu', item: `${env.siteUrl}/${locale}` },
        { '@type': 'ListItem', position: 2, name: c.serviceName, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.serviceName,
      description: c.metaDescription,
      serviceType: c.serviceName,
      provider: { '@id': `${env.siteUrl}/#organization` },
      areaServed: AREA_SERVED,
      url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <SiteShell>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="bg-paper pb-[clamp(48px,7vw,96px)] pt-[clamp(40px,6vw,88px)] text-ink">
        <div className="container-site grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="max-w-[16ch] font-display font-semibold leading-[1.02] tracking-[-0.035em] text-navy text-[clamp(38px,4.2vw,72px)]">
              {c.h1}
            </h1>
            <p className="mt-[clamp(22px,2.2vw,34px)] max-w-[46ch] text-[clamp(17px,1.3vw,21px)] leading-[1.6] text-ink-soft">
              {c.heroSub}
            </p>
            <TrackedLink
              href={CTA_HREF}
              className="btn btn-primary mt-[clamp(32px,3.4vw,48px)]"
              event="service_cta_clicked"
              eventParams={{ service: 'custom-erp', from: 'service_hero' }}
            >
              {c.heroCta} <Arrow />
            </TrackedLink>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[14px] bg-navy p-[1.4%] shadow-[var(--shadow-device)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[7px] bg-white">
                <Image
                  src="/hero-dashboard.jpg"
                  alt={c.heroImageAlt}
                  fill
                  priority
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pains */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.painTitle}</h2>
          <ul className="mt-[clamp(32px,4vw,56px)] grid gap-6 sm:grid-cols-2">
            {c.pains.map((p) => (
              <li key={p} className={`${CARD} text-[clamp(18px,1.5vw,22px)] leading-snug text-navy`}>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Modules */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.modulesTitle}</h2>
          <p className={LEAD}>{c.modulesText}</p>
          <div className="mt-[clamp(32px,4vw,56px)] grid gap-6 lg:grid-cols-6">
            {c.modules.map((m, i) => (
              <div key={m.title} className={`${CARD} ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
                <h3 className={CARD_TITLE}>{m.title}</h3>
                <p className={CARD_TEXT}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing package or custom: stacked cards on a phone, a table from md up */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.compareTitle}</h2>
          <p className={LEAD}>{c.compareText}</p>
          <div className="mt-[clamp(32px,4vw,56px)] space-y-4 md:hidden">
            {c.compareRows.map((r) => (
              <div key={r.topic} className={CARD}>
                <h3 className={CARD_TITLE}>{r.topic}</h3>
                <dl className="mt-4 space-y-3 text-[16px] leading-relaxed">
                  <div>
                    <dt className="font-semibold text-ink-soft">{c.compareHead.existing}</dt>
                    <dd className="text-ink-soft">{r.existing}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-mint-deep">{c.compareHead.custom}</dt>
                    <dd className="text-navy">{r.custom}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-[clamp(32px,4vw,56px)] hidden overflow-hidden rounded-[24px] border border-[var(--line)] bg-white md:block">
            <table className="w-full border-collapse text-left text-[17px] leading-relaxed">
              <thead>
                <tr className="border-b border-[var(--line)] text-navy">
                  <th scope="col" className="w-[22%] p-6 font-semibold">
                    <span className="sr-only">{c.compareHead.topic}</span>
                  </th>
                  <th scope="col" className="w-[39%] p-6 font-semibold">{c.compareHead.existing}</th>
                  <th scope="col" className="w-[39%] bg-mint/15 p-6 font-semibold text-mint-deep">{c.compareHead.custom}</th>
                </tr>
              </thead>
              <tbody>
                {c.compareRows.map((r) => (
                  <tr key={r.topic} className="border-b border-[var(--line)] align-top last:border-b-0">
                    <th scope="row" className="p-6 font-semibold text-navy">{r.topic}</th>
                    <td className="p-6 text-ink-soft">{r.existing}</td>
                    <td className="bg-mint/15 p-6 text-navy">{r.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={LEAD}>{c.compareNote}</p>
        </div>
      </section>

      {/* Investment and AI */}
      <section className={SECTION}>
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div className={CARD}>
            <h2 className="font-display font-semibold leading-[1.1] tracking-[-0.03em] text-navy text-[clamp(26px,2.6vw,40px)]">{c.investTitle}</h2>
            <p className="mt-5 text-[clamp(17px,1.2vw,19px)] leading-[1.65] text-ink-soft">{c.investText}</p>
          </div>
          <div className="rounded-[24px] bg-navy p-[clamp(24px,2.4vw,36px)] text-white" style={{ backgroundImage: DARK_GRADIENT }}>
            <h2 className="font-display font-semibold leading-[1.1] tracking-[-0.03em] text-white text-[clamp(26px,2.6vw,40px)]">{c.aiTitle}</h2>
            <p className="mt-5 text-[clamp(17px,1.2vw,19px)] leading-[1.65] text-paper/85">{c.aiText}</p>
          </div>
        </div>
      </section>

      {/* Two ways to start */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.startTitle}</h2>
          <div className="mt-[clamp(32px,4vw,56px)] grid gap-6 lg:grid-cols-2">
            {c.startCards.map((s) => (
              <div key={s.title} className={CARD}>
                <h3 className={CARD_TITLE}>{s.title}</h3>
                <p className="mt-3 text-[clamp(22px,2vw,30px)] font-semibold text-mint-deep">{s.price}</p>
                <p className={CARD_TEXT}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={H2}>{c.stepsTitle}</h2>
          <ol className="mt-[clamp(32px,4vw,56px)] grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {c.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-mint-deep pt-5">
                <h3 className={CARD_TITLE}>{`${i + 1}. ${s.title}`}</h3>
                <p className={CARD_TEXT}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Case */}
      <section className={SECTION}>
        <div className="container-site">
          <div className={CARD}>
            <h2 className="font-display font-semibold leading-[1.1] tracking-[-0.03em] text-navy text-[clamp(26px,2.6vw,40px)]">{c.caseTitle}</h2>
            <p className={LEAD}>{c.caseText}</p>
            <Link href="/references" className="mt-6 inline-block font-semibold text-mint-deep underline underline-offset-4">
              {c.caseLink}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={SECTION}>
        <div className="container-site">
          <h2 className={`${H2} max-w-[22ch]`}>
            <BrandText>{c.faqTitle}</BrandText>
          </h2>
          <FaqAccordion items={c.faq} />
        </div>
      </section>

      <FinalCTA
        title={c.finalTitle}
        text={c.finalText}
        ctaLabel={c.finalCta}
        ctaHref={CTA_HREF}
        secondaryLabel={c.finalSecondary}
        secondaryHref="/services/business-software"
        serviceId="custom-erp"
      />
    </SiteShell>
  );
}
