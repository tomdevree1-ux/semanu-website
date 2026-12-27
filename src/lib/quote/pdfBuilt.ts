import 'server-only';
import type { Group, Row } from './content';
import { CW, DEEP, MM, TOP, X, type Kit } from './pdfKit';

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

/**
 * What we build: the group on the left, its parts with a description on the right. A
 * group that goes on on the next page does not get its title again.
 * `tail` is the height of the total under it.
 */
export function builtGroups(k: Kit, groups: Group[], onRequest: string, tail = 0) {
  const left = 40 * MM;
  const w = CW - left;
  const name = { size: 11.5, bold: true, width: w };
  const rows = groups.flatMap((g, gi) => g.rows.map((r, i) => {
    const nh = k.heightOf(r.name, name);
    return { g, gi, i, r, nh, h: nh + body(k, r, 0, 0, w, onRequest, false) + 17, line: !i && gi ? 7 : 0 };
  }));
  const sum = (from: number, to: number) => rows.slice(from, to).reduce((n, x) => n + x.h + x.line, 0);
  let shown = false;
  rows.forEach(({ g, i, r, nh, h, line }, n) => {
    if (!i) shown = false;
    // A group never starts with its first row alone at the bottom.
    const pair = !i && g.rows.length > 1 ? 2 : 1;
    k.need(n >= rows.length - WITH_TOTAL ? sum(n, rows.length) + tail : sum(n, n + pair));
    if (line && k.y > TOP) {
      k.doc.save().lineWidth(1).strokeColor('#C9D3E0').moveTo(X, k.y + 3).lineTo(X + CW, k.y + 3).stroke().restore();
      k.y += line;
    }
    if (!shown && g.title) {
      k.put(g.title, X, k.y + 6, { size: 12.5, bold: true, color: DEEP, width: left - 14 });
      shown = true;
    } else if (i && k.y > TOP) k.dotted(X + left, k.y, w);
    k.put(r.name, X + left, k.y + 7, name);
    body(k, r, X + left, k.y + 9 + nh, w, onRequest, true);
    k.y += h;
  });
}
