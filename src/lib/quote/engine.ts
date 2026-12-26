import 'server-only';
import { CONF_GROUPS, CONF_MAX, CONF_NOT_IN_ERP, CONF_PART_IDS } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY } from '@/content/configuratorCopy';
import { ERP_BUILDER_NL, SHARED_PARTS } from '@/content/erpBuilder';
import { amountsIn } from '@/lib/pricing/estimate';
import { CURRENCIES, type Currency } from '@/lib/pricing/markets';
import { quoteContent, quoteFacts } from './content';
import { QUOTE_LANGS, toEstimate, type QuoteInput } from './input';
import { quoteMail } from './mail';
import { quoteAmountText, quotePdf, type QuoteAmounts, type QuoteMeta } from './pdf';

// One place that makes a quote, for the website and for the wizard in SEMANU OPS. The
// price list never leaves this server: OPS gets names and finished totals.

export async function quoteAmounts(input: QuoteInput): Promise<{ amounts: QuoteAmounts; calculated: QuoteAmounts } | null> {
  if (!CURRENCIES.includes(input.currency as Currency)) return null;
  const calculated = await amountsIn(toEstimate(input.choices), input.currency as Currency);
  if (!calculated) return null;
  const self = input.choices.hosting === 'self';
  return { calculated: { once: calculated.once, monthly: self ? 0 : calculated.monthly }, amounts: { once: input.once ?? calculated.once, monthly: self ? 0 : (input.monthly ?? calculated.monthly) } };
}

export async function makeQuote(input: QuoteInput, meta: QuoteMeta) {
  const priced = await quoteAmounts(input);
  if (!priced) return null;
  const { amounts } = priced;
  const pdf = await quotePdf(input, amounts, meta);
  const text = { once: quoteAmountText(amounts.once, input), monthly: quoteAmountText(amounts.monthly, input) };
  const version = meta.version > 1 ? ` v${meta.version}` : '';
  return {
    ...priced,
    text,
    facts: quoteFacts(input, text),
    ...quoteMail(input, amounts, meta),
    filename: `${quoteContent(input).copy.file} ${meta.number}${version} - SEMANU.pdf`,
    pdf: pdf.toString('base64'),
  };
}

/** Everything the wizard in OPS can choose from. */
export function quoteCatalog() {
  const nl = CONFIGURATOR_COPY.nl;
  return {
    langs: QUOTE_LANGS,
    currencies: CURRENCIES,
    max: CONF_MAX,
    configurator: {
      sizes: nl.sizes,
      models: { yes: nl.modelsYes.name, no: nl.modelsNo.name },
      groups: nl.groups,
      parts: CONF_PART_IDS.map((id) => ({ id, name: nl.parts[id], group: CONF_GROUPS[id], inErp: !CONF_NOT_IN_ERP.includes(id) })),
    },
    erp: ERP_BUILDER_NL.phases.map((p) => ({ title: p.title, modules: p.modules.map((m) => ({ id: m.id, name: m.name, text: m.text, parts: m.parts, onRequest: !!m.onRequest, shared: SHARED_PARTS[m.id] ?? {} })) })),
  };
}
