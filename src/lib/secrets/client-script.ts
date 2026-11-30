/**
 * Browser script of www.semanu.eu/secrets, inlined in the page and allowed by
 * a CSP sha256 hash (page.ts). Plain ES2020, no dependencies.
 *
 * Crypto (Web Crypto API):
 *   k1        32 random bytes, travels after '#' in the link or separately
 *   password  optional: PBKDF2-SHA256, 600 000 iterations, 16 byte salt
 *   final key k1 without password, else SHA-256(k1 || pbkdf2 bits)
 *   cipher    AES-256-GCM, 12 byte IV, additional data "semanu-secret-v1"
 *   key_check first 16 bytes of SHA-256("semanu-secret-check|" || final key),
 *             lets the server refuse a wrong key without destroying the secret
 * The plaintext never leaves the browser. Since 30 November 2026 k1 travels
 * once to the server so the recipient email carries the full link; it is never
 * stored. The optional password never leaves the browser.
 */
export const CLIENT_SCRIPT = String.raw`(function () {
'use strict';
var cfg = JSON.parse(document.getElementById('cfg').textContent);
var T = cfg.t;
var MAX_CHARS = 10000, MAX_BYTES = 14000, AAD = new TextEncoder().encode('semanu-secret-v1');
var enc = new TextEncoder(), dec = new TextDecoder();
function $(id) { return document.getElementById(id); }
function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && k in v ? String(v[k]) : m; }); }
function show(id, on) { var el = $(id); if (el) el.hidden = !on; }
function setText(id, s) { var el = $(id); if (el) el.textContent = s; }
function err(id, code, v) { setText(id, code ? fmt(T['err.' + code] || T['err.generic'], v) : ''); }
function busy(btn, on) { btn.disabled = on; if (on) { btn.dataset.label = btn.textContent; btn.textContent = T.working; } else if (btn.dataset.label) { btn.textContent = btn.dataset.label; } }

function b64u(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
function rnd(n) { return crypto.getRandomValues(new Uint8Array(n)); }
function cat(a, b) { var u = new Uint8Array(a.length + b.length); u.set(a); u.set(b, a.length); return u; }
async function sha256(u) { return new Uint8Array(await crypto.subtle.digest('SHA-256', u)); }
async function finalKey(k1, password, salt) {
  if (!password) return k1;
  var base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  var bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: 600000 }, base, 256));
  return sha256(cat(k1, bits));
}
async function keyCheck(raw) { return b64u((await sha256(cat(enc.encode('semanu-secret-check|'), raw))).slice(0, 16)); }
async function aesKey(raw, use) { return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [use]); }

async function api(body) {
  try {
    var r = await fetch('/api/secrets', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
    var d = {}; try { d = await r.json(); } catch (e) { d = {}; }
    d.status_code = r.status; return d;
  } catch (e) { return { ok: false, error: 'generic' }; }
}

function copyBtn(btnId, inputId) {
  var b = $(btnId); if (!b) return;
  b.addEventListener('click', function () {
    var el = $(inputId); var v = el.value;
    var done = function () { var old = T.copy; b.textContent = T.copied; setTimeout(function () { b.textContent = old; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { el.select(); });
    else { el.select(); }
  });
}

if (!window.crypto || !crypto.subtle) { setText('fatal', T['err.crypto']); show('fatal', true); return; }

/* ------------------------------------------------------------- create */
if (cfg.view === 'create') {
  var st = {};
  var ts = { id: null };
  function loadTurnstile() {
    if (!cfg.siteKey) return;
    window.onSemanuTs = function () {
      ts.id = window.turnstile.render('#ts', { sitekey: cfg.siteKey, language: cfg.lang, appearance: 'interaction-only', action: 'secret-start' });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onSemanuTs';
    s.async = true; document.head.appendChild(s);
  }
  loadTurnstile();
  var secret = $('secret');
  function count() { setText('counter', fmt(T.counter, { n: secret.value.length.toLocaleString(cfg.lang), max: MAX_CHARS.toLocaleString(cfg.lang) })); }
  secret.addEventListener('input', count); count();
  $('use_pw').addEventListener('change', function (e) { show('pwbox', e.target.checked); });

  $('f1').addEventListener('submit', async function (e) {
    e.preventDefault(); err('err1');
    var btn = $('b1');
    var text = secret.value;
    if (!text.trim()) return err('err1', 'empty');
    if (text.length > MAX_CHARS || enc.encode(text).length > MAX_BYTES) return err('err1', 'too_long', { max: MAX_CHARS.toLocaleString(cfg.lang) });
    var usePw = $('use_pw').checked, pw = $('pw').value;
    if (usePw && pw.length < 8) return err('err1', 'pw_short');
    if (usePw && pw !== $('pw2').value) return err('err1', 'pw_mismatch');
    var token = ts.id !== null && window.turnstile ? window.turnstile.getResponse(ts.id) : '';
    busy(btn, true);
    var sender = $('sender').value.trim(), recipient = $('recipient').value.trim();
    var r = await api({ action: 'start', sender: sender, recipient: recipient, label: $('label').value, lang: cfg.lang, turnstileToken: token || '' });
    if (ts.id !== null && window.turnstile) window.turnstile.reset(ts.id);
    if (!r.ok) { busy(btn, false); return err('err1', r.error); }
    try {
      var k1 = rnd(32), salt = usePw ? rnd(16) : null, iv = rnd(12);
      var raw = await finalKey(k1, usePw ? pw : '', salt);
      var ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: AAD }, await aesKey(raw, 'encrypt'), enc.encode(text)));
      st = { id: r.id, session: r.session, recipient: recipient, mode: 'fast',
        hasPw: usePw, k1: b64u(k1), payload: { ciphertext: b64u(ct), iv: b64u(iv), kdf_salt: salt ? b64u(salt) : null, has_password: usePw, key_check: await keyCheck(raw) } };
    } catch (x) { busy(btn, false); return err('err1', 'crypto'); }
    secret.value = ''; $('pw').value = ''; $('pw2').value = ''; count();
    busy(btn, false);
    setText('code_sent', fmt(T.code_sent, { email: sender }));
    show('step1', false); show('step2', true); $('code1').focus();
  });

  $('f2').addEventListener('submit', async function (e) {
    e.preventDefault(); err('err2');
    var btn = $('b2'); busy(btn, true);
    var body = { action: 'create', id: st.id, session: st.session, code: $('code1').value.replace(/\D/g, ''), mode: st.mode };
    for (var k in st.payload) body[k] = st.payload[k];
    if (st.mode === 'fast') body.key = st.k1;
    var r = await api(body);
    busy(btn, false);
    if (!r.ok) {
      if (r.error === 'too_many_attempts' || r.error === 'code_expired' || r.error === 'not_found') { st = {}; show('restart', true); }
      return err('err2', r.error, { left: r.left });
    }
    setText('done_text', fmt(st.mode === 'fast' ? T.done_fast : T.done_strict, { recipient: st.recipient }));
    if (st.mode !== 'fast') { $('keyOut').value = st.k1; show('keybox', true); }
    show('done_pw', st.hasPw);
    st = {};
    show('step2', false); show('step3', true);
  });
  copyBtn('copyKey', 'keyOut');
  var again = function () { location.reload(); };
  $('again').addEventListener('click', again); $('restart').addEventListener('click', again);
}

/* --------------------------------------------------------------- open */
if (cfg.view === 'open') {
  var m = /^#s=([0-9a-f-]{36})\.([A-Za-z0-9_-]{43})(?:\.([A-Za-z0-9_-]{43}))?$/.exec(location.hash);
  history.replaceState(null, '', location.pathname);
  if (!m) { setText('state', T.invalid); show('state', true); return; }
  var o = { id: m[1], access: m[2], k1: m[3] || '' };
  m = null;
  function closed(status) {
    setText('state', (T['closed_' + status] || T.closed_revoked) + ' ' + T.closed_ask); show('state', true); show('card', false);
  }
  (async function () {
    var r = await api({ action: 'peek', id: o.id, access: o.access });
    if (r.error === 'closed') return closed(r.status);
    if (!r.ok) { setText('state', r.error === 'not_found' ? T.invalid : fmt(T['err.' + r.error] || T['err.generic'])); show('state', true); return; }
    setText('from', fmt(T.from, { sender: r.sender }));
    if (r.label) { setText('about', fmt(T.about, { label: r.label })); show('about', true); }
    o.hasPw = !!r.has_password; o.salt = r.kdf_salt || null;
    show('keyrow', !o.k1); show('pwrow', o.hasPw);
    show('card', true);
  })();

  $('fr').addEventListener('submit', async function (e) {
    e.preventDefault(); err('err3');
    var btn = $('b3'); busy(btn, true);
    var r = await api({ action: 'request_code', id: o.id, access: o.access });
    busy(btn, false);
    if (r.error === 'closed') return closed(r.status);
    if (!r.ok) return err('err3', r.error);
    setText('code_sent_open', T.code_sent_open);
    show('codebox', true); $('code2').focus();
  });

  $('fo').addEventListener('submit', async function (e) {
    e.preventDefault(); err('err3');
    var k1 = o.k1 || $('key').value.trim();
    if (!/^[A-Za-z0-9_-]{43}$/.test(k1)) return err('err3', 'bad_key_format');
    var btn = $('b4'); busy(btn, true);
    var res = await openSecret(k1, o.hasPw ? $('pw').value : '');
    busy(btn, false);
    if (!res.ok) {
      if (res.error === 'closed') return closed(res.status);
      if (res.error === 'too_many_attempts') { show('card', false); setText('state', T['err.too_many_attempts']); show('state', true); return; }
      return err('err3', res.error, { left: res.left });
    }
    o = {};
    $('plain').value = res.text; show('reveal', true); show('card', false);
  });

  async function openSecret(k1, password) {
    var salt = o.hasPw && o.salt ? unb64u(o.salt) : null;
    if (o.hasPw && !salt) return { ok: false, error: 'generic' };
    var raw;
    try { raw = await finalKey(unb64u(k1), password, salt); } catch (x) { return { ok: false, error: 'crypto' }; }
    var r = await api({ action: 'open', id: o.id, access: o.access, code: $('code2').value.replace(/\D/g, ''), check: await keyCheck(raw) });
    if (!r.ok) return r;
    try {
      var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64u(r.iv), additionalData: AAD }, await aesKey(raw, 'decrypt'), unb64u(r.ciphertext));
      return { ok: true, text: dec.decode(pt) };
    } catch (x) { return { ok: false, error: 'crypto' }; }
  }
  copyBtn('copyPlain', 'plain');
  $('hide').addEventListener('click', function () { $('plain').value = ''; show('reveal', false); setText('state', T.shown); show('state', true); });
}
})();`;
