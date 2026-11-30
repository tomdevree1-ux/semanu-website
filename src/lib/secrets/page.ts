import { createHash } from 'node:crypto';
import type { Locale } from '@/i18n/routing';
import { SECRET_TEXTS, type SecretTexts } from './texts';
import { CLIENT_SCRIPT } from './client-script';

/**
 * Standalone HTML for www.semanu.eu/{locale}/secrets (create) and
 * /{locale}/secrets/open (read). Served by route handlers, so the site layout
 * with Google Analytics, the cookie banner and other third party scripts never
 * loads here. The only script is our own inline script, allowed by its sha256
 * hash; on the create page Cloudflare Turnstile is the single exception.
 */

export type SecretView = 'create' | 'open';

const sha = (s: string) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`;
const esc = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');

const STYLE = `
:root{--ink:#16233D;--dim:#576174;--line:#DADCE0;--bg:#F4F6FA;--acc:#0A7359;--accbg:#E9F3EE;--err:#B3261E}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
main{max-width:640px;margin:0 auto;padding:32px 18px 48px}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}
.brand{font-weight:700;letter-spacing:.14em;font-size:15px;color:var(--ink);text-decoration:none}
.lock{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--acc);background:var(--accbg);padding:3px 10px;border-radius:999px}
.card{background:#fff;border:1px solid var(--line);border-radius:6px;padding:26px 26px 22px;margin-bottom:16px}
h1{font-size:23px;line-height:1.3;margin:0 0 10px}
p{margin:0 0 14px;color:var(--dim)}
label{display:block;font-weight:600;font-size:14px;margin:14px 0 5px}
input[type=text],input[type=email],input[type=password],textarea{width:100%;font:inherit;color:var(--ink);border:1px solid var(--line);border-radius:4px;padding:9px 11px;background:#fff}
textarea{min-height:140px;resize:vertical;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px}
input:focus,textarea:focus{outline:2px solid var(--acc);outline-offset:0;border-color:var(--acc)}
.hint{font-size:13px;color:var(--dim);margin:4px 0 0}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
@media (max-width:560px){.row2{grid-template-columns:1fr}}
.check{display:flex;gap:8px;align-items:flex-start;font-weight:500;margin-top:16px}
.check input{margin-top:5px}
fieldset{border:0;padding:0;margin:16px 0 0}
legend{font-weight:600;font-size:14px;margin-bottom:6px}
.opt{display:flex;gap:9px;align-items:flex-start;border:1px solid var(--line);border-radius:4px;padding:10px 12px;margin:0 0 8px;font-weight:500;cursor:pointer}
.opt input{margin-top:5px}.opt span{display:block}.opt small{display:block;color:var(--dim);font-weight:400;font-size:13px}
button{font:inherit;font-weight:600;border:0;border-radius:4px;padding:11px 18px;cursor:pointer;background:var(--ink);color:#fff;margin-top:18px}
button.ghost{background:#fff;color:var(--ink);border:1px solid var(--line);margin-top:0;padding:8px 14px}
button:disabled{opacity:.6;cursor:wait}
.err{color:var(--err);font-weight:500;margin:10px 0 0;min-height:1px}
.err:empty{display:none}
.keyrow{display:flex;gap:8px;align-items:center}.keyrow input{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}
.note{border-left:3px solid var(--acc);background:var(--accbg);padding:10px 14px;border-radius:0 4px 4px 0;color:var(--ink);font-size:14px;margin:14px 0 0}
.tip{font-size:14px}.tip b{color:var(--ink)}
footer{font-size:13px;color:var(--dim);text-align:center;margin-top:20px}
footer a{color:var(--acc)}
#ts{margin-top:12px}
.mt14{margin-top:14px}.mt16{margin-top:16px}
[hidden]{display:none!important}
`;

function createBody(t: SecretTexts): string {
  return `
<section class="card" id="step1">
  <h1>${esc(t.title)}</h1>
  <p>${esc(t.intro)}</p>
  <form id="f1" autocomplete="off" novalidate>
    <div class="row2">
      <div><label for="sender">${esc(t.sender)}</label><input id="sender" type="email" required maxlength="254" autocomplete="email" /></div>
      <div><label for="recipient">${esc(t.recipient)}</label><input id="recipient" type="email" required maxlength="254" autocomplete="off" /></div>
    </div>
    <p class="hint">${esc(t.rule)}</p>
    <label for="label">${esc(t.label)}</label>
    <input id="label" type="text" maxlength="120" placeholder="${esc(t.label_ph)}" />
    <p class="hint">${esc(t.label_hint)}</p>
    <label for="secret">${esc(t.secret)}</label>
    <textarea id="secret" maxlength="10000" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="${esc(t.secret_ph)}"></textarea>
    <p class="hint" id="counter"></p>
    <label class="check"><input type="checkbox" id="use_pw" /> ${esc(t.use_pw)}</label>
    <div id="pwbox" hidden>
      <div class="row2">
        <div><label for="pw">${esc(t.pw)}</label><input id="pw" type="password" autocomplete="new-password" /></div>
        <div><label for="pw2">${esc(t.pw2)}</label><input id="pw2" type="password" autocomplete="new-password" /></div>
      </div>
      <p class="hint">${esc(t.pw_hint)}</p>
    </div>
    <fieldset>
      <legend>${esc(t.mode)}</legend>
      <label class="opt"><input type="radio" name="mode" value="strict" checked /><span>${esc(t.mode_strict)}<small>${esc(t.mode_strict_hint)}</small></span></label>
      <label class="opt"><input type="radio" name="mode" value="fast" /><span>${esc(t.mode_fast)}<small>${esc(t.mode_fast_hint)}</small></span></label>
    </fieldset>
    <div id="ts"></div>
    <button id="b1" type="submit">${esc(t.send_code)}</button>
    <p class="err" id="err1" role="alert"></p>
  </form>
</section>
<section class="card" id="step2" hidden>
  <h1>${esc(t.title)}</h1>
  <p id="code_sent"></p>
  <form id="f2" autocomplete="off">
    <label for="code1">${esc(t.code)}</label>
    <input id="code1" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required />
    <button id="b2" type="submit">${esc(t.create_btn)}</button>
    <p class="err" id="err2" role="alert"></p>
    <button id="restart" class="ghost" type="button" hidden>${esc(t.new_secret)}</button>
  </form>
</section>
<section class="card" id="step3" hidden>
  <h1>${esc(t.done_title)}</h1>
  <p id="done_text"></p>
  <div id="keybox" hidden>
    <label for="keyOut">${esc(t.key_label)}</label>
    <div class="keyrow"><input id="keyOut" type="text" readonly /><button id="copyKey" class="ghost" type="button">${esc(t.copy)}</button></div>
  </div>
  <p class="note" id="done_pw" hidden>${esc(t.done_pw)}</p>
  <p class="hint mt14">${esc(t.done_notice)}</p>
  <button id="again" class="ghost mt16" type="button">${esc(t.new_secret)}</button>
</section>`;
}

function openBody(t: SecretTexts): string {
  return `
<section class="card" id="state" hidden></section>
<section class="card" id="card" hidden>
  <h1>${esc(t.open_title)}</h1>
  <p id="from"></p>
  <p id="about" hidden></p>
  <p class="note">${esc(t.once)}</p>
  <form id="fr" autocomplete="off">
    <button id="b3" type="submit">${esc(t.request_code)}</button>
  </form>
  <form id="fo" autocomplete="off">
    <div id="codebox" hidden>
      <p id="code_sent_open" class="mt16"></p>
      <label for="code2">${esc(t.code)}</label>
      <input id="code2" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required />
      <div id="keyrow" hidden><label for="key">${esc(t.key)}</label><input id="key" type="text" spellcheck="false" autocapitalize="off" /><p class="hint">${esc(t.key_hint)}</p></div>
      <div id="pwrow" hidden><label for="pw">${esc(t.password)}</label><input id="pw" type="password" autocomplete="off" /></div>
      <button id="b4" type="submit">${esc(t.show)}</button>
    </div>
    <p class="err" id="err3" role="alert"></p>
  </form>
</section>
<section class="card" id="reveal" hidden>
  <h1>${esc(t.open_title)}</h1>
  <textarea id="plain" readonly spellcheck="false"></textarea>
  <p class="note">${esc(t.shown)}</p>
  <div class="keyrow mt14"><button id="copyPlain" class="ghost" type="button">${esc(t.copy)}</button><button id="hide" class="ghost" type="button">${esc(t.hide)}</button></div>
</section>`;
}

export function renderSecretsPage(locale: Locale, view: SecretView, siteKey: string): { html: string; headers: Record<string, string> } {
  const t = SECRET_TEXTS[locale];
  const cfg = JSON.stringify({ view, lang: locale, siteKey: view === 'create' ? siteKey : '', t }).replace(/</g, '\\u003c');
  const ts = view === 'create' && siteKey ? ' https://challenges.cloudflare.com' : '';
  const csp = [
    "default-src 'none'",
    `script-src ${sha(CLIENT_SCRIPT)}${ts}`,
    // Turnstile sets inline styles on its container; the open page allows only our own style.
    view === 'create' && siteKey ? "style-src 'unsafe-inline'" : `style-src ${sha(STYLE)}`,
    "img-src 'self' data:",
    "connect-src 'self'",
    `frame-src ${ts ? ts.trim() : "'none'"}`,
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');

  const html = `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex,nofollow,noarchive" />
<meta name="referrer" content="no-referrer" />
<title>${esc(view === 'open' ? t.open_title : t.title)} | SEMANU</title>
<link rel="icon" href="/icon.svg" type="image/svg+xml" />
<style>${STYLE}</style>
</head>
<body>
<main>
  <header><a class="brand" href="/${locale}">SEMANU</a><span class="lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>AES-256-GCM</span></header>
  <p class="card err" id="fatal" hidden></p>
  ${view === 'create' ? createBody(t) : openBody(t)}
  ${view === 'create' ? `<section class="card tip"><b>${esc(t.tip_title)}.</b> ${esc(t.tip)}</section>` : ''}
  <footer>${esc(t.footer)} <a href="/${locale}/privacy">${esc(t.privacy)}</a></footer>
</main>
<script type="application/json" id="cfg">${cfg}</script>
<script>${CLIENT_SCRIPT}</script>
</body>
</html>`;

  return {
    html,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': csp,
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    },
  };
}
