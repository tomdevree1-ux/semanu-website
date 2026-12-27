import 'server-only';
import { months } from '@/content/offerCopy';
import { ORDER_COPY, type OrderCopy } from '@/content/order/orderCopy';
import type { Article, OrderLang, OrderTerms } from '@/content/order/orderTerms';
import { customerLines, fill, quoteContent, rowText } from './content';
import type { QuoteInput } from './input';
import { longDate, quoteAmountText, type QuoteAmounts } from './pdf';
import { BOTTOM, CW, DEEP, H, MM, NAVY, pdfKit, WASH, X, type Kit } from './pdfKit';
import { installments, priceRows, table, type PriceRow } from './pdfTerms';

// The order form as a pdf, in the order of 2026-020: the form itself, the general terms, the
// SLA, the specifications and the subprocessors. SEMANU OPS puts it in the tab Work order as
// a draft; the client signs it there. `fields` says where, in points from the bottom left.

export type SignatureBox = { x: number; y: number; w: number; h: number };
export type SignatureFields = { page: number; client: SignatureBox; semanu: SignatureBox; method: 'auto' };
type Meta = { number: string; issued: string };

const NUMBER_W = 34;

/** One numbered text with its bullets; keeps a short text on one page. */
function item(k: Kit, n: string, text: string, bullets: string[] = []) {
  const x = X + NUMBER_W;
  const w = CW - NUMBER_W;
  if (text) {
    k.need(Math.min(k.heightOf(text, { size: 10, width: w }), BOTTOM - 80));
    if (n) k.put(n, X, k.y, { size: 9, color: DEEP, width: NUMBER_W });
    k.y += k.put(text, x, k.y, { size: 10, width: w }) + 5;
  }
  for (const b of bullets) {
    k.need(k.heightOf(b, { size: 10, width: w - 14 }) + 2);
    k.y += k.list([b], x, w, k.y, 10);
  }
  if (bullets.length) k.y += 3;
}

function articles(k: Kit, list: Article[]) {
  k.section = 0;
  for (const a of list) {
    k.start(a.title, 34);
    let n = 0;
    for (const i of a.items) {
      if (i.table) {
        const first = i.table.head.length === 2 ? 90 : 110;
        const rest = (CW - first) / (i.table.head.length - 1);
        table(k, [{ width: first }, ...i.table.head.slice(1).map(() => ({ width: rest }))], i.table.head, i.table.rows);
        k.y += 8;
      } else item(k, i.plain || (!i.text && i.bullets) ? '' : `${k.section}.${(n += 1)}`, i.text ?? '', i.bullets);
    }
  }
}

function chapter(k: Kit, over: string, title: string, sub: string) {
  k.page();
  k.section = 0;
  if (over) k.y += k.put(over, X, k.y, { size: 11, bold: true, color: DEEP }) + 4;
  k.y += k.put(title, X, k.y, { size: 21, bold: true, spacing: -0.5 }) + 4;
  if (sub) k.y += k.put(sub, X, k.y, { size: 10.5 });
  k.y += 7 * MM;
}

function fees(k: Kit, input: QuoteInput, c: OrderCopy, lang: OrderLang, amounts: QuoteAmounts, prices: PriceRow[], sla: string) {
  const t = input.terms;
  const money = (n: number) => `${n < 0 ? '-\u00a0' : ''}${quoteAmountText(Math.abs(n), { ...input, lang })}`;
  const columns = [{ width: CW - 130 }, { width: 130, align: 'right' as const }];
  // Per part only when the client saw that in the offer too.
  const rows = t.showPrices ? priceRows(prices, amounts, input.choices.kind === 'erp', c.adjustment).filter((r) => r.once) : [{ name: c.implementation, once: amounts.once }];
  const currency = `${(new Intl.DisplayNames([lang], { type: 'currency' }).of(input.currency) ?? '').replace(/^Euro$/, 'euro')} (${input.currency})`;
  k.start(c.fees, 90);
  k.y += k.put(c.once, X, k.y, { size: 11, bold: true, color: DEEP }) + 2;
  table(k, columns, null, rows.map((r) => [r.name, money(r.once)]), [c.onceTotal, money(amounts.once)]);
  if (amounts.once > 0) {
    k.y += 10;
    k.need(50);
    k.y += k.put(c.installments, X, k.y) + 2;
    const when = { signed: { nl: 'Bij ondertekening', en: 'When signed' }, delivered: { nl: 'Bij de oplevering', en: 'On delivery' }, date: { nl: 'Op', en: 'On' } };
    table(k, [{ width: 48 }, { width: CW - 148 }, { width: 100, align: 'right' }], null, installments(amounts.once, t.schedule).map((s) => [
      `${s.pct}%`, fill(c.installmentText, { when: s.label || `${when[s.trigger][lang]}${s.date ? ` ${longDate(s.date, lang)}` : ''}`, n: s.due_days ?? 30 }), money(s.amount),
    ]));
  }
  if (sla) {
    k.y += 14;
    k.need(70);
    k.y += k.put(c.monthly[t.start], X, k.y, { size: 11, bold: true, color: DEEP }) + 2;
    table(k, columns, null, [[fill(c.hosting, { sla }), money(amounts.monthly)]], [c.monthlyTotal, money(amounts.monthly)]);
  }
  k.y += 12;
  for (const p of [...(t.hourly === null ? [] : [fill(c.hourly, { price: money(t.hourly) })]), `${fill(c.currency, { currency })} ${c.vat[t.reverseCharge ? 'reverse' : 'normal']}`, ...(sla && t.yearly ? [fill(c.yearly, { price: money(amounts.monthly * 12) })] : [])]) {
    k.need(k.heightOf(p));
    k.y += k.put(p, X, k.y) + 5;
  }
}

