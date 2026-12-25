// Makes the code of the demo configurators unreadable and ties it to one domain.
// Runs only inside the temporary build folder of deploy/deploy.sh, after npm ci
// and before next build; the sources in git stay readable. Same settings as the
// SEMANU secure build (semanu-configurators/engines/build/obf.mjs).
//   node scripts/protect-configurators.mjs acc.semanu.eu
import fs from 'node:fs';
import JavaScriptObfuscator from 'javascript-obfuscator';

const hosts = process.argv.slice(2);
if (!hosts.length) throw new Error('usage: node scripts/protect-configurators.mjs <host> [host ...]');
if (fs.existsSync('.git')) throw new Error('Only for a temporary build folder: this overwrites the sources.');

const obfuscate = (code, extra = {}) =>
  JavaScriptObfuscator.obfuscate(code, {
    compact: true,
    target: 'browser',
    seed: 7301,
    identifierNamesGenerator: 'mangled-shuffled',
    renameGlobals: false,
    stringArray: true,
    stringArrayEncoding: ['base64'],
    stringArrayThreshold: 0.75,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    reservedNames: ['^THREE$'],
    domainLock: hosts,
    domainLockRedirectUrl: 'about:blank',
    ...extra,
  }).getObfuscatedCode();

// The cabinet configurator: a module inside the site bundle.
const engine = 'src/components/configurator/cabinet/engine.js';
const cabinet = obfuscate(fs.readFileSync(engine, 'utf8'), { sourceType: 'module' });
if (!/export\s*(function mountCabinet|\{[^}]*mountCabinet)/.test(cabinet)) throw new Error('mountCabinet is no longer exported');
fs.writeFileSync(engine, cabinet);

// The table configurator: one page with its own scripts and styles.
const page = 'public/configurator-tafel/index.html';
const notice = '<!-- Copyright 2026 SEMANU. All rights reserved. -->';
let n = 0;
const html = fs
  .readFileSync(page, 'utf8')
  .replace(/<!--(?!\[)[\s\S]*?-->/g, '')
  .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, css, b) => a + css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim() + b)
  .replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => {
    n += 1;
    return `<script>${obfuscate(js, { identifiersPrefix: `s${n}` }).replace(/<\/script/gi, '<\\/script')}</script>`;
  })
  .replace(/>\s*\n\s*</g, '>\n<')
  .replace(/<body>/, `<body>${notice}`);
if (!n) throw new Error('No scripts found in the table configurator');
fs.writeFileSync(page, html);
console.log(`Protected: cabinet and table configurator (${n} scripts), only on ${hosts.join(', ')}`);
