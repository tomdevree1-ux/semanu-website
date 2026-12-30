import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { TrackedLink } from '@/components/TrackedLink';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { JsonLd } from '@/components/JsonLd';
import { env } from '@/lib/env';
import { pageMetadata } from '@/lib/seo/metadata';
import { publishedCases, READ_CASE } from '@/content/caseStudies';
import { REFERENCES, REF_IMAGES, type RefLocale } from '@/content/references';

function pick(locale: string): RefLocale {
  return (['de', 'fr', 'en', 'es', 'nl'].includes(locale) ? locale : 'de') as RefLocale;
}

/** First sentence of a longer text, as a concise card teaser. */
function teaser(text: string): string {
  const m = text.match(/^(.*?[.!?])(\s|$)/);
  return (m ? m[1] : text).trim();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = REFERENCES[pick(locale)];
  return pageMetadata({
    title: `${c.title}`,
    description: c.description,
    path: '/references',
    locale,
  });
}

export default async function ReferenzenPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = REFERENCES[pick(locale)];

  // Manual display order; any case not listed keeps its authored order after these.
  const ORDER = ['Poortland', 'Geert en Henk', 'semanu interactieve kiosk'];
  const HIDDEN = ['3D Configurator', 'semanu.eu', 'SEMANU'];
  // A card follows its case: no card while the case is a draft.
  const open = new Set(publishedCases(env.isProduction).map((x) => `/references/${x.slug}`));
  const visible = (href?: string) => !href?.startsWith('/references/') || open.has(href);
  const rank = (name: string) => {
    const i = ORDER.indexOf(name);
    return i === -1 ? ORDER.length : i;
  };
  const cases = [...c.cases].filter((x) => !HIDDEN.includes(x.name) && visible(x.href)).sort((a, b) => rank(a.name) - rank(b.name));

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: cases.map((cs, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: cs.title ?? cs.name,
      ...(cs.href ? { url: cs.href.startsWith('http') ? cs.href : `${env.siteUrl}/${locale}${cs.href}` } : {}),
    })),
  };

  return (
    <SiteShell>
      <JsonLd data={itemListLd} />

      {/* A large title without a photo, then the cases: the same opening as the blog. */}
      <section className="bg-paper pt-[clamp(32px,3.8vw,56px)] text-ink">
        <div className="container-site">
          <h1 className="max-w-[16ch] text-balance font-display text-[clamp(40px,6.6vw,96px)] font-semibold leading-[0.98] tracking-[-0.045em] text-navy"><BrandText>{c.h1}</BrandText></h1>
          <p className="mt-[clamp(28px,2.8vw,42px)] max-w-[54ch] text-[clamp(17px,1.35vw,20px)] leading-[1.55] text-ink-soft"><BrandText>{c.intro}</BrandText></p>
        </div>
      </section>

      {/* Cases — two-column grid: image, category, title, one-line teaser. */}
      <section id="cases" className="bg-paper pb-[clamp(64px,7vw,104px)] pt-[clamp(40px,4vw,56px)] text-ink">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            {cases.map((cs) => {
              const img = REF_IMAGES[cs.name]?.[0] ?? null;
              // A case without href is shown as a plain card, not a link.
              const href = cs.href;
              const external = href?.startsWith('http') ?? false;
              const inner = (
                <>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[20px] bg-paper-2">
                    {img ? (
                      <Image
                        src={img.src}
                        alt={typeof img.alt === 'string' ? img.alt : (img.alt[pick(locale)] ?? img.alt.en ?? '')}
                        fill
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 ease-out"
                      />
                    ) : null}
                  </div>
                  <span className="mt-6 block text-sm font-bold text-mint-deep">
                    {cs.tag}
                  </span>
                  <h2 className="mt-2.5 font-mono text-[24px] font-extrabold leading-tight tracking-[-0.015em] text-navy sm:text-[28px]">
                    <BrandText>{cs.title ?? cs.name}</BrandText>
                  </h2>
                  <p className="mt-2.5 max-w-[62ch] leading-relaxed text-ink-soft">
                    <BrandText>{cs.summary ?? teaser(cs.result)}</BrandText>
                  </p>
                  {cs.href && <span className="mt-4 inline-block font-semibold text-mint-deep underline underline-offset-4">{READ_CASE[pick(locale)]}</span>}
                </>
              );
              if (!href) {
                return (
                  <div key={cs.name} className="block">
                    {inner}
                  </div>
                );
              }
              return external ? (
                <a key={cs.name} href={href} target="_blank" rel="noopener noreferrer" className="group block">
                  {inner}
                </a>
              ) : (
                <Link key={cs.name} href={href} className="group block">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-16 text-paper">
        <div className="container-site flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="h3 text-white">
              <BrandText>{c.ctaTitle}</BrandText>
            </h2>
            <p className="mt-2 max-w-xl text-paper/80">
              <BrandText>{c.ctaText}</BrandText>
            </p>
          </div>
          <TrackedLink
            href="/contact"
            className="btn btn-spark shrink-0"
            event="contact_cta_clicked"
            eventParams={{ from: 'references' }}
          >
            {c.ctaButton} <span aria-hidden className="btn-arrow" />
          </TrackedLink>
        </div>
      </section>
    </SiteShell>
  );
}
