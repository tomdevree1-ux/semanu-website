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
:root{--navy:#16233D;--navy-deep:#0E1830;--ink-soft:#5B667C;--paper:#F4F6FA;--paper-2:#E9EEF6;--mint:#93E6BE;--mint-deep:#0A7359;--wash:#E9F3EE;--line:#DFE4EC;--err:#D1453B}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;color:var(--navy);font:16px/1.6 "Instrument Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  background:radial-gradient(1100px 520px at 50% -180px,var(--wash) 0%,rgba(233,243,238,0) 70%),var(--paper)}
.top{max-width:1120px;margin:0 auto;padding:26px 24px 0;display:flex;align-items:center;justify-content:space-between}
.brand{display:inline-flex;align-items:center;gap:7px;font-weight:600;font-size:28px;letter-spacing:-.05em;color:var(--navy);text-decoration:none;line-height:1}
.brand svg{width:.39em;height:.56em;flex-shrink:0}
main{max-width:620px;margin:0 auto;padding:44px 20px 64px}
.card{background:#fff;border:1px solid var(--line);border-radius:22px;padding:36px 36px 32px;margin-bottom:18px;
  box-shadow:0 1px 2px rgba(22,35,61,.04),0 24px 60px -30px rgba(22,35,61,.28)}
@media (max-width:560px){.card{padding:26px 20px 24px;border-radius:18px}main{padding-top:28px}}
h1{font-size:clamp(26px,4vw,32px);line-height:1.12;letter-spacing:-.035em;font-weight:600;margin:0 0 8px}
p{margin:0 0 14px;color:var(--ink-soft)}
label{display:block;font-weight:600;font-size:14px;letter-spacing:-.01em;margin:18px 0 7px}
input[type=text],input[type=email],input[type=password],textarea{width:100%;font:inherit;font-size:15px;color:var(--navy);
  border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:#FAFBFD;transition:border-color .15s,box-shadow .15s,background .15s}
input::placeholder,textarea::placeholder{color:#9AA3B4}
textarea{min-height:150px;resize:vertical;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;line-height:1.55}
input:focus,textarea:focus{outline:none;border-color:var(--mint-deep);background:#fff;box-shadow:0 0 0 4px rgba(147,230,190,.35)}
.hint{font-size:13px;color:var(--ink-soft);margin:6px 0 0}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
@media (max-width:560px){.row2{grid-template-columns:1fr}}
.check{display:flex;gap:10px;align-items:center;font-weight:500;margin-top:20px;cursor:pointer}
.check input{width:18px;height:18px;margin:0;accent-color:var(--mint-deep)}
button{font:inherit;font-weight:600;font-size:15px;letter-spacing:-.01em;border:1px solid var(--navy);border-radius:999px;padding:13px 24px;
  cursor:pointer;background:var(--navy);color:#fff;margin-top:24px;display:inline-flex;align-items:center;gap:10px;transition:background .16s,border-color .16s,color .16s}
button:hover{background:var(--navy-deep);border-color:var(--navy-deep)}
button[type=submit]::after{content:"";width:7px;height:7px;border-top:2px solid var(--mint);border-right:2px solid var(--mint);transform:rotate(45deg);margin-left:2px}
button.ghost{background:#fff;color:var(--navy);border-color:var(--line);margin-top:0;padding:10px 18px}
button.ghost:hover{border-color:var(--navy)}
button:disabled{opacity:.6;cursor:wait}
.err{color:var(--err);font-weight:500;font-size:14px;margin:12px 0 0}
.err:empty{display:none}
.keyrow{display:flex;gap:10px;align-items:center}.keyrow input{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}
.note{border-radius:14px;background:var(--wash);padding:12px 16px;color:var(--navy);font-size:14px;margin:16px 0 0}
.mt14{margin-top:14px}.mt16{margin-top:16px}
#ts{margin-top:14px}
[hidden]{display:none!important}
`;

function createBody(t: SecretTexts): string {
  return `
<section class="card" id="step1">
  <h1>${esc(t.title)}</h1>
  <form id="f1" autocomplete="off" novalidate>
    <div class="row2">
      <div><label for="sender">${esc(t.sender)}</label><input id="sender" type="email" required maxlength="254" autocomplete="email" /></div>
      <div><label for="recipient">${esc(t.recipient)}</label><input id="recipient" type="email" required maxlength="254" autocomplete="off" /></div>
    </div>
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
    <div id="ts"></div>
    <button id="b1" type="submit">${esc(t.send_code)}</button>
    <p class="err" id="err1" role="alert"></p>
  </form>
</section>
<section class="card" id="step2" hidden>
  <h1>${esc(t.confirm_title)}</h1>
  <p id="code_sent"></p>
  <form id="f2" autocomplete="off">
    <label for="code1">${esc(t.code)}</label>
    <input id="code1" name="one-time-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required />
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
      <input id="code2" name="one-time-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required />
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

// The secrets pages are English for every visitor (Tom, 30 November 2026). The
// mails follow the page language, so they are English too. The other languages
// stay in texts.ts, ready if a language should come back.
export const PAGE_LANG: Locale = 'en';

export function renderSecretsPage(locale: Locale, view: SecretView, siteKey: string): { html: string; headers: Record<string, string> } {
  const t = SECRET_TEXTS[PAGE_LANG];
  const cfg = JSON.stringify({ view, lang: PAGE_LANG, siteKey: view === 'create' ? siteKey : '', t }).replace(/</g, '\\u003c');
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
<html lang="${PAGE_LANG}">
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
<header class="top"><a class="brand" href="/${locale}" aria-label="semanu"><svg viewBox="0 0 14 20" fill="none" aria-hidden="true"><path d="M2.2 2.2L11.8 10L2.2 17.8" stroke="#0A7359" stroke-width="4.4" stroke-linejoin="miter" stroke-linecap="butt"/></svg>semanu</a></header>
<main>
  <p class="card err" id="fatal" hidden></p>
  ${view === 'create' ? createBody(t) : openBody(t)}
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
