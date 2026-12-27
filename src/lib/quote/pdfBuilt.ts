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

/** What we build: the group on the left, its parts with a description on the right. */
export function builtGroups(k: Kit, groups: Group[], onRequest: string) {
  const left = 40 * MM;
  const w = CW - left;
  groups.forEach((g, gi) => {
    let shown = false;
    g.rows.forEach((r, i) => {
      const nh = k.heightOf(r.name, { size: 11.5, bold: true, width: w });
      const h = nh + body(k, r, 0, 0, w, onRequest, false) + 17;
      // A group never starts with its first row alone at the bottom.
      const next = !i && g.rows[1] ? k.heightOf(g.rows[1].name, { size: 11.5, bold: true, width: w }) + body(k, g.rows[1], 0, 0, w, onRequest, false) + 17 : 0;
      const before = k.y;
      k.need(h + next);
      if (k.y < before) shown = false;
      if (!i && gi && k.y > TOP) {
        k.doc.save().lineWidth(1).strokeColor('#C9D3E0').moveTo(X, k.y + 3).lineTo(X + CW, k.y + 3).stroke().restore();
        k.y += 7;
      }
      if (!shown && g.title) {
        k.put(g.title, X, k.y + 6, { size: 12.5, bold: true, color: DEEP, width: left - 14 });
        shown = true;
      } else if (i) k.dotted(X + left, k.y, w);
      k.put(r.name, X + left, k.y + 7, { size: 11.5, bold: true, width: w });
      body(k, r, X + left, k.y + 9 + nh, w, onRequest, true);
      k.y += h;
    });
  });
}
