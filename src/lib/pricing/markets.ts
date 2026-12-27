import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { isValidIp } from '@/lib/security/client-ip';

// Which currency a visitor sees, and the amounts in it. Server only: the browser
// receives finished amounts, never the rate, the surcharge or the euro price.
// Rules by Tom, 25 December 2026.

/** Markets outside the euro. The order is the index used in data/ip-markets.bin. */
export const MARKETS = {
  CH: 'CHF', LI: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', GL: 'DKK', FO: 'DKK', IS: 'ISK',
  GB: 'GBP', GG: 'GBP', JE: 'GBP', IM: 'GBP', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', TR: 'TRY',
  US: 'USD', PR: 'USD', CA: 'CAD', AU: 'AUD', NZ: 'NZD', JP: 'JPY', CN: 'CNY', HK: 'HKD', SG: 'SGD', KR: 'KRW',
  IN: 'INR', ID: 'IDR', MY: 'MYR', PH: 'PHP', TH: 'THB', IL: 'ILS', ZA: 'ZAR', BR: 'BRL', MX: 'MXN',
} as const;
export type Market = keyof typeof MARKETS;
export type Currency = (typeof MARKETS)[Market] | 'EUR';
export const MARKET_CODES = Object.keys(MARKETS) as Market[];

/** On top of the exchange rate. Switzerland and Scandinavia have their own level. */
const SURCHARGE = 0.05;
const SURCHARGE_HIGH = 0.1;
const HIGH: Currency[] = ['CHF', 'SEK', 'NOK', 'DKK'];

/** Units per euro, used until the ECB answers and when it does not (1 December 2026). */
const FALLBACK: Record<Exclude<Currency, 'EUR'>, number> = {
  CHF: 0.9193, SEK: 11.196, NOK: 10.6863, DKK: 7.4737, ISK: 137.2, GBP: 0.83543, PLN: 4.4425, CZK: 24.357, HUF: 368.55, RON: 5.343, TRY: 55.4438,
  USD: 1.0907, CAD: 1.555, AUD: 1.6403, NZD: 2.0037, JPY: 174.37, CNY: 7.2691, HKD: 8.5486, SGD: 1.4085, KRW: 1447.85,
  INR: 100.8933, IDR: 20026.07, MYR: 4.5079, PHP: 69.547, THB: 36.904, ILS: 3.5377, ZAR: 18.9137, BRL: 6.0606, MXN: 21.358,
};

const ECB = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml';
const HOUR = 3_600_000;
let rates: { month: string; values: Partial<Record<string, number>> } | null = null;
let nextTry = 0;

/** Rates on the first of the month (yyyy-mm): the last ECB fixing on or before that day, the rule OPS uses (_shared/fx.ts). */
export function ratesOfMonth(xml: string, month: string): Partial<Record<string, number>> | null {
  const days = [...xml.matchAll(/<Cube time="(\d{4}-\d{2}-\d{2})">([\s\S]*?)<\/Cube>/g)].filter((d) => d[1] <= `${month}-01`);
  const day = days.sort((a, b) => b[1].localeCompare(a[1]))[0];
  if (!day) return null;
  return Object.fromEntries([...day[2].matchAll(/currency="([A-Z]{3})" rate="([\d.]+)"/g)].map((r) => [r[1], Number(r[2])]));
}

/** Rates change once a month, so prices stand still in between. */
async function rateOf(currency: Exclude<Currency, 'EUR'>, now = Date.now()): Promise<number> {
  const month = new Date(now).toISOString().slice(0, 7);
  if (rates?.month !== month && now >= nextTry) {
    nextTry = now + HOUR;
    try {
      const res = await fetch(ECB, { signal: AbortSignal.timeout(3000), cache: 'no-store' });
      const values = res.ok ? ratesOfMonth(await res.text(), month) : null;
      if (values) rates = { month, values };
    } catch {
      // Keep the rates we have.
    }
  }
  const rate = rates?.values[currency];
  return rate && Number.isFinite(rate) && rate > 0 ? rate : FALLBACK[currency];
}

/** Test helper. */
export function resetRates(): void {
  rates = null;
  nextTry = 0;
}

/** Rounded up to a step that looks like a price: CHF 10, SEK 100, HUF 1,000. */
export function convert(eur: number, rate: number, currency: Currency, step: number): number {
  if (currency === 'EUR') return eur;
  const raw = eur * rate * (1 + (HIGH.includes(currency) ? SURCHARGE_HIGH : SURCHARGE));
  const s = step * 10 ** Math.max(0, Math.floor(Math.log10(rate)));
  return Math.ceil(raw / s - 1e-9) * s;
}