export async function orderPdf(input: QuoteInput, amounts: QuoteAmounts, prices: PriceRow[], meta: Meta, terms: OrderTerms, lang: OrderLang): Promise<{ pdf: Buffer; fields: SignatureFields; subject: string }> {
  const c = ORDER_COPY[lang];
  const content = quoteContent({ ...input, lang, doc: 'offer' });
  const t = input.terms;
  const configurator = input.choices.kind === 'configurator';
  const what = configurator ? 'Configurator' : lang === 'nl' ? 'Toepassing' : 'Application';
  const say = (s: string, v: Record<string, string | number> = {}) => fill(s, { what, ...v });
  const sla = { essential: 'SLA Essential', premium: 'SLA Premium', self: '' }[input.choices.hosting];
  const subject = t.subject || fill(c.defaultSubject, { product: content.product });
  const k = pdfKit({ lang, title: `${c.title} ${meta.number}`, subject: `${subject}, ${input.customer.company}` });
  const paragraph = (s: string) => {
    k.need(k.heightOf(s));
    k.y += k.put(s, X, k.y) + 6;
  };

  // ── The form ──
  k.doc.save().translate(X - 5, 16 * MM).scale(0.72).lineWidth(4.6).strokeColor(DEEP).moveTo(7.6, 17.35).lineTo(16.4, 24.5).lineTo(7.6, 31.65).stroke().restore();
  k.put('semanu', X + 14, 16 * MM + 1, { size: 24, bold: true, color: NAVY, spacing: -1.2 });
  k.y = 34 * MM;
  k.put(c.title, X, k.y, { size: 24, bold: true, spacing: -0.6 });
  k.y += k.put(meta.number, X + k.oneLine(c.title, { size: 24, bold: true, spacing: -0.6 }) + 12, k.y, { size: 24, color: DEEP, spacing: -0.6 }) + 3;
  k.y += k.put(subject, X, k.y, { size: 12 }) + 9 * MM;

  k.heading(c.parties);
  const signer = [t.signer || input.customer.name, t.signerRole].filter(Boolean).join(', ');
  const party = (x: number, name: string, lines: string[]) => {
    const w = CW / 2 - 10;
    let at = k.y + k.put(name, x, k.y, { size: 11, bold: true, width: w });
    for (const l of lines) at += l ? k.put(l, x, at, { width: w }) : 6;
    return at;
  };
  const [, ...address] = customerLines({ ...input.customer, name: 'x' }, lang);
  k.y = Math.max(
    party(X, 'SEMANU BV', ['BE 0828.291.116', 'Kattendijkdok-Oostkaai 9', '2000 Antwerpen', c.country, '', c.represented, `Tom de Vree, ${c.role}`, '', c.asSemanu]),
    party(X + CW / 2 + 5, input.customer.company, [...address, '', c.represented, signer, '', c.asClient]),
  );
  k.start(c.subject, 40);
  paragraph(c.subjectText[configurator ? 'configurator' : 'software']);
  if (t.domain) paragraph(say(c.domain, { domain: t.domain }));
  k.start(c.specs, 40);
  c.specsText.forEach(paragraph);
  k.start(c.planning, 110);
  paragraph(c.planningText);
  table(k, [{ width: CW * 0.5 }, { width: CW * 0.5 }], [c.milestone, c.when], [[c.supply, c.supplyWhen], ...t.planning.map((p) => [p.name, p.when])]);
  fees(k, input, c, lang, amounts, prices, sla);

  k.start(c.duration, 60);
  const values = { notice: months(t.notice, lang), term: months(t.term ?? 0, lang), renewal: months(t.renewal ?? 0, lang) };
  const duration = sla
    ? [c.start[t.start], t.term ? `${fill(c.term, values)} ${fill(t.renewal ? c.renewal : c.notice, values)}` : fill(c.noTerm, values), say(c.selfHost)]
    : [say(c.self)];
  duration.forEach((s, i) => item(k, `${k.section}.${i + 1}`, s));
  const special = t.extra.split('\n').map((s) => s.trim()).filter(Boolean);
  if (special.length) {
    k.start(c.special, 40);
    special.forEach((s, i) => item(k, `${k.section}.${i + 1}`, s));
  }
  k.start(c.documents, 90);
  paragraph(sla ? c.documentsText : c.documentsSelf);
  paragraph(c.accept);

  // ── Signature: the labels are what SEMANU OPS looks for in an uploaded pdf ──
  const signH = 215;
  k.need(signH + 8 * MM);
  k.y += 8 * MM;
  k.y += k.put(c.signature, X, k.y, { size: 12.5, bold: true, color: DEEP }) + 8;
  const colW = CW / 2 - 12;
  const signPage = k.doc.bufferedPageRange().count;
  const column = (x: number, name: string, person: string, role: string, date: string): SignatureBox => {
    k.box(x, k.y, colW, signH - 26, WASH, 11);
    let at = k.y + 12;
    at += k.put(fill(c.signFor, { name }), x + 13, at, { size: 11, bold: true, width: colW - 26 }) + 6;
    for (const [label, value] of [[c.name, person], [c.function, role], [c.date, date]]) {
      k.put(label, x + 13, at, { size: 9, width: 60 });
      at += k.put(value || ' ', x + 70, at - 1, { size: 10.5, width: colW - 83 }) + 5;
    }
    at += k.put(c.sign, x + 13, at + 2, { size: 9 }) + 4;
    return { x: Math.round(x + 13), y: Math.round(H - at - 58), w: Math.round(colW - 26), h: 56 };
  };
  const semanu = column(X, 'SEMANU BV', 'Tom de Vree', c.role, longDate(meta.issued, lang));
  const client = column(X + CW / 2 + 12, input.customer.company, t.signer || input.customer.name, t.signerRole, '');

  // ── Terms and annexes ──
  chapter(k, '', c.terms, `${terms.intro} ${fill(c.version, { version: terms.version })}`);
  articles(k, terms.terms);
  if (sla) {
    chapter(k, fill(c.annex, { n: 1 }), c.sla, fill(c.slaChosen, { sla }));
    articles(k, terms.sla);
  }
  chapter(k, fill(c.annex, { n: 2 }), c.specifications, subject);
  k.heading(c.included);
  for (const g of content.groups) {
    if (g.title) {
      k.need(60);
      k.y += 8;
      k.y += k.put(g.title, X, k.y, { size: 11.5, bold: true, color: DEEP }) + 2;
    }
    table(k, [{ width: 42 * MM }, { width: CW - 42 * MM }], null, g.rows.filter((r) => !r.onRequest).map((r) => [r.name, rowText(r)]));
  }
  k.start(c.notIncluded, 60);
  paragraph(content.onRequest.length ? c.notIncludedText : c.notIncludedText.split('. ')[0] + '.');
  if (content.onRequest.length) item(k, '', '', content.onRequest.map((r) => r.name));
  if (sla) {
    chapter(k, fill(c.annex, { n: 3 }), c.processors, c.processorsText);
    table(k, [{ width: CW * 0.28 }, { width: CW * 0.34 }, { width: CW * 0.38 }], c.processorsHead, c.processorRows.map((r) => r.map((s) => say(s))));
  }
  const pdf = await k.finish(0, fill(c.footer, { number: meta.number }), (a, b) => fill(c.page, { a, b }));
  return { pdf, fields: { page: signPage, client, semanu, method: 'auto' }, subject };
}
