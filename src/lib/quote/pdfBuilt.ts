import 'server-only';
import type { Group, Row } from './content';
import { BOTTOM, CW, DEEP, TOP, WASH, X, type Kit } from './pdfKit';

/** Description, then what is chosen in it. Answers the height. */
function body(k: Kit, r: Row, x: number, at: number, w: number, onRequest: string, draw: boolean, size = 10) {
  let h = 0;
  const add = (s: string, o: { color?: string; bold?: boolean } = {}, gap = 0) => {
    h += gap;
    h += draw ? k.put(s, x, at + h, { size, width: w, ...o }) : k.heightOf(s, { size, width: w, ...o });
  };
  if (r.text) add(r.text);
  if (r.parts) add(r.parts, {}, r.text ? 3 : 0);
  if (r.inConf) add(r.inConf, { color: DEEP }, 3);
  if (r.onRequest) {
    if (draw) k.pill(onRequest, x + k.oneLine(onRequest, { size: 9.5, bold: true }) + 15, at + h + 4);
    h += 22;
  }
  return h;
}

/** The last rows stay with what comes under the table, so the total never stands alone on a page. */
const WITH_TOTAL = 2;
const TAB = 30;
const GAP = 9;
const TITLE = { size: 11.5, bold: true };

/** Lines of a tab: one, or two when the part next to it is too short for one. */
function tabLines(k: Kit, title: string, room: number): string[] {
  const words = title.split(' ');
  if (words.length < 2 || k.oneLine(title, TITLE) <= room) return [title];
  const cuts = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')]);
  const width = (c: string[]) => Math.max(...c.map((x) => k.oneLine(x, TITLE)));
  return cuts.reduce((a, b) => (width(b) < width(a) ? b : a));
}

/**
 * Tab of a card index: along the full height of its group, the title from bottom to top. Over
 * two pages it is one tab: the title stands on the first part, the side where it goes on is straight.
 */
function tab(k: Kit, title: string, at: number, h: number, from: boolean, on: boolean) {
  const top = from ? 0 : 9;
  const end = on ? 0 : 9;
  k.doc.save().moveTo(X + TAB, at).lineTo(X + top, at).quadraticCurveTo(X, at, X, at + top).lineTo(X, at + h - end).quadraticCurveTo(X, at + h, X + end, at + h).lineTo(X + TAB, at + h).fill(WASH).restore();
  k.doc.save().lineWidth(1.5).strokeColor(DEEP).moveTo(X + TAB, at).lineTo(X + TAB, at + h).stroke().restore();
  if (from) return;
  const lines = tabLines(k, title, h - 14);
  const step = 13;
  k.doc.save().translate(X, at + h).rotate(-90);
  lines.forEach((l, i) => k.put(l, 0, (TAB - lines.length * step) / 2 + i * step - 1, { ...TITLE, size: lines.length > 1 ? 10.5 : TITLE.size, color: DEEP, width: h, align: 'center' }));
  k.doc.restore();
}

/**
 * What we build: a tab per group on the left, its parts with a description next to it. `tail` is the height of the total under it.
 */
export function builtGroups(k: Kit, groups: Group[], onRequest: string, tail = 0) {
  const x = X + TAB + 16;
  const w = CW - TAB - 16;
  const name = { size: 11.5, bold: true, width: w };
  const rows = groups.flatMap((g) => g.rows.map((r, i) => {
    const nh = k.heightOf(r.name, name);
    return { g, i, r, nh, h: nh + body(k, r, 0, 0, w, onRequest, false) + 17 };
  }));
  // Room for the title, only needed where it stands.
  const least = (g: Group, first: number) => first ? 0 : Math.max(...tabLines(k, g.title, 0).map((l) => k.oneLine(l, TITLE))) + 16;

  // First which rows share a page, then the drawing: a tab is as high as its rows.
  type Block = { g: Group; rows: typeof rows; at: number; h: number; page: boolean };
  const blocks: Block[] = [];
  const add = (list: Block[], row: (typeof rows)[number], page: boolean): Block[] => {
    const last = list.at(-1);
    if (last && row.i && !page) return [...list.slice(0, -1), { ...last, rows: [...last.rows, row], h: Math.max(least(row.g, last.rows[0].i), last.rows.reduce((n, y) => n + y.h, row.h)) }];
    return [...list, { g: row.g, rows: [row], at: page || !last ? (page ? TOP : k.y) : last.at + last.h + GAP, h: Math.max(least(row.g, row.i), row.h), page }];
  };
  rows.forEach((row, n) => {
    // A group never starts with its first row alone at the bottom.
    const until = n >= rows.length - WITH_TOTAL ? rows.length : n + (!row.i && row.g.rows.length > 1 ? 2 : 1);
    const end = rows.slice(n, until).reduce((list, y) => add(list, y, false), blocks.slice(-1)).at(-1)!;
    const over = end.at + end.h + (until === rows.length ? tail : 0) > BOTTOM;
    const fresh = !blocks.length ? k.y <= TOP : false;
    blocks.splice(-1, 1, ...add(blocks.slice(-1), row, over && !fresh));
  });

  blocks.forEach((b, n) => {
    if (b.page) k.page();
    k.y = b.at;
    tab(k, b.g.title, b.at, b.h, b.rows[0].i > 0, blocks[n + 1]?.g === b.g);
    b.rows.forEach(({ r, nh, h }, i) => {
      if (i) k.dotted(x, k.y, w);
      k.put(r.name, x, k.y + 7, name);
      body(k, r, x, k.y + 9 + nh, w, onRequest, true);
      k.y += h;
    });
    k.y = b.at + b.h;
  });
}
