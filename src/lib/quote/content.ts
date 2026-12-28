import 'server-only';
import { regionalDeep, regionOf } from '@/lib/regional';
import { CONF_GROUPS, CONF_PART_IDS, type ConfGroup, type ConfPart } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY } from '@/content/configuratorCopy';
import { CONFIGURATOR, partsInConfigurator } from '@/content/erpBuilder';
import { ERP_BUILDER } from '@/content/erpBuilderCopy';
import { ERP_QUOTE, type ErpQuoteCopy } from '@/content/erpQuoteCopy';
import { EXTRA_COPY, OFFER_COPY, type ExtraCopy } from '@/content/offerCopy';
import { PART_TEXTS } from '@/content/quoteParts';
import { QUOTE_COPY, type QuoteCopy } from '@/content/quoteCopy';
import type { QuoteChoices, QuoteConf as Conf, QuoteFamily, QuoteInput, QuoteLang, QuoteLine } from './input';

// Turns the choices into what the quote says. The pdf, the mail and the audit trail in
// OPS all read this, so they can never disagree.

/** `text`: what it does. `parts`: what is chosen within it. */
export type Row = { name: string; text: string; parts?: string; inConf?: string; onRequest?: boolean };
/** Everything a row says, in one line. */
export const rowText = (r: Row) => [r.text, r.parts, r.inConf].filter(Boolean).map((t, i, all) => (i < all.length - 1 ? t!.replace(/([^.])$/, '$1.') : t)).join(' ');
export type Group = { title: string; rows: Row[] };
/** `family`: where it belongs. `key` or `wish` tells SEMANU OPS what to replace when Tom gives it a price. */
export type OnRequest = { name: string; text: string; family: string; key?: QuoteLine['settles']; wish?: string };
export type QuoteContent = { lang: QuoteLang; copy: QuoteCopy; extra: ExtraCopy; product: string; groups: Group[]; onRequest: OnRequest[]; modules: number; erp: ErpQuoteCopy | null };

export const fill = (s: string, values: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (all, k: string) => (k in values ? String(values[k]) : all));

/** "Stuklijst, zaaglijst, CAD- of CNC-bestand": a word after the first loses its capital, an abbreviation keeps it. */
export const sentence = (parts: string[], lang: QuoteLang) =>
  parts.map((p, i) => (i && /^IJ[a-z]/.test(p) ? `ij${p.slice(2)}` : i && lang !== 'de' && !/^\S*[A-Z0-9]\S*[A-Z0-9]/.test(p.slice(0, 4)) ? p[0].toLowerCase() + p.slice(1) : p)).join(', ');

type Lines = (family: string) => QuoteLine[];
const withText = (l: { name: string; text: string }) => (l.text ? `${l.name} (${l.text})` : l.name);
/** Never an empty description for what was on request and got a price. */
const lineText = (l: QuoteLine, lang: QuoteLang) => {
  const t = PART_TEXTS[lang];
  return l.settles ? `${l.text || t.settles[l.settles]} ${t.inTotal}` : l.text;
};
/** What Tom gave a price to is no longer on request. */
const open = (items: OnRequest[], families: QuoteFamily[]): OnRequest[] => {
  const settled = families.flatMap((f) => f.lines.map((l) => l.settles));
  return items.filter((i) => !i.key || !settled.includes(i.key));
};

function confParts(conf: Conf, copy: QuoteCopy, lang: QuoteLang): string[] {
  const names = CONFIGURATOR_COPY[lang].parts;
  const name = (id: ConfPart) => (id === 'dealers' ? fill(copy.dealers, { n: conf.dealers }) : names[id]);
  return CONF_PART_IDS.filter((id) => conf.parts.includes(id)).map(name);
}

const familiesText = (n: number, copy: QuoteCopy) => (n === 1 ? copy.family : fill(copy.families, { n }));

function confOnRequest(conf: Conf, copy: QuoteCopy): OnRequest[] {
  return [
    ...(conf.size === 'fixed' && conf.models === 'no' ? [{ family: CONFIGURATOR, key: 'models' as const, name: copy.models, text: copy.modelsText }] : []),
    ...conf.own.map((o) => ({ family: CONFIGURATOR, wish: o.text, name: o.text, text: copy.ownText })),
  ];
}