const FORMAT: Record<string, string> = { nl: 'nl-BE', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' };

/**
 * An amount is written the way its own country writes it, whatever the language of the
 * page: CHF 1’000, £1,000, SEK 1 000 (Tom, 27 December 2026). The euro is shared by
 * countries that differ, so there the language decides. Not listed: 1,000 as in English.
 */
const NUMBER_FORMAT: Partial<Record<Currency, string>> = {
  CHF: 'de-CH', SEK: 'sv-SE', NOK: 'nb-NO', DKK: 'da-DK', ISK: 'is-IS', PLN: 'pl-PL', CZK: 'cs-CZ', HUF: 'hu-HU', RON: 'ro-RO', TRY: 'tr-TR',
  INR: 'en-IN', IDR: 'id-ID', ZAR: 'en-ZA', BRL: 'pt-BR',
};

/** Null for the euro: the language of the page decides. */
export const numberLocale = (currency: Currency) => (currency === 'EUR' ? null : (NUMBER_FORMAT[currency] ?? 'en-GB'));

export function formatAmount(amount: number, currency: Currency, locale: string): string {
  const number = amount.toLocaleString(numberLocale(currency) ?? FORMAT[locale] ?? 'en-GB', { useGrouping: 'always', minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 } as Intl.NumberFormatOptions)
    .replace(/'/g, '’'); // Swiss: older ICU versions write a straight one.
  if (currency === 'EUR') return `€${number}`;
  if (currency === 'GBP') return `£${number}`;
  return `${currency}\u00a0${number}`;
}

/** The amount as this market sees it. `step` is the rounding step in euro-sized units. */
export async function localAmount(eur: number, currency: Currency, step: number, locale: string): Promise<string> {
  const rate = currency === 'EUR' ? 1 : await rateOf(currency);
  return formatAmount(convert(eur, rate, currency, step), currency, locale);
}

/** The same amount as a number, for a quote. */
export async function localNumber(eur: number, currency: Currency, step: number): Promise<number> {
  return convert(eur, currency === 'EUR' ? 1 : await rateOf(currency), currency, step);
}
export const CURRENCIES = [...new Set<Currency>(['EUR', ...Object.values(MARKETS)])];

/** Currency and plain rate for the prices inside the demo configurators (fictional products). */
export async function demoRate(currency: Currency): Promise<number> {
  return currency === 'EUR' ? 1 : Number((await rateOf(currency)).toPrecision(2));
}

// ── Country of the visitor ──────────────────────────────────────────────────
// Looked up on our own server in a public domain list (scripts/ip-markets.mjs).
// The address is not stored and not sent to anyone.

type Table = { starts: ArrayLike<number | bigint>; market: Uint8Array };
let tables: { v4: Table; v6: Table } | null = null;

function load(): { v4: Table; v6: Table } {
  if (tables) return tables;
  const file = fs.readFileSync(path.join(process.cwd(), 'data', 'ip-markets.bin'));
  const buf = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
  const [n6, n4] = new Uint32Array(buf, 0, 2);
  const at4 = 8 + n6 * 8;
  const atM = at4 + n4 * 4;
  tables = {
    v6: { starts: new BigUint64Array(buf, 8, n6), market: new Uint8Array(buf, atM, n6) },
    v4: { starts: new Uint32Array(buf, at4, n4), market: new Uint8Array(buf, atM + n6, n4) },
  };
  return tables;
}

function find(t: Table, value: number | bigint): Market | null {
  let lo = 0;
  let hi = t.starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (t.starts[mid] <= value) lo = mid;
    else hi = mid - 1;
  }
  const i = t.starts[lo] <= value ? t.market[lo] : 0;
  return i ? (MARKET_CODES[i - 1] ?? null) : null;
}

const v4 = (ip: string) => ip.split('.').reduce((n, p) => n * 256 + Number(p), 0);

/** First 64 bits of an IPv6 address: enough for a country. */
function v6(ip: string): bigint {
  const [head, tail] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const groups = ip.includes('::') ? [...h, ...Array<string>(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t] : h;
  return groups.slice(0, 4).reduce((n, g) => (n << 16n) | BigInt(parseInt(g, 16) || 0), 0n);
}

/** Market outside the euro, or null: euro, unknown or no address. */
export function marketOf(ip: string): Market | null {
  if (!isValidIp(ip)) return null;
  try {
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip)?.[1];
    if (mapped || !ip.includes(':')) return find(load().v4, v4(mapped ?? ip));
    return find(load().v6, v6(ip));
  } catch (err) {
    console.error('[pricing] no country list:', err);
    return null;
  }
}

export const currencyOf = (market: Market | null): Currency => (market ? MARKETS[market] : 'EUR');
