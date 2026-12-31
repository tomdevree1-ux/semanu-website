import 'server-only';
import { CONF_GROUPS, CONF_MAX, CONF_NOT_IN_ERP, CONF_PART_IDS, type ConfPart } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY } from '@/content/configuratorCopy';
import { ERP_BUILDER_NL, SHARED_PARTS } from '@/content/erpBuilder';
import { ERP_BUILDER } from '@/content/erpBuilderCopy';
import { ERP_QUOTE } from '@/content/erpQuoteCopy';
import { EXTRA_COPY } from '@/content/offerCopy';
import { ORDER_COPY } from '@/content/order/orderCopy';
import { orderTerms, type OrderLang } from '@/content/order/orderTerms';
import { QUOTE_COPY } from '@/content/quoteCopy';
import { env } from '@/lib/env';
import { breakdownIn } from '@/lib/pricing/breakdown';
import { CURRENCIES, localNumber, type Currency } from '@/lib/pricing/markets';
import { confLines, ERP_MODULES, sharedAmount, sumLines, type PriceLine } from '@/lib/pricing/priceList';
import { fill, quoteContent, quoteFacts, type OnRequest } from './content';
import { QUOTE_LANGS, toEstimate, type QuoteChoices, type QuoteInput, type QuoteLang } from './input';
import { quoteMail } from './mail';
import { defaultPlanning, type Milestone } from './planning';
import { orderPdf } from './orderPdf';
import { docFileName } from './fileName';
import { quoteAmountText, quotePdf, type QuoteAmounts, type QuoteMeta } from './pdf';

// One place that makes a quote, for the website and for the wizard in SEMANU OPS. The
// browser of a visitor only gets totals; the prices per part go to OPS, for Tom alone.

export type PricedLine = { family: string; name: string; once: number; monthly: number };
export type Priced = { /** What has no price yet. */ open: OnRequest[]; /** What the offer says when Tom fills in no milestones of his own. */ planning: Milestone[]; amounts: QuoteAmounts; calculated: QuoteAmounts; lines: PricedLine[] };

/** Name of a line of the price list, in the language of the quote. */
function lineName(l: PriceLine, choices: QuoteChoices, lang: QuoteLang): Pick<PricedLine, 'family' | 'name'> {
  const extra = EXTRA_COPY[lang];
  const erp = choices.kind === 'erp' ? ERP_BUILDER[lang].phases.flatMap((p) => p.modules).find((m) => m.id === l.family) : undefined;
  if (l.family === 'premium') return { family: 'SLA Premium', name: 'SLA Premium' };
  if (l.family === 'base') return { family: ERP_QUOTE[lang].base, name: ERP_QUOTE[lang].base };
  if (l.family !== 'configurator') return { family: erp?.name ?? l.family, name: l.key === 'base' ? extra.base : (erp?.parts[Number(l.key)] ?? l.key) };
  const copy = QUOTE_COPY[lang];
  const site = CONFIGURATOR_COPY[lang];
  const n = l.n ?? 0;
  const name: Record<string, string> = {
    base: `${extra.base}, ${copy.logic.toLowerCase()}`,
    families: `+${n} ${fill(copy.families, { n: '' }).trim()}`,
    languages: `${copy.languages} (+${n})`,
    integrations: n > 1 ? `${copy.integrations} (${n})` : copy.integrations,
    dealers: fill(copy.dealers, { n }),
  };
  return { family: erp?.name ?? copy.confTitle, name: name[l.key] ?? site.parts[l.key as ConfPart] };
}

export async function quoteAmounts(input: QuoteInput): Promise<Priced | null> {
  if (!CURRENCIES.includes(input.currency as Currency)) return null;
  const { choices } = input;
  const asked = toEstimate(choices);
  const list = asked ? await breakdownIn(asked, input.currency as Currency) : { lines: [], once: 0, monthly: 0 };
  if (asked && !list.lines.length) return null;
  const { lang } = input;
  const self = choices.hosting === 'self';
  const names = Object.fromEntries(ERP_BUILDER[lang].phases.flatMap((p) => p.modules).map((m) => [m.id, m.name]));
  const own = input.families.flatMap((f): PricedLine[] => {
    const family = f.id.startsWith('own-') ? f.name : choices.kind === 'configurator' ? QUOTE_COPY[lang].confTitle : (names[f.id] ?? ERP_QUOTE[lang].base);
    return [
      ...(f.id.startsWith('own-') && (f.once || f.monthly || !f.lines.length) ? [{ family, name: f.name, once: f.once, monthly: f.monthly }] : []),
      ...f.lines.map((l) => ({ family, name: l.name, once: l.once, monthly: l.monthly })),
    ];
  });
  const lines = [...list.lines.map((l) => ({ ...lineName(l, choices, lang), once: l.once, monthly: l.monthly })), ...own].map((l) => (self ? { ...l, monthly: 0 } : l));
  const calculated = sumLines(lines);
  const amounts = { once: input.once ?? calculated.once, monthly: self ? 0 : (input.monthly ?? calculated.monthly) };
  // The weeks go by the amount in euro.
  const euros = (amounts.once * 1000) / (await localNumber(1000, input.currency as Currency, 1));
  return { open: quoteContent(input).onRequest, planning: defaultPlanning(input, euros), lines, calculated, amounts };
}

