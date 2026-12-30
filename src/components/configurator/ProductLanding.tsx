import Image from 'next/image';
import { BrandText } from '@/components/BrandText';
import { FaqAccordion } from '@/components/FaqAccordion';
import { LogoBand } from '@/components/LogoBand';
import { ReadNext } from '@/components/services/ReadNext';
import { PageNav } from '@/components/PageNav';
import { TrackedLink } from '@/components/TrackedLink';
import { CONFIGURATORS_PATH } from '@/content/configurators';
import { demoHref } from '@/content/demo';
import { pageNav } from '@/content/pageNav';
import type { ProductPage, ProductPageCopy } from '@/content/configurators/types';
import { CARD, CARD_H2, CARD_TEXT, CARD_TITLE, DARK_GRADIENT, FeatureCard, GRID, H2, LEAD, PAD, SECTION } from './landingParts';
import { DocScroll } from './DocScroll';
import { ProductDemo } from './ProductDemo';

// The nine sections of a configurator landing page: large rounded cards, large
// titles, little text. Copy and media come from src/content/configurators.

const CTA_HREF = '/contact?interest=3d-configurators';
// The two cards that compare an enquiry: big conclusion, highlighted start, equal rows, result under a line.
const COMPARE_TITLE = 'text-[clamp(24px,2.3vw,34px)] font-semibold leading-[1.15] tracking-[-0.025em] text-navy';
const COMPARE_LEAD = 'mt-6 rounded-[16px] px-5 py-4 text-[clamp(18px,1.4vw,21px)] leading-snug lg:min-h-[6.5rem]';
const COMPARE_ROWS = 'mb-7 mt-3 divide-y text-[clamp(16px,1.15vw,18px)]';
const COMPARE_RESULT = 'mt-auto border-t-2 pt-5 text-[clamp(17px,1.3vw,20px)] font-semibold leading-snug';
// The same two buttons on every product page (Tom, 30 December 2026): a meeting, or straight to the price builder.
const HERO_CTA: Record<string, { demo: string; price: string }> = {
  nl: { demo: 'Plan een demo', price: 'Bereken uw prijs' },
  en: { demo: 'Book a demo', price: 'Calculate your price' },
  de: { demo: 'Demo vereinbaren', price: 'Ihren Preis berechnen' },
  fr: { demo: 'Planifier une démo', price: 'Calculez votre prix' },
  es: { demo: 'Reservar una demo', price: 'Calcule su precio' },
};
const Arrow = () => <span aria-hidden className="btn-arrow" />;

