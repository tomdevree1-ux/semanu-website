import type { Metadata } from 'next';
import Image from 'next/image';
import { ModulesFigure } from '@/components/services/ModulesFigure';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ReadNext } from '@/components/services/ReadNext';
import { FinalCTA } from '@/components/services/blocks';
import { TrackedLink } from '@/components/TrackedLink';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';
import { getAiNativeFaq } from '@/content/aiNativeFaq';
import { getBusinessSoftware } from '@/content/businessSoftware';
import { CUSTOM_ERP_PATH, getCustomErp } from '@/content/customErp';
import { AREA_SERVED } from '@/lib/seo/area-served';
import { isPostPublished } from '@/lib/blog';

// Business software service page. Same visual language as the 3D-configurators
// page (fonts, colours, rounded corners, cards, dark blocks). Copy per locale in
// src/content/businessSoftware.ts; the FAQ in src/content/aiNativeFaq.ts.
const CTA_HREF = '/contact?interest=business-software';

// Internal link to the literature review on building with AI versus outsourcing.
// Rendered only once the post is published (it is scheduled), so it never 404s.
const STUDY_SLUG = 'build-or-outsource-software-ai';
const STUDY_LINK: Record<string, { lead: string; label: string }> = {
  nl: { lead: 'Twijfelt u tussen zelf bouwen met AI en uitbesteden?', label: 'Lees onze literatuurstudie op basis van 21 bronnen' },
  en: { lead: 'Torn between building with AI yourself and outsourcing?', label: 'Read our literature review of 21 sources' },
  de: { lead: 'Unsicher zwischen Eigenbau mit KI und Auslagern?', label: 'Lesen Sie unsere Literaturstudie mit 21 Quellen' },
  fr: { lead: 'Vous hésitez entre développer avec l’IA et externaliser ?', label: 'Lisez notre revue de littérature de 21 sources' },
  es: { lead: '¿Duda entre desarrollar con IA y externalizar?', label: 'Lea nuestra revisión de literatura de 21 fuentes' },
};

const DARK_GRADIENT =
  'radial-gradient(120% 140% at 88% 8%, rgba(147,230,190,0.20), rgba(147,230,190,0) 55%), radial-gradient(90% 120% at 0% 100%, rgba(147,230,190,0.10), rgba(147,230,190,0) 50%)';

// "Unternehmenssoftware" is wider than a phone at the default size and words in an
// h1 are never broken, so German scales down on small screens.
const H1_SIZE: Record<string, string> = {
  default: 'text-[clamp(38px,4.2vw,72px)]',
  de: 'text-[clamp(26px,8.2vw,38px)] lg:text-[clamp(38px,4.2vw,72px)]',
};

const Arrow = () => <span aria-hidden className="btn-arrow" />;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const AI = getBusinessSoftware(locale);
  return pageMetadata({
    title: AI.metaTitle,
    description: AI.metaDescription,
    path: '/services/business-software',
    locale,
  });
}