/** The price for the wizard in OPS, with what each service level costs per month. */
export async function priceWithLevels(input: QuoteInput) {
  const priced = await quoteAmounts(input);
  if (!priced || input.choices.kind === 'custom') return priced;
  const monthly = async (hosting: 'essential' | 'premium') =>
    (await quoteAmounts({ ...input, monthly: null, choices: { ...input.choices, hosting } as QuoteInput['choices'] }))?.amounts.monthly ?? null;
  return { ...priced, levels: { essential: await monthly('essential'), premium: await monthly('premium') } };
}

/** Monthly amount of the service level that was not chosen. Null: no price list for it, or an amount set by hand. */
async function otherLevel(input: QuoteInput): Promise<number | null> {
  const { choices } = input;
  if (choices.kind === 'custom' || choices.hosting === 'self' || input.monthly !== null) return null;
  const other = await quoteAmounts({ ...input, choices: { ...choices, hosting: choices.hosting === 'premium' ? 'essential' : 'premium' } });
  return other?.amounts.monthly ?? null;
}

export async function makeQuote(input: QuoteInput, meta: QuoteMeta) {
  const priced = await quoteAmounts(input);
  if (!priced) return null;
  const { amounts } = priced;
  const pdf = await quotePdf(input, amounts, meta, input.terms.planning.length ? input.terms.planning : priced.planning, await otherLevel(input));
  const text = { once: quoteAmountText(amounts.once, input), monthly: quoteAmountText(amounts.monthly, input) };
  return {
    ...priced,
    text,
    facts: quoteFacts(input, text),
    ...quoteMail(input, amounts, meta),
    filename: docFileName(`${quoteContent(input).copy.file} ${meta.number}`, input.customer.company, meta.version),
    pdf: pdf.toString('base64'),
  };
}

const TITLES: Record<QuoteLang, string> = { nl: 'Opdrachtbon', en: 'Order Form', de: 'Auftrag', fr: 'Bon de commande', es: 'Pedido' };

/**
 * The order form. No pdf when there is no text for it in this language or for this kind of
 * software: SEMANU OPS then makes the draft without one and Tom adds his own.
 */
export async function makeOrder(input: QuoteInput, meta: { number: string; issued: string }) {
  const priced = await quoteAmounts(input);
  if (!priced) return null;
  const lang: OrderLang = input.lang === 'nl' ? 'nl' : 'en';
  const terms = orderTerms(input.choices.kind, input.lang, env.isProduction);
  const c = ORDER_COPY[lang];
  const subject = input.terms.subject || fill(c.defaultSubject, { product: quoteContent({ ...input, lang }).product });
  const base = { ...priced, subject, title: `${TITLES[input.lang]} ${meta.number} - ${subject}`, filename: docFileName(`${TITLES[input.lang]} ${meta.number}`, input.customer.company) };
  if (!terms) return { ...base, pdf: null, fields: null };
  const { pdf, fields } = await orderPdf(input, priced.amounts, meta, terms, lang);
  return { ...base, pdf: pdf.toString('base64'), fields };
}

/** Amounts in OPS are in euro: the wizard asks them in the currency of the quote. An hourly rate rounds up to 5. */
export const inCurrency = (amounts: number[], currency: string, step = 1) => Promise.all(amounts.map((n) => localNumber(n, currency as Currency, step)));

/** One part with fixed sizes and one product family. */
function partPrice(id: ConfPart): [number, number] {
  const l = confLines({ size: 'fixed', families: 1, parts: [id], dealers: 1, languages: 0, integrations: 0 }).find((x) => x.key === id)!;
  return [l.once, l.monthly];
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
      parts: CONF_PART_IDS.map((id) => ({ id, name: nl.parts[id], group: CONF_GROUPS[id], price: partPrice(id), inErp: !CONF_NOT_IN_ERP.includes(id) })),
    },
    erp: ERP_BUILDER_NL.phases.map((p) => ({ title: p.title, modules: p.modules.map((m) => ({ id: m.id, name: m.name, text: m.text, parts: m.parts, price: ERP_MODULES[m.id]?.base ?? null, prices: m.parts.map((_, i) => (SHARED_PARTS[m.id]?.[i] ? sharedAmount(SHARED_PARTS[m.id][i], 'fixed') : (ERP_MODULES[m.id]?.parts[i] ?? null))), onRequest: !!m.onRequest, shared: SHARED_PARTS[m.id] ?? {} })) })),
  };
}