function configurator(conf: Conf, lang: QuoteLang, copy: QuoteCopy, extra: ExtraCopy, lines: Lines): Pick<QuoteContent, 'groups' | 'onRequest'> {
  const site = CONFIGURATOR_COPY[lang];
  const texts = PART_TEXTS[lang];
  const size = site.sizes[conf.size];
  const first: Row[] = [
    { name: size.name, text: size.text },
    { name: familiesText(conf.families, copy), text: texts.families },
    { name: copy.logic, text: texts.logic },
  ];
  const parts = (group: ConfGroup): Row[] =>
    CONF_PART_IDS.filter((id) => CONF_GROUPS[id] === group && conf.parts.includes(id)).map((id) => ({ name: id === 'dealers' ? fill(copy.dealers, { n: conf.dealers }) : site.parts[id], text: texts.parts[id] }));
  const groups: Group[] = [
    { title: copy.yourConfigurator, rows: first },
    { title: site.groups.documents, rows: parts('documents') },
    { title: site.groups.plans, rows: parts('plans') },
    {
      title: site.groups.sales,
      rows: [
        ...parts('sales'),
        ...(conf.languages ? [{ name: fill(copy.languagesText, { n: conf.languages + 2 }), text: texts.languages }] : []),
        ...(conf.integrations ? [{ name: conf.integrations === 1 ? copy.integrationOne : fill(copy.integrationsText, { n: conf.integrations }), text: texts.integrations }] : []),
      ],
    },
    {
      title: extra.extraGroup,
      rows: [
        ...lines(CONFIGURATOR).map((l) => ({ name: l.name, text: lineText(l, lang) })),
        // In the list too, so nobody reads the total as the price with the models in it.
        ...(confOnRequest(conf, copy).some((o) => o.key === 'models') && !lines(CONFIGURATOR).some((l) => l.settles === 'models')
          ? [{ name: copy.models, text: `${texts.settles.models} ${texts.onTop}`, onRequest: true }] : []),
      ],
    },
  ];
  return { groups: groups.filter((g) => g.rows.length), onRequest: confOnRequest(conf, copy) };
}

function erp(c: Extract<QuoteChoices, { kind: 'erp' }>, lang: QuoteLang, copy: QuoteCopy, lines: Lines, families: QuoteFamily[]): Pick<QuoteContent, 'groups' | 'onRequest' | 'modules'> {
  const e = ERP_QUOTE[lang];
  const onRequest: OnRequest[] = [];
  const reporting = !families.some((f) => f.lines.some((l) => l.settles === 'reporting'));
  const groups: Group[] = [];
  let modules = 0;
  for (const phase of ERP_BUILDER[lang].phases) {
    const rows: Row[] = [];
    for (const m of phase.modules) {
      const chosen = c.modules[m.id];
      if (!chosen) continue;
      modules += 1;
      if (m.id === CONFIGURATOR && c.conf) {
        const conf = c.conf;
        rows.push({
          name: m.name,
          text: m.text,
          parts: `${e.has}${lang === 'fr' ? '\u00a0' : ''}: ${sentence([
            CONFIGURATOR_COPY[lang].sizes[conf.size].name, familiesText(conf.families, copy), ...confParts(conf, copy, lang),
            ...(conf.languages ? [fill(copy.languagesText, { n: conf.languages + 2 })] : []),
            ...(conf.integrations ? [conf.integrations === 1 ? copy.integrationOne : fill(copy.integrationsText, { n: conf.integrations })] : []),
            ...lines(m.id).map(withText),
          ], lang)}`,
        });
        onRequest.push(...confOnRequest(conf, copy));
        continue;
      }
      const inConf = partsInConfigurator(m.id, c.modules[CONFIGURATOR] ? c.conf : null);
      const parts = [...m.parts.filter((_, i) => chosen.parts.includes(i) && !inConf.includes(i)), ...lines(m.id).map(withText)];
      rows.push({
        name: m.name,
        text: m.text,
        ...(parts.length ? { parts: `${e.has}${lang === 'fr' ? '\u00a0' : ''}: ${sentence(parts, lang)}` } : {}),
        ...(inConf.length ? { inConf: fill(e.inConf, { parts: sentence(inConf.map((i) => m.parts[i]), lang) }) } : {}),
        ...(m.onRequest && reporting ? { onRequest: true } : {}),
      });
      if (m.onRequest) onRequest.push({ family: m.id, key: 'reporting', name: m.name, text: e.reporting });
      onRequest.push(...chosen.own.map((o) => ({ family: m.id, wish: o, name: `${m.name}: ${o}`, text: copy.ownText })));
    }
    if (rows.length) groups.push({ title: phase.title, rows });
  }
  groups.unshift({ title: '', rows: [{ name: e.base, text: e.baseText, parts: `${e.has}${lang === 'fr' ? '\u00a0' : ''}: ${e.baseParts}` }] });
  for (const l of lines('base')) groups[0].rows.push({ name: l.name, text: lineText(l, lang) });
  onRequest.push({ family: 'base', key: 'migration', name: e.migration, text: e.migrationText });
  return { groups, onRequest, modules };
}

/** Product families that only exist in SEMANU OPS: one row each, the article lines behind it. */
const ownRows = (families: QuoteFamily[], lang: QuoteLang): Row[] =>
  families.filter((f) => f.id.startsWith('own-')).map((f) => {
    const names = f.lines.map(withText);
    return { name: f.name, text: [f.text && names.length ? `${f.text.replace(/[.:]$/, '')}.` : f.text, names.length ? sentence(names, lang) : ''].filter(Boolean).join(' ') };
  });

