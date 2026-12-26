import 'server-only';
import { env } from '@/lib/env';
import { currencyOf, type Market } from '@/lib/pricing/markets';
import { submitContactHeaders } from '@/lib/semanu-leads';
import type { ContactLeadInput } from '@/lib/validation';
import { lookupVat, type VatResult } from '@/lib/vat/vies';
import { QUOTE_LANGS, quoteInputSchema, type QuoteCustomer, type QuoteInput, type QuoteLang } from './input';

const STATUS: Record<VatResult['status'], QuoteCustomer['vatStatus']> = { valid: 'valid', not_found: 'not_found', malformed: 'not_found', unavailable: 'unchecked', outside_eu: 'unchecked' };

/** The quote for a request on the website. The VAT number is checked here again, the browser is not trusted. */
export async function quoteFromLead(d: ContactLeadInput, market: Market | null): Promise<QuoteInput | null> {
  if (!d.quote) return null;
  const found = d.vat ? await lookupVat(d.vat) : null;
  // What the visitor typed wins; the register fills the gaps.
  const own = !!(d.street || d.city);
  return quoteInputSchema.parse({
    lang: (QUOTE_LANGS as readonly string[]).includes(d.sourceLocale ?? '') ? (d.sourceLocale as QuoteLang) : 'nl',
    currency: currencyOf(market),
    customer: {
      company: d.company,
      name: `${d.firstname} ${d.lastname}`.trim(),
      email: d.email,
      vat: found?.vat ?? '',
      vatStatus: found ? STATUS[found.status] : 'none',
      street: (own ? d.street : found?.street) ?? '',
      postcode: (own ? d.postalCode : found?.postcode) ?? '',
      city: (own ? d.city : found?.city) ?? '',
      country: (own ? d.country : found?.country) ?? '',
    },
    choices: d.quote,
    once: null,
    monthly: null,
  });
}

/**
 * Asks SEMANU OPS to number, store and mail the quote. Never throws: the lead is already
 * on the board, and the edge function mails Tom itself when making or sending it fails.
 */
export async function requestQuote(d: ContactLeadInput, projectId: string, market: Market | null): Promise<void> {
  try {
    const input = await quoteFromLead(d, market);
    if (!input || !env.semanuEuForwardSecret) return;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const res = await fetch(`${env.semanuSupabaseUrl}/functions/v1/indicative-quotes`, {
        method: 'POST',
        headers: submitContactHeaders(env.semanuSupabaseAnonKey, env.semanuEuForwardSecret),
        body: JSON.stringify({ action: 'site', project_id: projectId, input }),
        signal: AbortSignal.timeout(60_000),
      }).catch(() => null);
      // Any answer means the function has it, and reports its own failures. Only retry when it was never reached.
      if (res && res.status < 500) return;
      console.error(`[quote] indicative-quotes answered ${res?.status ?? 'nothing'} (attempt ${attempt})`);
    }
  } catch (err) {
    console.error('[quote] not requested:', err);
  }
}
