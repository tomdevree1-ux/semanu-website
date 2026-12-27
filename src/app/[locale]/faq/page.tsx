import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import { Chevron } from '@/components/Chevron';
import { FAQ_UI, getFaq, type FaqLocale } from '@/content/faqServices';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo/metadata';

// General questions only; the questions about a service rank with the page of that service.
const FAQ_DESC: Record<string, string> = {
  nl: 'Hoe start een project met semanu, wat kost het en wie wordt eigenaar van de code? Antwoorden over samenwerken, eigendom, hosting in de EU en onderhoud.',
  de: 'Wie beginnt ein Projekt mit semanu, was kostet es und wem gehört der Code? Antworten zu Zusammenarbeit, Eigentum, Hosting in der EU und Wartung.',
  fr: 'Comment démarre un projet avec semanu, combien coûte-t-il et à qui appartient le code ? Réponses sur la collaboration, l’hébergement UE et la maintenance.',
  en: 'How does a project with semanu start, what does it cost and who owns the code? Answers about working together, ownership, EU hosting and maintenance.',
  es: '¿Cómo empieza un proyecto con semanu, cuánto cuesta y de quién es el código? Respuestas sobre colaboración, propiedad, alojamiento en la UE y mantenimiento.',
};

const FAQ_TITLE: Record<string, string> = {
  nl: 'FAQ: samenwerken, eigendom en hosting',
  de: 'FAQ: Zusammenarbeit, Eigentum und Hosting',
  fr: 'FAQ : collaboration, propriété et hébergement',
  en: 'FAQ: working together, ownership and hosting',
  es: 'FAQ: colaboración, propiedad y alojamiento',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({
    title: FAQ_TITLE[locale] ?? FAQ_TITLE.en,
    description: FAQ_DESC[locale] ?? FAQ_DESC.en,
    path: '/faq',
    locale,
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc: FaqLocale = (['de', 'fr', 'en', 'es', 'nl'] as const).includes(locale as FaqLocale)
    ? (locale as FaqLocale)
    : 'de';
  const ui = FAQ_UI[loc];
  const groups = getFaq(loc);
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) =>
      g.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    ),
  };

  return (
    <SiteShell>
      <JsonLd data={faqLd} />
      <section className="flow-herowash-paper py-16 text-ink sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="max-w-md lg:sticky lg:top-28 lg:self-start">
            <h1 className="h1-svc">
              {ui.heroH1a}
              <br />
              {ui.heroH1b}
            </h1>
            <p className="lead mt-5 text-ink-soft">{ui.heroSub}</p>
            <Link href="/contact" className="btn btn-spark mt-8">
              {ui.askMore} <span aria-hidden className="btn-arrow" />
            </Link>
          </div>

          <div className="space-y-10">
            {groups.map((g) => (
              <section key={g.name}>
                <h2 className="font-display text-xl text-ink">{g.name}</h2>
                <div className="mt-4 divide-y divide-[var(--line)] border-b border-[var(--line)]">
                  {g.faqs.map((f) => (
                    <details key={f.q} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                        <h3 className="font-display text-lg text-ink">{f.q}</h3>
                        <span className="shrink-0 text-mint-deep transition-transform group-open:rotate-180">
                          <Chevron open={false} className="h-5 w-5" />
                        </span>
                      </summary>
                      <p className="max-w-[68ch] pb-5 leading-relaxed text-ink-soft">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="font-display text-xl text-ink">{ui.servicesTitle}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  { href: '/services/3d-configurators#faq', label: ui.configurators },
                  { href: '/services/business-software#faq', label: ui.software },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="flex items-center justify-between gap-4 rounded-card border border-[var(--line)] bg-white px-6 py-5 font-semibold text-navy transition-colors hover:border-navy">
                    {l.label} <span aria-hidden className="btn-arrow shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
