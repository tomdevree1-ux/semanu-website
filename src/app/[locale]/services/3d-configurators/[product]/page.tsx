import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import { ProductLanding } from '@/components/configurator/ProductLanding';
import { CONFIGURATORS_PATH, PRODUCT_PAGES, getProductPage, productLocales, productPath } from '@/content/configurators';
import { serviceBySlug, type ServicesLocale } from '@/content/services';
import { AREA_SERVED } from '@/lib/seo/area-served';
import { pageMetadata } from '@/lib/seo/metadata';
import { env } from '@/lib/env';

type Props = { params: Promise<{ locale: string; product: string }> };

export const generateStaticParams = () => PRODUCT_PAGES.map((p) => ({ product: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product } = await params;
  const found = getProductPage(product, locale);
  if (!found) return {};
  return pageMetadata({
    title: found.copy.metaTitle,
    description: found.copy.metaDescription,
    path: productPath(product),
    locale,
    availableLocales: productLocales(found.page),
  });
}

/** Landing page of a configurator for one product type; all copy comes from src/content/configurators. */
export default async function ProductConfiguratorPage({ params }: Props) {
  const { locale, product } = await params;
  setRequestLocale(locale);
  const found = getProductPage(product, locale);
  if (!found) notFound();
  const { page, copy: c } = found;

  const base = `${env.siteUrl}/${locale}`;
  const url = `${base}${productPath(product)}`;
  const parent = serviceBySlug(locale as ServicesLocale, '3d-configurators')?.service.title ?? '3D-configurator';
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'semanu.eu', item: base },
        { '@type': 'ListItem', position: 2, name: parent, item: `${base}${CONFIGURATORS_PATH}` },
        { '@type': 'ListItem', position: 3, name: c.serviceName, item: url },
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
      <ProductLanding page={page} copy={c} locale={locale} />
    </SiteShell>
  );
}