export function ProductLanding({ page, copy: c, locale }: { page: ProductPage; copy: ProductPageCopy; locale: string }) {
  const hero = HERO_CTA[locale] ?? HERO_CTA.en;
  const media = c.media ?? page.media;
  const cta = (from: string) => ({ event: 'service_cta_clicked', eventParams: { service: `configurator_${page.slug}`, from } });
  return (
    <>
      <PageNav {...pageNav('product', locale)} />
      {/* 1. Hero */}
      <section className="bg-paper pb-[clamp(36px,4.6vw,68px)] pt-[clamp(32px,4.6vw,72px)] text-ink">
        <div className="container-site grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="font-display font-semibold leading-[1.04] tracking-[-0.035em] text-navy text-[clamp(36px,4vw,68px)]">{c.h1}</h1>
            <p className="mt-[clamp(22px,2.2vw,34px)] max-w-[48ch] text-[clamp(17px,1.3vw,21px)] leading-[1.6] text-ink-soft">{c.heroSub}</p>
            <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap gap-3">
              <TrackedLink href={CTA_HREF} className="btn btn-primary" {...cta('hero')}>
                {hero.demo} <Arrow />
              </TrackedLink>
              <TrackedLink href={`${CONFIGURATORS_PATH}#builder`} className="btn btn-ghost-ink" {...cta('hero_price')}>
                {hero.price}
              </TrackedLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] shadow-[var(--shadow-device)]">
              <Image src={media.poster} alt={c.heroImageAlt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              <video className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" src={media.video} autoPlay muted loop playsInline aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Figures */}
      {c.facts && (
        <section className={SECTION}>
          <div className="container-site">
            <h2 className={H2}>{c.facts.title}</h2>
            <div className={`${GRID} md:grid-cols-3`}>
              {c.facts.items.map((f) => (
                <div key={f.label} className={CARD}>
                  <p className="font-display text-[clamp(56px,6vw,96px)] font-semibold leading-none tracking-[-0.04em] text-mint-deep">{f.value}</p>
                  <p className="mt-4 text-[clamp(17px,1.3vw,20px)] leading-snug text-navy">{f.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-1 text-[15px] text-ink-soft">
              {c.facts.notes.map((n) => (
                <p key={n.href}>
                  {n.text} <a href={n.href} target="_blank" rel="noopener" className="text-mint-deep underline underline-offset-4">{n.label}</a>
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Live demo */}
      {page.demo && (
        <section id="demo" className={`${SECTION} scroll-mt-10`}>
          <div className="container-site">
            <div className="mx-auto rounded-[24px] bg-navy py-[clamp(20px,1.8vw,26px)] text-white sm:px-[clamp(14px,1.1vw,16px)] lg:max-w-[80%]" style={{ backgroundImage: DARK_GRADIENT }}>
              <div className="grid gap-x-12 gap-y-4 px-5 pb-[clamp(14px,1.4vw,22px)] sm:px-[clamp(12px,1.6vw,24px)] lg:grid-cols-2 lg:items-end">
                <h2 className={`${CARD_H2} max-w-[24ch] text-balance !text-white`}>{c.demo.title}</h2>
                <p className="max-w-[60ch] text-[clamp(16px,1.1vw,17px)] leading-[1.6] text-paper/85">{c.demo.text}</p>
              </div>
              <ProductDemo {...page.demo} src={demoHref(page.demo.src, locale)} button={c.demo.button} openLink={c.demo.openLink} product={page.slug} />
            </div>
          </div>
        </section>
      )}

      {/* 4. Pain points and the answer */}
      <section id="why" className={`${SECTION} scroll-mt-16`}>
        <div className="container-site">
          <h2 className={H2}>{c.painTitle}</h2>
          <div className={`${GRID} md:grid-cols-2`}>
            {c.pains.map((p) => (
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

      {/* 5. Features */}
      <section id="features" className={`${SECTION} scroll-mt-16`}>
        <div className="container-site">
          <h2 className={H2}>{c.featuresTitle}</h2>
          <p className={LEAD}>{c.featuresText}</p>
          <div className={`${GRID} lg:grid-cols-3`}>
            {c.features.map((f) => (
              <FeatureCard key={f.title} feature={f} locale={locale} />
            ))}
          </div>
          <div className={`mt-5 grid items-center gap-x-12 gap-y-6 rounded-[24px] bg-navy text-white lg:grid-cols-[1fr_auto] ${PAD}`} style={{ backgroundImage: DARK_GRADIENT }}>
            <div>
              <h3 className={`${CARD_H2} !text-white`}>{c.custom.title}</h3>
              <p className="mt-3 max-w-[72ch] text-[clamp(17px,1.2vw,19px)] leading-[1.6] text-paper/85">{c.custom.text}</p>
            </div>
            <TrackedLink href={`${CONFIGURATORS_PATH}#builder`} className="btn btn-spark justify-self-start" {...cta('custom')}>
              {c.custom.cta} <Arrow />
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* What comes out for the workshop */}
      {c.documents && (
        <section id="documents" className={`${SECTION} scroll-mt-16`}>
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

      {/* 6. Integrations and ownership */}
      <section id="integrations" className={`${SECTION} scroll-mt-16`}>
        <div className="container-site grid gap-5 lg:grid-cols-3">
          <div className={`${CARD} min-w-0 lg:col-span-2`}>
            <h2 className={CARD_H2}>{c.integrationTitle}</h2>
            <p className={LEAD}>{c.integrationText}</p>
            <LogoBand logos={c.integrationSystems.map((name) => ({ name }))} tone="light" className="mt-[clamp(28px,3vw,44px)]" />
          </div>
          <div className={`rounded-[24px] bg-mint/20 ${PAD}`}>
            <h2 className={CARD_H2}>{c.ownerTitle}</h2>
            <p className="mt-5 text-[clamp(17px,1.2vw,19px)] leading-[1.6] text-ink-soft"><BrandText>{c.ownerText}</BrandText></p>
          </div>
        </div>
      </section>

      {/* 7. Case: a client, or what the demo on this page would bring */}
      {c.ownCase && !c.caseStudy && (
        <section id="result" className={`${SECTION} scroll-mt-16`}>
          <div className="container-site">
            <h2 className={H2}>{c.ownCase.title}</h2>
            <p className={LEAD}>{c.ownCase.text}</p>
            <div className={`${GRID} lg:grid-cols-2`}>
              <div className={`${CARD} flex flex-col`}>
                <h3 className={COMPARE_TITLE}>{c.ownCase.before.title}</h3>
                <div className={`${COMPARE_LEAD} flex items-center bg-paper`}>
                  <p className="-rotate-1 font-normal italic text-[#2b4a8b]">“{c.ownCase.before.quote}”</p>
                </div>
                {/* The open questions, jotted down by hand: same pen as the whiteboard on the ERP page. */}
                <ul className={`${COMPARE_ROWS} divide-[var(--line)] italic`}>
                  {c.ownCase.before.rows.map((r) => (
                    <li key={r} className="py-3">
                      <span className="inline-block origin-left -rotate-1 text-[clamp(18px,1.35vw,21px)] font-medium leading-[1.3] text-[#2b4a8b]">{r}</span>
                    </li>
                  ))}
                </ul>
                <p className={`${COMPARE_RESULT} border-navy text-navy`}>{c.ownCase.before.result}</p>
              </div>
              <div className={`flex flex-col rounded-[24px] bg-navy text-white ${PAD}`}>
                <h3 className={`${COMPARE_TITLE} !text-white`}>{c.ownCase.after.title}</h3>
                {/* The rows in the box are what the customer entered, the rows below follow from that. */}
                <dl className="flex grow flex-col">
                  <div className={`${COMPARE_LEAD} flex flex-col justify-center gap-2 bg-navy-soft`}>
                    {c.ownCase.after.rows.slice(0, c.ownCase.after.entered ?? 1).map((r) => (
                      <div key={r.name} className="flex flex-wrap items-baseline justify-between gap-x-6">
                        <dt className="text-paper/75">{r.name}</dt>
                        <dd className="font-semibold text-white">{r.value}</dd>
                      </div>
                    ))}
                  </div>
                  <div className={`${COMPARE_ROWS} divide-white/15`}>
                    {c.ownCase.after.rows.slice(c.ownCase.after.entered ?? 1).map((r) => (
                      <div key={r.name} className="flex items-baseline justify-between gap-6 py-3">
                        <dt className="text-paper/75">{r.name}</dt>
                        <dd className="text-right font-semibold">{r.value}</dd>
                      </div>
                    ))}
                  </div>
                </dl>
                <p className={`${COMPARE_RESULT} border-mint text-mint`}>{c.ownCase.after.result}</p>
              </div>
            </div>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {c.ownCase.steps.map((s) => (
                <li key={s.title} className="overflow-hidden rounded-[24px] border border-[var(--line)] bg-white">
                  <div className="relative aspect-[16/10]">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className={PAD}>
                    <h3 className={CARD_TITLE}>{s.title}</h3>
                    <p className={CARD_TEXT}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <TrackedLink href={c.ownCase.href} className="mt-7 inline-block text-[17px] font-semibold text-mint-deep underline underline-offset-4" {...cta('own_case')}>
              {c.ownCase.link}
            </TrackedLink>
          </div>
        </section>
      )}
      {c.caseStudy && (
        <section id="result" className={`${SECTION} scroll-mt-16`}>
          <div className="container-site">
            <div className={`${CARD} grid gap-x-14 gap-y-5 lg:grid-cols-2`}>
              <h2 className={H2}>{c.caseStudy.title}</h2>
              <div>
                <p className="text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft"><BrandText>{c.caseStudy.text}</BrandText></p>
                {c.caseStudy.quote && (
                  <figure className="mt-6">
                    <blockquote className="text-[clamp(19px,1.6vw,24px)] font-medium leading-snug text-navy">“{c.caseStudy.quote.text}”</blockquote>
                    <figcaption className="mt-3 text-[15px] text-ink-soft">{c.caseStudy.quote.author}, {c.caseStudy.quote.role}</figcaption>
                  </figure>
                )}
                <TrackedLink href={c.caseStudy.href} className="mt-6 inline-block font-semibold text-mint-deep underline underline-offset-4" {...cta('case')}>
                  {c.caseStudy.link}
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. Questions */}
      <section id="faq" className={`${SECTION} scroll-mt-16`}>
        <div className="container-site">
          <h2 className={H2}>{c.faqTitle}</h2>
          <FaqAccordion items={c.faq} />
          <ReadNext locale={locale} page="product" />
        </div>
      </section>

      {/* 9. Closing card */}
      <section className="bg-paper pb-[clamp(56px,7vw,104px)] pt-[clamp(36px,4.6vw,68px)]">
        <div className="container-site">
          <div className="rounded-[24px] bg-navy p-[clamp(28px,5vw,80px)] text-white" style={{ backgroundImage: DARK_GRADIENT }}>
            <h2 className={`${H2} !text-white`}>{c.finalTitle}</h2>
            <p className="mt-5 max-w-[56ch] text-[clamp(17px,1.3vw,20px)] leading-[1.6] text-paper/85">{c.finalText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedLink href={CTA_HREF} className="btn btn-spark" {...cta('final')}>
                {hero.demo} <Arrow />
              </TrackedLink>
              <TrackedLink href={`${CONFIGURATORS_PATH}#builder`} className="btn btn-ghost" {...cta('final_price')}>
                {c.finalSecondary}
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
