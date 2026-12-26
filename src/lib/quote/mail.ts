import 'server-only';
import { fill, quoteContent } from './content';
import type { QuoteInput } from './input';
import { quoteAmountText, type QuoteAmounts, type QuoteMeta } from './pdf';

// The mail that carries the quote. Tables and inline styles: mail programs know nothing
// else. Layout approved by Tom on 26 December 2026: rounded, all text navy, no bar on top.

const NAVY = '#16233D';
const DEEP = '#0A7359';
const FONT = "'Instrument Sans',-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function quoteMail(input: QuoteInput, amounts: QuoteAmounts, meta: QuoteMeta): { subject: string; html: string } {
  const { copy, onRequest, modules, erp } = quoteContent(input);
  const lang = erp ? 'nl' : input.lang;
  const hosting = input.choices.hosting;
  const P = `margin:0 0 18px;font-size:16px;line-height:26px;color:${NAVY}`;
  const p = (s: string) => `<p style="${P}">${esc(s)}</p>`;
  const h2 = (s: string) => `<h2 style="margin:0 0 10px;font-size:18px;line-height:24px;color:${NAVY}">${esc(s)}</h2>`;
  const facts: [string, string][] = [
    ...(erp ? [[erp.modules, String(modules)] as [string, string]] : []),
    [copy.once, quoteAmountText(amounts.once, input)],
    ...(hosting === 'self' ? [] : [[erp ? `${copy.hosting} ${hosting === 'premium' ? 'Premium' : 'Essential'}` : copy.hosting, fill(copy.perMonth, { price: quoteAmountText(amounts.monthly, input) })] as [string, string]]),
  ];
  const fact = ([k, v]: [string, string]) => `<tr><td style="padding:11px 12px 11px 0;color:${NAVY};font-size:15px">${esc(k)}</td><td align="right" style="padding:11px 0;color:${NAVY};font-size:16px;font-weight:bold">${esc(v)}</td></tr><tr><td colspan="2" style="border-top:2px dotted #A3C4B6;font-size:0;line-height:0;height:0">&nbsp;</td></tr>`;
  const list = onRequest.map((r) => `<tr><td valign="top" style="padding:4px 12px 4px 0;color:${DEEP};font-size:18px;line-height:24px;font-weight:bold">&rsaquo;</td><td style="padding:4px 0;font-size:16px;line-height:24px;color:${NAVY}">${esc(r.name)}</td></tr>`).join('');
  const table = (inner: string, style = '', attrs = '') => `<table role="presentation" cellpadding="0" cellspacing="0" ${attrs} style="${style}">${inner}</table>`;
  const first = input.customer.name.split(/\s+/)[0];

  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(copy.mailTitle)}</title></head><body style="margin:0;background:#F4F6FA;font-family:${FONT}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:36px 16px;background:#F4F6FA"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:20px;border:1px solid #DADCE0;border-collapse:separate">
<tr><td style="padding:30px 38px 0"><img src="https://www.semanu.be/assets/brand/semanu-logo-primary.png" width="126" height="44" alt="semanu" style="display:block;border:0"></td></tr>
<tr><td style="padding:26px 38px 30px"><h1 style="margin:0 0 20px;font-size:26px;line-height:32px;letter-spacing:-.02em;color:${NAVY}">${esc(copy.mailTitle)}</h1>
${p(fill(copy.hello, { name: first }))}${copy.mailText.map(p).join('')}
${table(`<tr><td style="padding:10px 22px 14px">${table(facts.map(fact).join(''), '', 'width="100%"')}<p style="margin:12px 0 0;font-size:14px;color:${NAVY}">${esc(copy.exVat)}</p></td></tr>`, 'background:#E9F3EE;border-radius:16px;margin:4px 0 24px', 'width="100%"')}
${onRequest.length ? `${h2(copy.notIncluded)}<p style="${P};margin-bottom:10px">${esc(copy.mailNotIncluded)}</p>${table(list, 'margin:0 0 24px')}` : ''}
${h2(copy.next)}${p(erp ? erp.mailNext : copy.mailNext)}${p(copy.mailPlan)}
${table(`<tr><td style="background:#93E6BE;border-radius:8px"><a href="https://calendly.com/semanu/30min" style="display:inline-block;padding:14px 24px;font-size:16px;font-weight:bold;color:${NAVY};text-decoration:none">${esc(copy.mailButton)} &nbsp;&rsaquo;</a></td></tr>`, 'margin:0 0 26px')}
${p(copy.mailQuestion)}${p(copy.regards)}
${table(`<tr><td><img src="https://www.semanu.eu/email/tom-de-vree.png" width="76" height="76" alt="Tom de Vree" style="display:block;border:0"></td><td width="16"></td><td width="3" bgcolor="#93E6BE"></td><td width="16"></td><td style="font-size:14px;line-height:21px;color:${NAVY}"><b style="font-size:16px">Tom de Vree</b><br>${esc(copy.role)}<br><a href="tel:+32496045606" style="color:${NAVY};text-decoration:none">+32 496 04 56 06</a><br><a href="https://www.semanu.eu/${lang}" style="color:${DEEP};text-decoration:none">www.semanu.eu</a></td></tr>`)}
</td></tr></table></td></tr></table></body></html>`;
  return { subject: fill(copy.subject, { number: meta.number }), html };
}
