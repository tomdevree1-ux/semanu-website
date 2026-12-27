import 'server-only';
import { months } from '@/content/offerCopy';
import { fill, type QuoteContent } from './content';
import type { QuoteInput } from './input';
import { longDate, quoteAmountText, type QuoteAmounts } from './pdf';
import { CW, DEEP, WASH, X, type Kit } from './pdfKit';

// Parts of the pdf that only show when Tom fills them in: price per part, planning,
// payment and terms.

export type PriceRow = { family: string; name: string; once: number; monthly: number };

/** An ERP by product family, anything smaller by line. The rows always add up to the total. */
export function priceRows(rows: PriceRow[], amounts: QuoteAmounts, perFamily: boolean, adjustment: string): PriceRow[] {
  const out: PriceRow[] = [];
  for (const r of rows) {
    const same = perFamily ? out.find((o) => o.family === r.family) : undefined;
    if (same) {
      same.once += r.once;
      same.monthly += r.monthly;
    } else out.push({ ...r, name: perFamily ? r.family : r.name });
  }
  const rest = { once: amounts.once - out.reduce((n, r) => n + r.once, 0), monthly: amounts.monthly - out.reduce((n, r) => n + r.monthly, 0) };
  return Math.abs(rest.once) >= 0.005 || Math.abs(rest.monthly) >= 0.005 ? [...out, { family: adjustment, name: adjustment, ...rest }] : out;
}

type Column = { width: number; align?: 'right' };

/** Rows with a dotted line under each; the last one can be a total in a box. */
export function table(k: Kit, columns: Column[], head: string[] | null, rows: string[][], total?: string[]) {
  const x = columns.map((_, i) => X + columns.slice(0, i).reduce((n, c) => n + c.width, 0));
  const cell = (s: string, i: number, at: number, o: { bold?: boolean; size?: number; color?: string }, inset = 0) =>
    k.put(s, x[i] + (i ? 0 : inset), at, { ...o, width: columns[i].width - 10 - (i ? 0 : inset) - (i === columns.length - 1 ? inset - 10 : 0), align: columns[i].align });
  const height = (row: string[], bold: boolean) => Math.max(...row.map((s, i) => k.heightOf(s, { bold: bold || !i, width: columns[i].width - 24 })));
  if (head) {
    k.need(40);
    head.forEach((s, i) => cell(s, i, k.y, { size: 9.5, bold: true, color: DEEP }));
    k.y += 17;
  }
  const totalH = total ? height(total, true) + 26 : 0;
  for (const [i, row] of rows.entries()) {
    const h = height(row, false) + 11;
    // The total never stands alone on the next page.
    k.need(h + (i === rows.length - 1 ? totalH : 0));
    row.forEach((s, n) => cell(s, n, k.y + 5, { bold: !n }));
    k.y += h;
    k.dotted(X, k.y, CW);
  }
  if (!total) return;
  const h = height(total, true) + 18;
  k.need(h + 8);
  k.y += 8;
  k.box(X, k.y, CW, h, WASH);
  total.forEach((s, i) => cell(s, i, k.y + 9, { bold: true, size: 11 }, 17));
  k.y += h;
}

export function priceTable(k: Kit, input: QuoteInput, { copy, extra, erp }: QuoteContent, amounts: QuoteAmounts, prices: PriceRow[]) {
  const money = (n: number) => (n ? `${n < 0 ? '-\u00a0' : ''}${quoteAmountText(Math.abs(n), input)}` : '-');
  const rows = priceRows(prices, amounts, !!erp, extra.adjustment);
  const self = input.choices.hosting === 'self';
  const line = (name: string, once: number, monthly: number) => [name, money(once), ...(self ? [] : [money(monthly)])];
  k.start(extra.prices, 70);
  table(k, self ? [{ width: CW - 110 }, { width: 110, align: 'right' }] : [{ width: CW - 210 }, { width: 110, align: 'right' }, { width: 100, align: 'right' }],
    [extra.pricesHead.name, extra.pricesHead.once, ...(self ? [] : [extra.pricesHead.monthly])], rows.map((r) => line(r.name, r.once, r.monthly)), line(copy.totalText, amounts.once, amounts.monthly));
}

export function offerTerms(k: Kit, input: QuoteInput, content: QuoteContent, amounts: QuoteAmounts, prices: PriceRow[]) {
  const { extra, lang, copy } = content;
  const t = input.terms;
  const money = (n: number) => quoteAmountText(n, input);
  if (prices.length) priceTable(k, input, content, amounts, prices);
  // The working days to test are those of the general terms (article 5).
  const plan = t.planning.length ? t.planning : extra.milestones.map((m) => ({ ...m, when: fill(m.when, { n: input.choices.kind === 'configurator' ? 10 : 15 }) }));
  k.start(extra.planning, 90);
  table(k, [{ width: CW * 0.4 }, { width: CW * 0.6 }], null, plan.map((p) => [p.name, p.when]));
  if (amounts.once > 0) {
    k.start(extra.payment, 50);
    table(k, [{ width: 48 }, { width: CW - 148 }, { width: 100, align: 'right' }], null, installments(amounts.once, t.schedule).map((s) => [
      `${s.pct}%`,
      `${s.label || fill(extra.trigger[s.trigger], { date: s.date ? longDate(s.date, lang) : '' })}, ${fill(extra.due, { n: s.due_days ?? 30 })}`,
      money(s.amount),
    ]), ['', copy.total, money(amounts.once)]);
  }
  const list = [
    ...(input.choices.hosting === 'self' ? [] : hostingTerms(input, content)),
    ...(t.hourly === null ? [] : [fill(extra.hourly, { price: money(t.hourly) })]),
    ...t.extra.split('\n').map((s) => s.trim()).filter(Boolean),
  ];
  k.start(extra.terms, k.list(list, 0, CW, 0, 10.5, false));
  k.y += k.list(list, X, CW, k.y);
}

function hostingTerms({ terms: t }: QuoteInput, { extra, lang }: QuoteContent): string[] {
  const values = { notice: months(t.notice, lang), term: months(t.term ?? 0, lang), renewal: months(t.renewal ?? 0, lang) };
  return [extra.start[t.start], fill(!t.term ? extra.noTerm : t.renewal ? extra.renewal : extra.term, values), t.yearly ? extra.yearly : extra.monthly];
}

/** Whole cents, the last one takes the remainder: the same as splitSchedule() in SEMANU OPS. */
export function installments<T extends { pct: number }>(total: number, schedule: T[]): (T & { amount: number })[] {
  const cents = Math.round(total * 100);
  let run = 0;
  return schedule.map((s, i) => {
    const c = i === schedule.length - 1 ? cents - run : Math.round((cents * s.pct) / 100);
    run += c;
    return { ...s, amount: c / 100 };
  });
}
