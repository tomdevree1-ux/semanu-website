import 'server-only';
import type { Milestone } from './planning';
import { months } from '@/content/offerCopy';
import { fill, type QuoteContent } from './content';
import type { QuoteInput } from './input';
import { longDate, quoteAmountText, type QuoteAmounts } from './pdf';
import { CW, DEEP, WASH, X, type Kit } from './pdfKit';

// Parts of the pdf that only an offer has: planning, payment and terms. The client never
// sees a price per part, only totals (Tom, 27 December 2026).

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

export function offerTerms(k: Kit, input: QuoteInput, content: QuoteContent, amounts: QuoteAmounts, planning: Milestone[]) {
  const { extra, lang, copy } = content;
  const t = input.terms;
  const money = (n: number) => quoteAmountText(n, input);
  k.start(extra.planning, 90);
  table(k, [{ width: CW * 0.4 }, { width: CW * 0.6 }], null, planning.map((p) => [p.name, p.when]));
  if (amounts.once > 0) {
    // The instalments and their total stay together on one page.
    k.start(extra.payment, t.schedule.length * 27 + 50);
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