export default async function AiNativePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const AI = getBusinessSoftware(locale);
  const erp = getCustomErp(locale);
  const faq = getAiNativeFaq(locale);

  const url = `${env.siteUrl}/${locale}/services/business-software`;
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'semanu.eu', item: `${env.siteUrl}/${locale}` },
      { '@type': 'ListItem', position: 2, name: AI.serviceName, item: url },
    ],
  };
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: AI.serviceName,
    description: AI.metaDescription,
    serviceType: AI.serviceType,
    provider: { '@id': `${env.siteUrl}/#organization` },
    areaServed: AREA_SERVED,
    url,
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <SiteShell>
      <JsonLd data={[breadcrumbLd, serviceLd, faqLd]} />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative isolate -mt-[72px] flex min-h-[calc(84dvh+72px)] flex-col overflow-hidden bg-paper pb-[clamp(48px,7vw,100px)] pt-[72px] text-ink">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image
            src="/service-heroes/3d-configurators-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-kenburns object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
        </div>
        <div className="container-site grid w-full flex-1 items-center gap-x-16 gap-y-[clamp(40px,6vw,64px)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className={`max-w-[15ch] whitespace-pre-line font-display font-semibold leading-[1.0] tracking-[-0.035em] text-navy ${H1_SIZE[locale] ?? H1_SIZE.default}`}>
              <BrandText>{AI.heroHeadline}</BrandText>
            </h1>
            <p className="mt-[clamp(22px,2.2vw,34px)] max-w-[46ch] text-[clamp(17px,1.3vw,21px)] leading-[1.6] text-ink-soft">
              <BrandText>{AI.heroSub}</BrandText>
            </p>
            <div className="mt-[clamp(32px,3.4vw,48px)] flex flex-wrap gap-3">
              <TrackedLink
                href={CTA_HREF}
                className="btn btn-primary"
                event="service_cta_clicked"
                eventParams={{ service: 'ai-native', from: 'service_hero' }}
              >
                {AI.heroCta} <Arrow />
              </TrackedLink>
              {erp && (
                <TrackedLink
                  href="/services/custom-erp#builder"
                  className="btn btn-ghost-ink"
                  event="service_cta_clicked"
                  eventParams={{ service: 'custom-erp', from: 'service_hero' }}
                >
                  {erp.calculatorCta}
                </TrackedLink>
              )}
            </div>
          </div>
          {/* Laptop mockup with a business-platform dashboard */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-[840px] lg:ml-auto lg:mr-0 lg:max-w-[940px] lg:translate-x-[8%]">
              <div className="rounded-[14px] bg-navy p-[1.4%] shadow-[var(--shadow-device)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[7px] bg-white">
                  <Image
                    src="/hero-dashboard.jpg"
                    alt={AI.heroImageAlt}
                    fill
                    priority
                    sizes="(min-width:1024px) 42vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="relative left-1/2 h-[14px] w-[112%] -translate-x-1/2 rounded-b-[12px] rounded-t-[2px] bg-gradient-to-b from-steel-light to-steel-mid">
                <span aria-hidden className="absolute left-1/2 top-0 h-[4px] w-[13%] -translate-x-1/2 rounded-b-[4px] bg-steel" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO — two-column card (text left, image right) ───── */}
      <section className="bg-paper pt-[clamp(4px,1.5vw,24px)] pb-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-white lg:grid-cols-2">
            <div className="order-2 flex flex-col justify-center p-[clamp(28px,4vw,56px)] lg:order-1">
              <h2 className="font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(28px,3.2vw,46px)]">
                {AI.introTitle}
              </h2>
              <div className="mt-6 max-w-[52ch] space-y-4 text-[clamp(17px,1.4vw,21px)] leading-[1.6] text-ink-soft">
                {AI.introText.split('\n\n').map((para, i) => (
                  <p key={i}>
                    <BrandText>{para}</BrandText>
                  </p>
                ))}
              </div>
              {erp && (
                <div className="mt-8">
                  <p className="text-[clamp(17px,1.4vw,21px)] font-semibold leading-[1.5] text-navy">{erp.priceQuestion}</p>
                  <TrackedLink
                    href="/services/custom-erp#builder"
                    event="service_cta_clicked"
                    eventParams={{ service: 'custom-erp', from: 'intro' }}
                    className="btn btn-primary mt-4"
                  >
                    {erp.priceLink} <span aria-hidden className="btn-arrow" />
                  </TrackedLink>
                </div>
              )}
            </div>
            <div className="order-1 flex items-center justify-center bg-navy p-[clamp(16px,2.6vw,40px)] lg:order-2">
              <ModulesFigure locale={locale} label={AI.introImageAlt} />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES THE DIFFERENCE (3 tall cards) ─────────── */}
      <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <h2 className="font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]">
            {AI.diffTitle}
          </h2>
          <div className="mt-[clamp(28px,3vw,44px)] grid gap-6 lg:grid-cols-3">
            {AI.diffCards.map((c) => (
              <div
                key={c.n}
                className="relative flex flex-col overflow-hidden rounded-[28px] border border-[var(--line)] p-[clamp(28px,2.6vw,40px)]"
                style={{ backgroundImage: 'linear-gradient(180deg, var(--color-line-blue) 0%, var(--color-white) 68%)' }}
              >
                <span aria-hidden className="font-display text-[clamp(52px,5vw,84px)] font-semibold leading-none tracking-[-0.04em] text-mint-deep">
                  {Number(c.n)}
                </span>
                <div className="mt-[clamp(24px,2.6vw,40px)]">
                  <h3 className="font-display leading-tight font-semibold tracking-[-0.02em] text-navy text-[clamp(22px,2vw,30px)]">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[clamp(15px,1.2vw,17px)] leading-relaxed text-ink-soft">
                    {c.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI-FIRST (comparison) ────────────────────────────── */}
      <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <div className="max-w-[60ch]">
            <h2 className="whitespace-pre-line font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]">
              {AI.aiTitle}
            </h2>
            <p className="mt-6 text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft">{AI.aiText}</p>
          </div>
          <div className="mt-[clamp(28px,3vw,44px)] grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-[var(--line)] bg-white p-[clamp(28px,3vw,48px)]">
              <span className="text-[15px] font-semibold text-ink-soft">{AI.aiOldLabel}</span>
              <ul className="mt-6 space-y-4">
                {AI.aiOld.map((x) => (
                  <li key={x} className="text-[clamp(18px,1.5vw,22px)] leading-snug text-ink-soft">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="rounded-[28px] border border-mint-deep/30 p-[clamp(28px,3vw,48px)]"
              style={{ backgroundImage: 'linear-gradient(180deg, rgba(147,230,190,0.18), rgba(147,230,190,0.04))' }}
            >
              <span className="text-[15px] font-semibold text-mint-deep">{AI.aiNewLabel}</span>
              <ul className="mt-6 space-y-4">
                {AI.aiNew.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[clamp(18px,1.5vw,22px)] font-medium leading-snug text-navy">
                    <span aria-hidden className="mt-[2px] text-mint-deep">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {erp && (
            <p className="mt-6 text-[clamp(17px,1.3vw,20px)]">
              <TrackedLink
                href="/services/custom-erp#compare"
                event="service_cta_clicked"
                eventParams={{ service: 'custom-erp', from: 'comparison' }}
                className="font-semibold text-mint-deep underline underline-offset-4 hover:no-underline"
              >
                {erp.compareLink}
              </TrackedLink>
            </p>
          )}
        </div>
      </section>

      {/* ── MODULAR (4 steps + dark configurator block) ──────── */}
      <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <div className="max-w-[60ch]">
            <h2 className="whitespace-pre-line font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]">
              {AI.modTitle}
            </h2>
            <p className="mt-6 text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft">{AI.modText}</p>
          </div>
          <div className="mt-[clamp(28px,3vw,44px)] grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AI.modSteps.map((s, i) => (
              <div key={s.n} className="relative rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2vw,32px)]">
                <span className="text-sm text-mint-deep">{s.n}</span>
                <h3 className="mt-4 font-display text-[clamp(18px,1.5vw,22px)] font-semibold leading-tight tracking-[-0.02em] text-navy">
                  {s.title}
                </h3>
                {i < AI.modSteps.length - 1 ? (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-[-18px] top-1/2 hidden h-[2px] w-[18px] -translate-y-1/2 bg-[var(--line)] lg:block"
                  />
                ) : null}
              </div>
            ))}
          </div>

          <div
            className="relative mt-[clamp(32px,4vw,56px)] overflow-hidden rounded-[32px] bg-navy p-[clamp(32px,5vw,72px)] text-white sm:rounded-[40px]"
            style={{ backgroundImage: DARK_GRADIENT }}
          >
            <div className="relative max-w-[70ch]">
              <h3 className="font-display leading-tight font-semibold tracking-[-0.03em] text-white text-[clamp(20px,2.8vw,40px)]">
                <BrandText>{AI.confTitle}</BrandText>
              </h3>
              <p className="mt-5 text-[clamp(17px,1.3vw,20px)] leading-[1.6] text-paper/85">{AI.confText}</p>
              <Link href="/services/3d-configurators" className="btn btn-spark mt-8">
                {AI.confCta} <Arrow />
              </Link>
            </div>
          </div>

          {/* ERP landing page: only where that page exists (locale, approval) */}
          {erp ? (
            <div className="mt-6 flex flex-col gap-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,3vw,44px)] lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[60ch]">
                <h3 className="font-display text-[clamp(22px,2vw,32px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{erp.teaserTitle}</h3>
                <p className="mt-3 text-[clamp(17px,1.2vw,19px)] leading-relaxed text-ink-soft">{erp.teaserText}</p>
              </div>
              <Link href={CUSTOM_ERP_PATH} className="btn btn-primary shrink-0 self-start lg:self-auto">
                {erp.teaserCta} <Arrow />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {/* ── IT TO OT (office systems connected to the shop floor) ── */}
      <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <div className="max-w-[60ch]">
            <h2 className="whitespace-pre-line font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]">
              {AI.otTitle}
            </h2>
            {AI.otText.split('\n\n').map((para) => (
              <p key={para.slice(0, 24)} className="mt-6 text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft">
                <BrandText>{para}</BrandText>
              </p>
            ))}
          </div>
          <div className="mt-[clamp(28px,3vw,44px)] grid gap-6 lg:grid-cols-3">
            {AI.otCards.map((c) => (
              <div key={c.title} className="rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
                <span className="text-sm text-mint-deep">{c.label}</span>
                <h3 className="mt-4 font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy">
                  {c.title}
                </h3>
                <p className="mt-3 text-[clamp(15px,1.15vw,17px)] leading-relaxed text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-20 bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
        <div className="container-site">
          <h2 className="font-display leading-[1.12] font-semibold tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,52px)] max-w-[22ch]">
            {faq.title}
          </h2>
          <FaqAccordion items={faq.items} />
          <ReadNext locale={locale} slugs={['erp-integration-mistakes', 'ai-roadmap']} />
          {isPostPublished(locale, STUDY_SLUG) && STUDY_LINK[locale] ? (
            <p className="mt-10 text-[clamp(16px,1.2vw,18px)] text-ink-soft">
              {STUDY_LINK[locale].lead}{' '}
              <Link href={`/blog/${STUDY_SLUG}`} className="font-semibold text-mint-deep underline underline-offset-4">
                {STUDY_LINK[locale].label}
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <FinalCTA
        title={AI.finalTitle}
        text={AI.finalText}
        ctaLabel={AI.finalCta}
        ctaHref={CTA_HREF}
        secondaryLabel={AI.finalSecondary}
        secondaryHref="/services/3d-configurators"
        serviceId="ai-native"
      />
    </SiteShell>
  );
}
