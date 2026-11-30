import { routing, type Locale } from '@/i18n/routing';
import { renderSecretsPage } from '@/lib/secrets/page';

export const dynamic = 'force-dynamic';

/** GET /{locale}/secrets/open: standalone page to open a secret. The id, the
 *  access token and the key come after '#' and never reach this server. */
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) return new Response('Not found', { status: 404 });
  const { html, headers } = renderSecretsPage(locale as Locale, 'open', '');
  return new Response(html, { status: 200, headers });
}
