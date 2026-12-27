import Image from 'next/image';
import { BrandText } from '@/components/BrandText';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PageNav } from '@/components/PageNav';
import { TrackedLink } from '@/components/TrackedLink';
import { CONFIGURATORS_PATH } from '@/content/configurators';
import { pageNav } from '@/content/pageNav';
import type { Feature, ProductPage, ProductPageCopy } from '@/content/configurators/types';
import { ProductDemo } from './ProductDemo';

// The nine sections of a configurator landing page: large rounded cards, large
// titles, little text. Copy and media come from src/content/configurators.

const CTA_HREF = '/contact?interest=3d-configurators';
const SECTION = 'bg-paper py-[clamp(36px,4.6vw,68px)] text-ink';
const H2 = 'max-w-[24ch] text-balance font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]';
const CARD_H2 = 'font-display font-semibold leading-[1.1] tracking-[-0.03em] text-navy text-[clamp(26px,2.6vw,40px)]';
const LEAD = 'mt-5 max-w-[60ch] text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft';
const PAD = 'p-[clamp(24px,2.4vw,36px)]';
const CARD = `rounded-[24px] border border-[var(--line)] bg-white ${PAD}`;
const CARD_TITLE = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold leading-tight tracking-[-0.02em] text-navy';
const CARD_TEXT = 'mt-3 text-[clamp(16px,1.15vw,18px)] leading-relaxed text-ink-soft';
const GRID = 'mt-[clamp(28px,3vw,48px)] grid gap-5';
const DARK_GRADIENT =
  'radial-gradient(120% 140% at 88% 8%, rgba(147,230,190,0.20), rgba(147,230,190,0) 55%), radial-gradient(90% 120% at 0% 100%, rgba(147,230,190,0.10), rgba(147,230,190,0) 50%)';

const Arrow = () => <span aria-hidden className="btn-arrow" />;

function FeatureCard({ feature }: { feature: Feature }) {
  const text = (
    <>
      <h3 className={CARD_TITLE}>{feature.title}</h3>
      <p className={CARD_TEXT}>{feature.text}</p>
    </>
  );
  if (!feature.image) return <div className={`rounded-[24px] bg-mint/20 ${PAD}`}>{text}</div>;
  return (
    <div className="grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-white md:grid-cols-2 lg:col-span-2">
      <div className={PAD}>{text}</div>
      <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[300px]">
        <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

export function ProductLanding({ page, copy: c, locale }: { page: ProductPage; copy: ProductPageCopy; locale: string }) {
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
                {c.heroCta} <Arrow />
              </TrackedLink>
              {page.demo && (
                <TrackedLink href="#demo" className="btn btn-ghost-ink" {...cta('hero_demo')}>
                  {c.heroDemoCta}
                </TrackedLink>
              )}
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
            <div className="rounded-[24px] bg-navy py-[clamp(24px,2.2vw,32px)] text-white sm:px-[clamp(14px,1.1vw,16px)]" style={{ backgroundImage: DARK_GRADIENT }}>
              <div className="grid gap-x-12 gap-y-4 px-5 pb-[clamp(14px,1.4vw,22px)] sm:px-[clamp(12px,1.6vw,24px)] lg:grid-cols-2 lg:items-end">
                <h2 className={`${H2} !text-white`}>{c.demo.title}</h2>
                <p className="max-w-[60ch] text-[clamp(17px,1.2vw,19px)] leading-[1.6] text-paper/85">{c.demo.text}</p>
              </div>
              <ProductDemo {...page.demo} src={locale === 'nl' ? page.demo.src : `${page.demo.src}?locale=${locale}`} title={c.demo.frameTitle} button={c.demo.button} openLink={c.demo.openLink} product={page.slug} />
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
              <FeatureCard key={f.title} feature={f} />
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

      {/* 6. Integrations and ownership */}
      <section id="integrations" className={`${SECTION} scroll-mt-16`}>
        <div className="container-site grid gap-5 lg:grid-cols-3">
          <div className={`${CARD} lg:col-span-2`}>
            <h2 className={CARD_H2}>{c.integrationTitle}</h2>
            <p className={LEAD}>{c.integrationText}</p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {c.integrationSystems.map((s) => (
                <li key={s} className="rounded-xl bg-paper px-4 py-2.5 text-[16px] font-semibold text-navy">{s}</li>
              ))}
            </ul>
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
                <h3 className={CARD_TITLE}>{c.ownCase.before.title}</h3>
                <p className="mt-5 rounded-[16px] bg-paper px-5 py-4 text-[clamp(16px,1.15vw,18px)] leading-relaxed text-navy">“{c.ownCase.before.quote}”</p>
                <ul className="mb-6 mt-5 grid gap-x-6 gap-y-3 text-[clamp(16px,1.15vw,18px)] text-ink-soft sm:grid-cols-2">
                  {c.ownCase.before.rows.map((r) => (
                    <li key={r} className="flex gap-3"><span aria-hidden className="font-semibold text-mint-deep">?</span>{r}</li>
                  ))}
                </ul>
                <p className="mt-auto text-[clamp(17px,1.3vw,20px)] font-semibold leading-snug text-navy">{c.ownCase.before.result}</p>
              </div>
              <div className={`flex flex-col rounded-[24px] bg-navy text-white ${PAD}`}>
                <h3 className={`${CARD_TITLE} !text-white`}>{c.ownCase.after.title}</h3>
                <dl className="mb-6 mt-5 grid gap-y-3 text-[clamp(16px,1.15vw,18px)]">
                  {c.ownCase.after.rows.map((r) => (
                    <div key={r.name} className="flex items-baseline justify-between gap-6">
                      <dt className="text-paper/75">{r.name}</dt>
                      <dd className="text-right font-semibold">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto text-[clamp(17px,1.3vw,20px)] font-semibold leading-snug text-mint">{c.ownCase.after.result}</p>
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
                {c.finalCta} <Arrow />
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
