// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { renderSecretsPage } from './page';
import { SECRET_TEXTS } from './texts';
import { CLIENT_SCRIPT } from './client-script';
import { routing } from '@/i18n/routing';

const hash = (s: string) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`;

describe('secrets page', () => {
  it('allows exactly our inline script by hash, no unsafe-inline scripts', () => {
    const { html, headers } = renderSecretsPage('nl', 'open', '');
    const csp = headers['Content-Security-Policy'];
    expect(csp).toContain(`script-src ${hash(CLIENT_SCRIPT)}`);
    expect(csp).not.toMatch(/script-src[^;]*unsafe/);
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("frame-src 'none'");
    expect(html).toContain(`<script>${CLIENT_SCRIPT}</script>`);
    // our <style> block is allowed by hash on the open page
    const style = /<style>([\s\S]*?)<\/style>/.exec(html)![1];
    expect(csp).toContain(`style-src ${hash(style)}`);
  });

  it('allows Turnstile only on the create page and only with a site key', () => {
    expect(renderSecretsPage('en', 'create', 'site-key').headers['Content-Security-Policy']).toContain('https://challenges.cloudflare.com');
    expect(renderSecretsPage('en', 'create', '').headers['Content-Security-Policy']).not.toContain('cloudflare');
    expect(renderSecretsPage('en', 'open', 'site-key').headers['Content-Security-Policy']).not.toContain('cloudflare');
  });

  it('loads no third party scripts and is never indexed or cached', () => {
    for (const view of ['create', 'open'] as const) {
      const { html, headers } = renderSecretsPage('de', view, 'k');
      expect(html).not.toMatch(/googletagmanager|google-analytics|cal\.com|wa\.me/);
      expect(html).not.toMatch(/<script[^>]+src=/);
      expect(html).not.toMatch(/ style="/);
      expect(html).toContain('noindex');
      expect(headers['X-Robots-Tag']).toContain('noindex');
      expect(headers['Cache-Control']).toContain('no-store');
      expect(headers['Referrer-Policy']).toBe('no-referrer');
    }
  });

  it('escapes the inline JSON so a text can never close the script tag', () => {
    const { html } = renderSecretsPage('fr', 'create', '</script><script>alert(1)</script>');
    const cfg = /<script type="application\/json" id="cfg">([\s\S]*?)<\/script>/.exec(html)![1];
    expect(cfg).not.toContain('<');
    expect(JSON.parse(cfg).siteKey).toBe('</script><script>alert(1)</script>');
  });

  it('every language has every text', () => {
    const keys = Object.keys(SECRET_TEXTS.en).sort();
    for (const l of routing.locales) expect(Object.keys(SECRET_TEXTS[l]).sort()).toEqual(keys);
  });

  it('the client script uses no template literals (it lives in String.raw)', () => {
    expect(CLIENT_SCRIPT).not.toContain('`');
    expect(CLIENT_SCRIPT).not.toContain('${');
  });
});
