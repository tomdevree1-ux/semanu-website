'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Reveal } from '@/components/Reveal';
import { fieldClass } from '@/components/formFields';

// VAT number and address of the quote form. All optional. The VAT number brings the
// address; without one the visitor types it, helped along: the postcode fills in the city
// and the street suggests while typing. Everything stays editable.

type Address = { country: string; postalCode: string; city: string; street: string };
type Street = { street: string; postcode: string; city: string };
type VatAnswer = { status: 'valid' | 'not_found' | 'unavailable' | 'outside_eu' | 'malformed'; vat: string; country: string; name: string; street: string; postcode: string; city: string };

const COUNTRIES = ['BE', 'NL', 'LU', 'DE', 'FR', 'CH', 'AT', 'ES', 'IT', 'PT', 'GB', 'IE', 'DK', 'SE', 'NO', 'FI', 'PL', 'CZ', 'SK', 'HU', 'RO', 'BG', 'HR', 'SI', 'GR', 'EE', 'LV', 'LT', 'LI', 'CY', 'MT', 'IS', 'US', 'CA', 'AU', 'NZ'];
const HOME: Record<string, string> = { nl: 'BE', de: 'DE', fr: 'FR', es: 'ES' };

async function post<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T | null> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export function CompanyFields() {
  const t = useTranslations('form');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [vat, setVat] = useState('');
  const [message, setMessage] = useState('');
  const [good, setGood] = useState(false);
  const [a, setA] = useState<Address>({ country: HOME[locale] ?? 'BE', postalCode: '', city: '', street: '' });
  const [places, setPlaces] = useState<string[]>([]);
  const [streets, setStreets] = useState<Street[]>([]);
  const [active, setActive] = useState(-1);
  const asked = useRef('');
  /** The city we filled in ourselves: a new postcode may replace it, what the visitor typed stays. */
  const autoCity = useRef('');
  const typing = useRef(false);
  const city = useRef('');
  useEffect(() => {
    city.current = a.city;
  }, [a.city]);
  const id = useId();
  const change = (c: Partial<Address>) => setA((cur) => ({ ...cur, ...c }));

  const countries = useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: 'region' });
    return COUNTRIES.map((c) => ({ c, name: names.of(c) ?? c })).sort((x, y) => x.name.localeCompare(y.name, locale));
  }, [locale]);

  async function checkVat() {
    const value = vat.trim();
    if (value.length < 4 || asked.current === value) return;
    asked.current = value;
    setGood(false);
    setMessage(t('vatBusy'));
    const r = await post<VatAnswer>('/api/vat', { vat: value });
    if (asked.current !== value) return;
    const status = r?.status ?? 'unavailable';
    if (r && (status === 'valid' || status === 'outside_eu')) setVat(r.vat);
    if (r) asked.current = status === 'valid' || status === 'outside_eu' ? r.vat : value;
    if (status === 'valid' && r) {
      setGood(true);
      setMessage(r.name ? t('vatFound', { name: r.name }) : t('vatFoundNoName'));
      if (r.city) {
        autoCity.current = r.city;
        change({ country: r.country, postalCode: r.postcode, city: r.city, street: r.street });
      } else change({ country: r.country });
    } else {
      setMessage(t(status === 'outside_eu' ? 'vatOutside' : status === 'unavailable' ? 'vatUnavailable' : 'vatNotFound'));
      if (r?.country && status === 'outside_eu') change({ country: r.country });
    }
    setOpen(true);
  }

  // Postcode -> city.
  useEffect(() => {
    if (a.postalCode.trim().length < 4) return setPlaces([]);
    const gone = new AbortController();
    const timer = window.setTimeout(async () => {
      const r = await post<{ places: string[] }>('/api/address', { country: a.country, postcode: a.postalCode, locale }, gone.signal);
      if (gone.signal.aborted || !r) return;
      setPlaces(r.places);
      const first = r.places[0];
      if (!first) return;
      const now = city.current;
      // What the visitor typed stays, and so does a place that belongs to this postcode.
      if (now && (now !== autoCity.current || r.places.includes(now))) return;
      autoCity.current = first;
      change({ city: first });
    }, 250);
    return () => {
      window.clearTimeout(timer);
      gone.abort();
    };
  }, [a.country, a.postalCode, locale]);

  // Street suggestions, only while typing.
  useEffect(() => {
    if (!typing.current || a.street.trim().length < 3 || /\s\d/.test(a.street)) {
      setStreets([]);
      return;
    }
    const gone = new AbortController();
    const timer = window.setTimeout(async () => {
      const r = await post<{ streets: Street[] }>('/api/address', { country: a.country, postcode: a.postalCode, city: a.city, street: a.street, locale }, gone.signal);
      if (gone.signal.aborted) return;
      setStreets(r?.streets ?? []);
      setActive(-1);
    }, 300);
    return () => {
      window.clearTimeout(timer);
      gone.abort();
    };
  }, [a.street, a.country, a.postalCode, a.city, locale]);

  const input = useRef<HTMLInputElement>(null);
  function pick(s: Street) {
    typing.current = false;
    setStreets([]);
    if (!a.postalCode && s.city) autoCity.current = s.city;
    change({ street: `${s.street} `, ...(a.postalCode ? {} : { postalCode: s.postcode }), ...(a.city ? {} : { city: s.city }) });
    // The house number comes next.
    input.current?.focus();
  }

  const label = 'mb-1.5 block text-[14px] font-semibold text-navy';
  return (
    <div className="sm:col-span-6">
      <label htmlFor="vat" className={label}>{t('vat')}</label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <input id="vat" name="vat" type="text" autoComplete="off" maxLength={24} placeholder="BE 0123.456.789" value={vat} onChange={(e) => setVat(e.target.value)} onBlur={() => void checkVat()} onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            void checkVat();
          }
        }} aria-describedby={`${id}-vat`} className={`${fieldClass(false)} sm:max-w-[300px]`} />
        {!open && (
          <button type="button" onClick={() => setOpen(true)} className="text-[16px] font-semibold text-mint-deep underline underline-offset-4 hover:text-navy">{t('addressOpen')}</button>
        )}
      </div>
      <p id={`${id}-vat`} role="status" className={`mt-1.5 text-[15px] ${good ? 'font-semibold text-mint-deep' : 'text-ink-soft'}`}>{message || t('vatHint')}</p>
      <Reveal open={open}>
        <div className="grid gap-4 pt-4 sm:grid-cols-6">
          <div className="sm:col-span-2">
            <label htmlFor="country" className={label}>{t('country')}</label>
            <select id="country" name={open ? 'country' : undefined} autoComplete="country" value={a.country} onChange={(e) => change({ country: e.target.value })} className={`${fieldClass(false)} appearance-none`}>
              {countries.map(({ c, name }) => <option key={c} value={c}>{name}</option>)}
            </select>
          </div>
          <div className="sm:col-span-1">
            <label htmlFor="postalCode" className={label}>{t('postalCode')}</label>
            <input id="postalCode" name="postalCode" type="text" autoComplete="postal-code" maxLength={12} value={a.postalCode} onChange={(e) => change({ postalCode: e.target.value })} className={fieldClass(false)} />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="city" className={label}>{t('city')}</label>
            <input id="city" name="city" type="text" autoComplete="address-level2" maxLength={80} list={places.length > 1 ? `${id}-places` : undefined} value={a.city} onChange={(e) => change({ city: e.target.value })} className={fieldClass(false)} />
            {places.length > 1 && <datalist id={`${id}-places`}>{places.map((p) => <option key={p} value={p} />)}</datalist>}
          </div>
          <div className="relative sm:col-span-6">
            <label htmlFor="street" className={label}>{t('street')}</label>
            <input
              ref={input} id="street" name="street" type="text" autoComplete="off" maxLength={120} value={a.street}
              role="combobox" aria-expanded={streets.length > 0} aria-controls={`${id}-streets`} aria-autocomplete="list" aria-activedescendant={active >= 0 ? `${id}-s${active}` : undefined}
              onChange={(e) => {
                typing.current = true;
                change({ street: e.target.value });
              }}
              onBlur={() => setStreets([])}
              onKeyDown={(e) => {
                if (!streets.length) return;
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActive((n) => (n + (e.key === 'ArrowDown' ? 1 : -1) + streets.length) % streets.length);
                } else if (e.key === 'Enter' && active >= 0) {
                  e.preventDefault();
                  pick(streets[active]);
                } else if (e.key === 'Escape') {
                  e.preventDefault(); // closes the list, not the window around the form
                  setStreets([]);
                }
              }}
              className={fieldClass(false)}
            />
            <ul id={`${id}-streets`} role="listbox" aria-label={t('street')} className={streets.length ? 'mt-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-white' : 'hidden'}>
              {streets.map((s, i) => (
                <li key={`${s.street}${s.postcode}${s.city}`} id={`${id}-s${i}`} role="option" aria-selected={i === active}
                  // Before the field loses focus.
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(s);
                  }}
                  className={`flex min-h-11 cursor-pointer flex-wrap items-center gap-x-3 px-4 py-2 text-[16px] text-navy hover:bg-hero-wash ${i === active ? 'bg-hero-wash' : ''}`}>
                  {s.street} <span className="text-[14px] text-ink-soft">{[s.postcode, s.city].filter(Boolean).join(' ')}</span>
                </li>
              ))}
              {/* Required by the licence of the map data */}
              <li role="presentation" className="px-4 py-1.5 text-right text-[12px] text-ink-soft">© OpenStreetMap</li>
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
