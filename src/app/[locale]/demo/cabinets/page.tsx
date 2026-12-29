import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { CabinetConfigurator } from '@/components/configurator/CabinetConfigurator';
import { DEMO_TITLE } from '@/content/demo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  // A tool, not a page to find in Google: the landing page of the product has that role.
  return { title: DEMO_TITLE[locale] ?? DEMO_TITLE.en, robots: { index: false, follow: false }, alternates: {} };
}

/** The cabinet configurator on the full screen, in its own tab (no header, footer or WhatsApp button). */
export default async function CabinetDemoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main data-demo-page className="h-[100svh] w-full overflow-hidden">
      <h1 className="sr-only">{DEMO_TITLE[locale] ?? DEMO_TITLE.en}</h1>
      <CabinetConfigurator locale={locale} />
    </main>
  );
}
