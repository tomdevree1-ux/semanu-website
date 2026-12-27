import { EXTRA_COPY } from '@/content/offerCopy';
import 'server-only';
import { formatAmount, type Currency } from '@/lib/pricing/markets';
import { customerLines, fill, quoteContent } from './content';
import type { QuoteInput } from './input';
import { offerTerms, priceTable, type PriceRow } from './pdfTerms';
import { asset, BOTTOM, CW, DEEP, H, MINT, MM, NAVY, PAPER, pdfKit, TOP, W, WASH, X } from './pdfKit';

// The price estimate and the offer as a pdf. Layout approved by Tom on 26 December 2026:
// navy cover, letter, then the quote. No price per part, only totals, unless he turns it on.

export type QuoteMeta = { number: string; version: number; /** yyyy-mm-dd */ issued: string; validUntil: string };
export type QuoteAmounts = { once: number; monthly: number };

export const quoteAmountText = (n: number, input: Pick<QuoteInput, 'currency' | 'lang' | 'choices'>) => {
  const s = formatAmount(n, input.currency as Currency, input.choices.kind === 'erp' ? 'nl' : input.lang);
  // The font has no narrow space, the thousands separator in French.
  return s.replace(/\u202f/g, '\u00a0').replace(/^([€£])/, '$1\u00a0');
};

const LOCALE = { nl: 'nl-BE', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' } as const;
export const longDate = (iso: string, lang: QuoteInput['lang']) => new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));


