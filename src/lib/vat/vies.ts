import 'server-only';

// VAT numbers in VIES, the free lookup service of the European Commission. It never
// stands in the way of a request: every outcome other than 'valid' has a way on.

export type VatStatus =
  /** Registered. Name and address can still be empty: Germany and Spain never give them. */
  | 'valid'
  | 'not_found'
  /** VIES or the member state does not answer. */
  | 'unavailable'
  /** Outside the EU, such as Switzerland. */
  | 'outside_eu'
  | 'malformed';

export type VatResult = { status: VatStatus; vat: string; country: string; name: string; street: string; postcode: string; city: string };

const EU = ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'EL', 'ES', 'FI', 'FR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK', 'XI'];
const OUTSIDE = ['CH', 'NO', 'GB', 'IS', 'LI', 'TR', 'UA', 'RS', 'US', 'CA', 'AU', 'NZ'];

/** Country and number. Without a country in front, digits only, it is Belgian. */
export function parseVat(input: string): { country: string; number: string; eu: boolean } | null {
  const s = input.toUpperCase().replace(/[^0-9A-Z+*]/g, '').replace(/^CHE/, 'CH');
  let country = /^[A-Z]{2}/.test(s) ? s.slice(0, 2) : 'BE';
  let number = /^[A-Z]{2}/.test(s) ? s.slice(2) : s;
  if (country === 'GR') country = 'EL';
  if (country === 'UK') country = 'GB';
  if (country === 'BE' && /^\d{9}$/.test(number)) number = `0${number}`;
  if (OUTSIDE.includes(country)) return { country, number, eu: false };
  if (!EU.includes(country) || number.length < 8 - (country === 'RO' ? 6 : 0) || number.length > 12) return null;
  if (country === 'BE' && !/^[01]\d{9}$/.test(number)) return null;
  return { country, number, eu: true };
}

/** BE 0828.291.116 for Belgium, otherwise the country and the number. */
export function formatVat(country: string, number: string): string {
  const swiss = country === 'CH' && /^(\d{3})(\d{3})(\d{3})/.exec(number);
  if (swiss) return `CHE-${swiss[1]}.${swiss[2]}.${swiss[3]}`;
  return country === 'BE' ? `BE ${number.slice(0, 4)}.${number.slice(4, 7)}.${number.slice(7)}` : `${country}${number}`;
}

/** Registers write in capitals: KEIZERSGRACHT 00123 -> Keizersgracht 123. */
const calm = (s: string) => {
  const t = s.replace(/\b0+(\d)/g, '$1');
  return /[a-z]/.test(t) ? t : t.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase());
};

export function parseViesAddress(raw: string): { street: string; postcode: string; city: string } {
  const lines = raw.split(/\n|,\s*(?=(?:[A-Z]{1,2}-)?\d{4})/).map((l) => l.trim()).filter(Boolean);
  const at = lines.findLastIndex((l) => /^(?:[A-Z]{1,2}-)?\d{2,}/.test(l) && !/^\d{1,3}\s+\D+$/.test(l));
  const m = at >= 0 ? /^(?:[A-Z]{1,2}-)?(\d{4}\s?[A-Z]{2}(?=\s)|\d{3}\s\d{2}(?=\s)|\d{2}-\d{3}|\d{4,6})\s+(.+)$/.exec(lines[at]) : null;
  if (!m) return { street: calm(lines.join(', ')), postcode: '', city: '' };
  const code = m[1].replace(/^(\d{4})\s?([A-Z]{2})$/, '$1 $2');
  return { street: calm(lines.slice(0, at).join(', ')), postcode: code, city: calm(m[2]) };
}

const clean = (v: unknown) => {
  const s = String(v ?? '').trim();
  return /^-*$/.test(s) ? '' : s;
};

type Answer = Record<string, unknown>;

async function ask(country: string, number: string, timeout: number): Promise<Answer | null> {
  try {
    const res = await fetch(`https://ec.europa.eu/taxation_customs/vies/rest-api/ms/${country}/vat/${encodeURIComponent(number)}`, {
      headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(timeout), cache: 'no-store',
    });
    const data = res.ok ? ((await res.json()) as Answer) : null;
    // A member state that is down or busy answers 200 with a userError and isValid false.
    return data && (data.isValid === true || data.userError === 'INVALID') ? data : null;
  } catch {
    return null;
  }
}

// Belgium turns away about half of the questions (MS_MAX_CONCURRENT_REQ) and takes up to
// six seconds for the others, so keep asking for a while.
const TRIES = 6;
const PAUSE = 600;

async function askUntil(country: string, number: string, budget: number): Promise<Answer | null> {
  const end = Date.now() + budget;
  for (let i = 0; i < TRIES; i++) {
    if (i) await new Promise((r) => setTimeout(r, PAUSE));
    const left = end - Date.now();
    if (left < 500) return null;
    const data = await ask(country, number, left);
    if (data) return data;
  }
  return null;
}

/** The form asks once and the server checks again on sending: the same answer serves both. */
const known = new Map<string, { until: number; data: Answer }>();
export const resetVat = () => known.clear();

export async function lookupVat(input: string, budget = 14_000): Promise<VatResult> {
  const empty = { name: '', street: '', postcode: '', city: '' };
  const p = parseVat(input);
  if (!p) return { status: 'malformed', vat: input.trim().slice(0, 20), country: '', ...empty };
  const base = { vat: formatVat(p.country, p.number), country: p.country === 'EL' ? 'GR' : p.country === 'XI' ? 'GB' : p.country, ...empty };
  if (!p.eu) return { status: 'outside_eu', ...base };
  const key = p.country + p.number;
  const hit = known.get(key);
  const data = hit && hit.until > Date.now() ? hit.data : await askUntil(p.country, p.number, budget);
  if (!data) return { status: 'unavailable', ...base };
  if (known.size > 500) known.clear();
  known.set(key, { until: Date.now() + 3_600_000, data });
  if (data.isValid !== true) return { status: 'not_found', ...base };
  return { status: 'valid', ...base, name: clean(data.name), ...parseViesAddress(clean(data.address)) };
}
