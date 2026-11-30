import { routing, type Locale } from '@/i18n/routing';
import { renderSecretsPage } from '@/lib/secrets/page';

export const dynamic = 'force-dynamic';

/** GET /{locale}/secrets: standalone page to share a secret (no site layout). */
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) return new Response('Not found', { status: 404 });
  const { html, headers } = renderSecretsPage(locale as Locale, 'create', process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '');
  return new Response(html, { status: 200, headers });
}