/** `prices`: what the client may see per part, empty for totals only. */
export function quotePdf(input: QuoteInput, amounts: QuoteAmounts, meta: QuoteMeta, prices: PriceRow[] = []): Promise<Buffer> {
  const content = quoteContent(input);
  const { copy, product, groups, onRequest, erp, lang } = content;
  const offer = input.doc === 'offer';
  const k = pdfKit({ lang, title: `${copy.title} ${meta.number}`, subject: `${product} ${copy.for} ${input.customer.company}` });
  const { doc, put, heightOf, oneLine, page, need, dotted, box, pill, list, heading, start } = k;

  // ── Cover ──
  doc.rect(0, 0, W, H).fill(NAVY);
  doc.save().translate(16 * MM, 17 * MM).scale(0.966).lineWidth(4.4).strokeColor(MINT).moveTo(7.6, 17.35).lineTo(16.4, 24.5).lineTo(7.6, 31.65).stroke().restore();
  put('semanu', 16 * MM + 27 * 0.966, 17 * MM + 1.2, { size: 32, bold: true, color: '#fff', spacing: -1.6 });
  const forText = `${product}\n${copy.for} `;
  const company = { size: 17, bold: true, color: '#fff', width: CW - oneLine(`${copy.for} `, { size: 17 }) };
  const companyHeight = heightOf(input.customer.company, company);
  let cy = H - 52 * MM - companyHeight - 24 - 26 - 56 - (meta.version > 1 ? 18 : 0) - heightOf(copy.title, { size: 50, bold: true, spacing: -1.7, gap: 0 });
  cy += put(copy.title, X, cy, { size: 50, bold: true, color: '#fff', spacing: -1.7, gap: 0 }) - 6;
  cy += put(meta.number, X, cy, { size: 50, color: MINT, spacing: -1.7, gap: 0 });
  if (meta.version > 1) cy += put(fill(copy.version, { n: meta.version }), X + 2, cy, { size: 14, color: '#fff' });
  cy += 22;
  put(forText.split('\n')[0], X, cy, { size: 17, color: '#fff' });
  put(`${copy.for} `, X, cy + 25, { size: 17, color: '#fff' });
  put(input.customer.company, X + oneLine(`${copy.for} `, { size: 17 }), cy + 25, company);
  put('SEMANU BV', X, H - 21 * MM, { size: 10.5, color: '#fff' });
  put('www.semanu.eu', X, H - 21 * MM, { size: 10.5, color: '#fff', align: 'right' });

  // ── Letter ──
  page();
  k.y += 14 * MM;
  k.y += put(copy.thanks, X, k.y, { size: 27, bold: true, width: 128 * MM, spacing: -0.8, gap: 3 }) + 9 * MM;
  for (const p of [...copy.intro, copy.regards]) k.y += put(p, X, k.y, { size: 12, width: 150 * MM, gap: 4.6 }) + 4 * MM;
  k.y += 3 * MM;
  doc.image(asset('tom-de-vree.png'), X, k.y, { width: 24 * MM });
  put('Tom de Vree', X + 30 * MM, k.y + 2, { size: 12, bold: true });
  put(`${copy.role}\ntom.devree@semanu.eu\n+32 496 04 56 06`, X + 30 * MM, k.y + 19, { size: 12, gap: 3.4 });

  // ── Quote ──
  page();
  heading(copy.parties);
  const party = (x: number, name: string, lines: string[]) => {
    const w = CW / 2 - 10;
    let at = k.y + put(name, x, k.y, { size: 11, bold: true, width: w });
    for (const l of lines) at += put(l, x, at, { width: w });
    return at;
  };
  k.y = Math.max(
    party(X, 'SEMANU BV', ['Tom de Vree', 'BE 0828.291.116', 'Kattendijkdok-Oostkaai 9 bus 201', `2000 Antwerpen, ${new Intl.DisplayNames([lang], { type: 'region' }).of('BE')}`]),
    party(X + CW / 2 + 5, input.customer.company, customerLines(input.customer, lang)),
  );

  start(copy.chosen, 60);
  const nameW = 42 * MM;
  const textW = CW - nameW;
  groups.forEach((g, gi) => {
    g.rows.forEach((r, i) => {
      const o = { width: textW };
      const inConf = r.inConf ? heightOf(r.inConf, o) : 0;
      const h = Math.max(heightOf(r.name, { size: 11, bold: true, width: nameW - 12 }), heightOf(r.text, o) + inConf + (r.onRequest ? 22 : 0)) + 12.5;
      const title = i === 0 && g.title ? 25 + (gi ? 7 : 0) : 0;
      need(h + title);
      if (title) {
        put(g.title, X, k.y + (gi && k.y > TOP ? 10 : 2), { size: 12.5, bold: true, color: DEEP });
        k.y += k.y > TOP ? title : 22;
      }
      put(r.name, X, k.y + 6, { size: 11, bold: true, width: nameW - 12 });
      let at = k.y + 6 + put(r.text, X + nameW, k.y + 6, o);
      if (r.inConf) at += put(r.inConf, X + nameW, at, { ...o, color: DEEP });
      if (r.onRequest) pill(copy.onRequest, X + nameW + oneLine(copy.onRequest, { size: 9.5, bold: true }) + 15, at + 2);
      k.y += h;
      dotted(X, k.y, CW);
    });
  });
  const totalText = erp && !offer ? erp.totalText : onRequest.length ? copy.onRequestTotal : copy.totalText;
  const price = quoteAmountText(amounts.once, input);
  const priceW = oneLine(price, { size: 14, bold: true }) + 12;
  const totalH = 20 + heightOf(copy.total, { size: 12, bold: true }) + heightOf(totalText, { size: 10, width: CW - 36 - priceW });
  need(totalH + 14);
  k.y += 14;
  box(X, k.y, CW, totalH, WASH);
  const th = put(copy.total, X + 17, k.y + 9.5, { size: 12, bold: true });
  put(totalText, X + 17, k.y + 9.5 + th, { size: 10, width: CW - 36 - priceW });
  put(price, X + 17, k.y + 8.5, { size: 14, bold: true, width: CW - 34, align: 'right' });
  k.y += totalH;

  if (onRequest.length) {
    const inner = CW - 34;
    const pillW = oneLine(copy.onRequest, { size: 9.5, bold: true }) + 30;
    const rowH = (r: (typeof onRequest)[number]) => heightOf(r.name, { size: 11, bold: true, width: inner - pillW }) + heightOf(r.text, { size: 10, width: inner - pillW }) + 13;
    const intro = heightOf(copy.notIncludedText, { width: inner }) + 6;
    // A long list continues in a box on the next page.
    let rows = onRequest.map((r) => ({ ...r, h: rowH(r) }));
    start(copy.notIncluded, 24 + intro + rows[0].h);
    let first = true;
    while (rows.length) {
      let h = 20 + (first ? intro : 0);
      let n = 0;
      while (n < rows.length && k.y + h + rows[n].h <= BOTTOM) h += rows[n++].h;
      if (!n) {
        page();
        continue;
      }
      box(X, k.y, CW, h, WASH);
      let at = k.y + 13;
      if (first) at += put(copy.notIncludedText, X + 17, at, { width: inner }) + 6;
      rows.slice(0, n).forEach((r, i) => {
        if (i) dotted(X + 17, at - 1, inner, '#A3C4B6');
        const nh = put(r.name, X + 17, at + 5, { size: 11, bold: true, width: inner - pillW });
        put(r.text, X + 17, at + 5 + nh, { size: 10, width: inner - pillW });
        pill(copy.onRequest, X + CW - 17, at + 4);
        at += r.h;
      });
      k.y += h;
      rows = rows.slice(n);
      first = false;
      if (rows.length) page();
    }
  }

  if (erp && !offer) {
    const w = CW - 34 - oneLine(erp.included, { size: 9.5, bold: true }) - 40;
    const h = 26 + heightOf(erp.analysis, { size: 11, bold: true }) + heightOf(erp.analysisText, { size: 10, width: w });
    start(erp.analysisTitle, h);
    box(X, k.y, CW, h, NAVY);
    const nh = put(erp.analysis, X + 17, k.y + 13, { size: 11, bold: true, color: '#fff' });
    put(erp.analysisText, X + 17, k.y + 13 + nh, { size: 10, color: '#fff', width: w });
    pill(erp.included, X + CW - 17, k.y + 12);
    k.y += h;
  }

  const hosting = input.choices.hosting;
  if (hosting === 'self') {
    start(copy.sla, heightOf(copy.selfText));
    k.y += put(copy.selfText, X, k.y);
  } else {
    const conf = input.choices.kind === 'configurator' ? input.choices.conf : null;
    const text = erp ? erp.slaText : copy.slaText;
    const note = erp ? erp.slaNote : conf?.parts.includes('dealers') ? fill(copy.slaDealers, { n: conf.dealers }) : copy.slaNote;
    const left = (CW - 34 - 24) * 0.53;
    const right = CW - 34 - 24 - left;
    const listH = list(copy.weDoList, 0, left, 0, 10, false);
    const fastRows = copy.fast.map((f) => ({ k: f.k, v: f[hosting] }));
    const kW = Math.max(...fastRows.map((f) => oneLine(f.k, { size: 10, bold: true }))) + 10;
    const fastH = fastRows.map((f) => heightOf(f.v, { size: 10, width: right - kW, align: 'right' }) + 10);
    const boxH = 13 + 26 + 19 + Math.max(listH, fastH.reduce((a, b) => a + b, 0)) + 10;
    start(copy.sla, heightOf(text) + 10 + boxH + 10 + heightOf(note));
    k.y += put(text, X, k.y) + 9;
    box(X, k.y, CW, boxH, WASH);
    const amount = fill(copy.perMonth, { price: quoteAmountText(amounts.monthly, input) });
    put(input.choices.kind !== 'configurator' ? `SLA ${hosting === 'premium' ? 'Premium' : 'Essential'}` : copy.slaName, X + 17, k.y + 12, { size: 14, bold: true, spacing: -0.2, width: CW - 34 - oneLine(amount, { size: 14, bold: true }) });
    put(amount, X + 17, k.y + 12, { size: 14, bold: true, width: CW - 34, align: 'right' });
    const at = k.y + 13 + 26;
    put(copy.weDo, X + 17, at, { size: 11, bold: true, color: DEEP, width: left });
    list(copy.weDoList, X + 17, left, at + 19, 10);
    const rx = X + 17 + left + 24;
    put(copy.howFast, rx, at, { size: 11, bold: true, color: DEEP, width: right });
    let fy = at + 19;
    fastRows.forEach((f, i) => {
      if (i) dotted(rx, fy - 2, right, '#A3C4B6');
      put(f.k, rx, fy + 2, { size: 10, bold: true, width: kW });
      put(f.v, rx + kW, fy + 2, { size: 10, width: right - kW, align: 'right' });
      fy += fastH[i];
    });
    k.y += boxH + 9;
    k.y += put(note, X, k.y);
  }

  if (offer) {
    offerTerms(k, input, content, amounts, prices);
  } else if (prices.length) priceTable(k, input, content, amounts, prices);

  const steps = erp && !offer ? erp.steps : copy.steps;
  const sw = (CW - 28) / 3;
  const stepH = Math.max(...steps.map((s) => heightOf(s.name, { size: 11, bold: true, width: sw - 26 }) + heightOf(s.text, { width: sw - 26 }))) + 46;
  start(copy.next, stepH);
  steps.forEach((s, i) => {
    const x = X + i * (sw + 14);
    box(x, k.y, sw, stepH, PAPER, 11);
    put(String(i + 1), x + 13, k.y + 11, { size: 14, bold: true, color: DEEP });
    const nh = put(s.name, x + 13, k.y + 31, { size: 11, bold: true, width: sw - 26 });
    put(s.text, x + 13, k.y + 33 + nh, { width: sw - 26 });
  });
  k.y += stepH;

  const know = [
    copy.indicative,
    fill(copy.valid, { date: longDate(meta.validUntil, lang) }),
    copy.owner,
    ...(erp && input.choices.kind === 'erp' && input.choices.modules.invoicing ? [erp.invoicing] : []),
    ...(erp && !offer ? [erp.analysisCost] : []),
    ...(offer && input.choices.kind !== 'configurator' ? [EXTRA_COPY[lang].dataAct] : []),
  ];
  start(copy.know, list(know, 0, CW, 0, 10.5, false));
  k.y += list(know, X, CW, k.y);

  return k.finish(1, `SEMANU BV ${copy.title} ${meta.number}${meta.version > 1 ? ` ${fill(copy.version, { n: meta.version })}` : ''}`, (a, b) => fill(copy.page, { a, b }));
}