export function quoteContent(input: Pick<QuoteInput, 'choices' | 'lang'> & Partial<Pick<QuoteInput, 'doc' | 'families' | 'terms' | 'customer'>>): QuoteContent {
  const { choices, families = [] } = input;
  const { lang } = input;
  const offer = input.doc === 'offer' ? OFFER_COPY[lang] : null;
  const base = QUOTE_COPY[lang];
  const copy: QuoteCopy = offer ? { ...base, ...offer, intro: base.intro.map((p, i) => (i === 3 ? offer.letter : p)) } : base;
  const extra = EXTRA_COPY[lang];
  const lines: Lines = (id) => families.filter((f) => f.id === id).flatMap((f) => f.lines);
  const made =
    choices.kind === 'erp' ? { product: ERP_QUOTE[lang].title, erp: ERP_QUOTE[lang], ...erp(choices, lang, copy, lines, families) }
    : choices.kind === 'configurator' ? { product: copy.confTitle, erp: null, modules: 0, ...configurator(choices.conf, lang, copy, extra, lines) }
    : { product: extra.customTitle, erp: null, modules: 0, groups: [] as Group[], onRequest: [] as OnRequest[] };
  const own = ownRows(families, lang);
  if (own.length) made.groups.push({ title: choices.kind === 'custom' ? '' : extra.ownGroup, rows: own });
  // In the words of the client's country. `wish` stays as typed: OPS finds the wish by it.
  return regionalDeep({ lang, copy, extra, ...made, product: input.terms?.subject || made.product, modules: made.modules + (choices.kind === 'erp' ? own.length : 0), onRequest: open(made.onRequest, families) }, regionOf(input.customer?.country, lang), ['wish']);
}

export function customerLines(c: QuoteInput['customer'], lang: QuoteLang = 'nl'): string[] {
  const country = c.country ? new Intl.DisplayNames([lang], { type: 'region' }).of(c.country) : '';
  const place = [c.postcode, c.city].filter(Boolean).join(' ');
  return [c.name, c.vatStatus === 'valid' || c.vatStatus === 'unchecked' ? c.vat : '', c.street, [place, place && country].filter(Boolean).join(', ')].filter(Boolean);
}

const TRIGGER = { signed: 'bij ondertekening', phase1: 'bij de eerste testversie', phase2: 'bij de testversie van fase 2', phase3: 'bij de testversie van fase 3', delivered: 'bij oplevering', date: 'op' };
function termFacts({ terms: t }: QuoteInput): string[] {
  return [
    ...(t.subject ? [`Onderwerp: ${t.subject}`] : []),
    ...(t.signer ? [`Ondertekenaar: ${[t.signer, t.signerRole].filter(Boolean).join(', ')}`] : []),
    `Betaling: ${t.schedule.map((s) => `${s.pct}% ${TRIGGER[s.trigger]}${s.date ? ` ${s.date}` : ''}`).join(', ')}`,
    ...(t.hourly === null ? [] : [`Meerwerk: ${t.hourly} per uur`]),
    `Hosting en SLA: start ${TRIGGER[t.start]}, ${t.yearly ? 'jaarlijks' : 'maandelijks'} vooraf, ${t.term ? `looptijd ${t.term} maanden` : 'geen minimale looptijd'}${t.renewal ? `, verlenging ${t.renewal} maanden` : ''}, opzeg ${t.notice} maanden`,
    ...t.planning.map((p) => `Planning ${p.name}: ${p.when}`),
    ...(t.domain ? [`Webadres: ${t.domain}`] : []),
    ...(t.extra ? [`Bijzondere afspraken: ${t.extra}`] : []),
  ];
}

/** Every fact of a version on its own line, in Dutch: OPS compares two versions with it. */
export function quoteFacts(input: QuoteInput, amounts: { once: string; monthly: string }): string[] {
  const content = quoteContent({ ...input, lang: 'nl' });
  const hosting = { essential: 'SLA Essential', premium: 'SLA Premium', self: 'Klant host zelf' }[input.choices.hosting];
  return [
    `Taal: ${input.lang}`, `Klant: ${input.customer.company}`, `Email: ${input.customer.email}`,
    ...customerLines(input.customer).map((l, i) => (i ? `Adres of btw: ${l}` : `Contact: ${l}`)),
    ...content.groups.flatMap((g) => g.rows.map((r) => `${r.name}: ${rowText(r)}`)),
    ...content.onRequest.map((r) => `Op maat: ${r.name}`),
    ...input.families.flatMap((f) => [...(f.id.startsWith('own-') ? [f] : []), ...f.lines].map((l) => `Eigen prijs ${l.name}: ${l.once} eenmalig, ${l.monthly} per maand`)),
    ...(input.doc === 'offer' ? termFacts(input) : []),
    `Hosting: ${hosting}`, `Eenmalig: ${amounts.once}${input.once === null ? '' : ' (zelf ingesteld)'}`, `Per maand: ${amounts.monthly}${input.monthly === null ? '' : ' (zelf ingesteld)'}`,
  ];
}
