import 'server-only';
import path from 'node:path';
import PDFDocument from 'pdfkit';

// Drawing for the documents of SEMANU: estimate, offer and order form. pdfkit, no browser:
// the server has 1 GB of memory. Rounded boxes, dotted lines, all text navy.

export const NAVY = '#16233D';
export const MINT = '#93E6BE';
export const DEEP = '#0A7359';
export const WASH = '#E9F3EE';
export const PAPER = '#F4F6FA';
export const MM = 72 / 25.4;
export const W = 595.28;
export const H = 841.89;
export const X = 17 * MM;
export const CW = W - 2 * X;
export const TOP = 17 * MM;
export const BOTTOM = H - 19 * MM;
export const asset = (name: string) => path.join(process.cwd(), 'assets', 'quote', name);

type TextOptions = { size?: number; bold?: boolean; color?: string; width?: number; gap?: number; align?: 'left' | 'right' | 'center'; spacing?: number };

export function pdfKit(o: { lang: string; title: string; subject: string }) {
  const doc = new PDFDocument({ size: 'A4', margin: 0, bufferPages: true, font: asset('InstrumentSans-Regular.ttf'), lang: o.lang, info: { Title: o.title, Author: 'SEMANU BV', Subject: o.subject } });
  doc.registerFont('regular', asset('InstrumentSans-Regular.ttf'));
  doc.registerFont('bold', asset('InstrumentSans-Bold.ttf'));
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on('data', (c: Buffer) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  /** `y`: where the next block goes. `section`: number of the last heading. */
  const k = { y: TOP, section: 0 };
  const style = (o: TextOptions) => {
    doc.font(o.bold ? 'bold' : 'regular').fontSize(o.size ?? 10.5).fillColor(o.color ?? NAVY);
    return { width: o.width ?? CW, lineGap: o.gap ?? (o.size ?? 10.5) * 0.24, align: o.align ?? 'left', characterSpacing: o.spacing ?? 0 } as const;
  };
  const heightOf = (s: string, o: TextOptions = {}) => {
    const opt = style(o);
    return doc.heightOfString(s, opt);
  };
  /** Draws at a fixed place and answers the height. */
  const put = (s: string, x: number, at: number, o: TextOptions = {}) => {
    const opt = style(o);
    const h = doc.heightOfString(s, opt);
    doc.text(s, x, at, opt);
    return h;
  };
  const oneLine = (s: string, o: TextOptions) => {
    style(o);
    return doc.widthOfString(s, { characterSpacing: o.spacing ?? 0 });
  };
  const page = () => {
    doc.addPage({ size: 'A4', margin: 0 });
    k.y = TOP;
  };
  const need = (h: number) => {
    if (k.y + h > BOTTOM) page();
  };
  const dotted = (x: number, at: number, w: number, color = '#B4BCC9') => {
    doc.save().lineWidth(1.1).lineCap('round').dash(0.01, { space: 2.6 }).strokeColor(color).moveTo(x, at).lineTo(x + w, at).stroke().undash().restore();
  };
  const box = (x: number, at: number, w: number, h: number, color: string, r = 14) => doc.roundedRect(x, at, w, h, r).fill(color);
  const chevron = (x: number, at: number) => doc.save().lineWidth(1.6).lineJoin('miter').strokeColor(DEEP).moveTo(x, at).lineTo(x + 3.6, at + 3.4).lineTo(x, at + 6.8).stroke().restore();
  const pill = (s: string, right: number, at: number) => {
    const o = { size: 9.5, bold: true };
    const w = oneLine(s, o) + 15;
    box(right - w, at, w, 17, MINT, 8.5);
    put(s, right - w + 7.5, at + 2.6, { ...o, width: w });
    return w;
  };
  const list = (items: string[], x: number, w: number, at: number, size = 10.5, draw = true) => {
    let h = 0;
    for (const s of items) {
      if (draw) chevron(x + 1, at + h + size * 0.38);
      h += (draw ? put(s, x + 14, at + h, { size, width: w - 14 }) : heightOf(s, { size, width: w - 14 })) + 3;
    }
    return h;
  };

  const headingHeight = (s: string) => heightOf(s, { size: 15, bold: true, spacing: -0.3, width: CW - 24 }) + 9;
  const heading = (s: string) => {
    if (k.section) k.y += 8 * MM;
    k.section += 1;
    put(String(k.section), X, k.y, { size: 15, bold: true, color: DEEP });
    k.y += put(s, X + oneLine(String(k.section), { size: 15, bold: true }) + 11, k.y, { size: 15, bold: true, spacing: -0.3, width: CW - 24 }) + 9;
  };
  /** Keeps a heading together with what follows. */
  const start = (s: string, h: number) => {
    if (k.y + (k.section ? 8 * MM : 0) + headingHeight(s) + h > BOTTOM) page();
    if (k.y === TOP && k.section) k.y -= 8 * MM;
    heading(s);
  };

  /** Footer on every page from `from` on. */
  const finish = (from: number, left: string, right: (a: number, b: number) => string) => {
    const range = doc.bufferedPageRange();
    for (let i = from; i < range.count; i++) {
      doc.switchToPage(i);
      put(left, X, H - 11 * MM, { size: 7.5 });
      put(right(from ? i : i + 1, range.count - from), X, H - 11 * MM, { size: 7.5, align: 'right' });
    }
    doc.end();
    return done;
  };
  return Object.assign(k, { doc, put, heightOf, oneLine, page, need, dotted, box, chevron, pill, list, heading, start, finish });
}
export type Kit = ReturnType<typeof pdfKit>;
