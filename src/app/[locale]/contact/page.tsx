import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SiteShell } from '@/components/SiteShell';
import { BookingCard } from '@/components/BookingCard';
import { ContactForm } from '@/components/ContactForm';
import { env } from '@/lib/env';
import { PHONE_DISPLAY, PHONE_TEL_HREF } from '@/lib/contact';
import { pageMetadata } from '@/lib/seo/metadata';

// Descriptive page title (Tom, December 2026) instead of the bare nav label.
const CONTACT_TITLE: Record<string, string> = {
  nl: 'Contact: plan een vrijblijvend gesprek',
  en: 'Contact: book a no-obligation call',
  de: 'Kontakt: unverbindliches Gespräch vereinbaren',
  fr: 'Contact : planifiez un échange sans engagement',
  es: 'Contacto: concierte una conversación sin compromiso',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  // The intro on the page also offers the calendar and is too long for a search result.
  const tc = await getTranslations({ locale, namespace: 'contact' });
  return pageMetadata({
    title: CONTACT_TITLE[locale] ?? `${t('contact')}`,
    description: tc('metaDescription'),
    path: '/contact',
    locale,
  });
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  // SEO: structured data so search engines + Google Business can read the
  // contact info from a stable, indexable URL (the whole point of /contact
  // being a real page rather than only a modal).
  // Reference the single canonical organisation node (emitted in the layout) by
  // @id and attach the ContactPoint to it, rather than declaring a second, partial
  // Organization. Keeps the email crawlable on this stable URL (so AI assistants
  // can answer "how do I contact semanu") without creating a duplicate entity.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${env.siteUrl}/#organization`,
    email: 'hello@semanu.eu',
    telephone: PHONE_DISPLAY,
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@semanu.eu',
      telephone: PHONE_DISPLAY,
      contactType: 'customer service',
      availableLanguage: ['de', 'fr', 'en', 'es', 'nl'],
    },
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Form left (read first, left to right), heading and contact details right.
          Compact vertical rhythm so the whole form fits one desktop screen. */}
      <section className="bg-band-tint py-10 text-ink lg:py-12">
        <div className="container-site grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:order-2 lg:col-span-5 lg:pt-6">
            <span className="eyebrow text-navy">{t('eyebrow')}</span>
            <h1 className="h2 mt-4 text-ink">{t('h2')}</h1>
            <p className="lead mt-4 text-ink-soft">{t('intro')}</p>

            <dl className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-navy">
                  {t('emailLabel')}
                </dt>
                <dd className="mt-1">
                  <a href="mailto:hello@semanu.eu" className="hover:text-navy">
                    hello@semanu.eu
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-navy">
                  {t('phoneLabel')}
                </dt>
                <dd className="mt-1">
                  <a href={PHONE_TEL_HREF} className="hover:text-navy">
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-navy">
                  {t('cityLabel')}
                </dt>
                <dd className="mt-1">{t('city')}</dd>
              </div>
              <div>
                <dt className="text-sm text-navy">
                  {t('timeLabel')}
                </dt>
                <dd className="mt-1">{t('time')}</dd>
              </div>
            </dl>
            <BookingCard />
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <h2 className="sr-only">{t('formTitle')}</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
