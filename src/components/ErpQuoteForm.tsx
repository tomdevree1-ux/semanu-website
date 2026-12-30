'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CONTACT_LANGS, contactLeadSchema } from '@/lib/validation';
import type { EstimateRequest } from '@/lib/pricing/request';
import type { QuoteChoices } from '@/lib/quote/input';
import { readAttribution } from '@/lib/attribution';
import { track } from '@/lib/analytics';
import { CONTACT_EMAIL } from '@/lib/contact';
import { CompanyFields } from '@/components/CompanyFields';
import { Turnstile } from '@/components/Turnstile';
import { useCalcLog } from '@/components/useCalcMeasure';
import { CHIP, CHIP_OFF, CHIP_ON } from '@/components/ErpSteps';
import { ConsentField, Field, fieldClass, showFirstError } from '@/components/formFields';
import { ERP_EXTRA_LENGTH, type ErpAnswers } from '@/content/erpBuilder';

type Status = 'idle' | 'submitting' | 'error' | 'rateLimited';

/** One optional answer as chips; a second click clears it. */
function ChipChoice({ id, label, options, value, onChange }: {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div role="group" aria-labelledby={id}>
      <span id={id} className="mb-1.5 block text-[14px] font-semibold text-navy">{label}</span>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(value === o ? '' : o)} className={`${CHIP} ${value === o ? CHIP_ON : CHIP_OFF}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Fields of the first step; the rest of the form is the second one. */
const FIRST_STEP = ['firstname', 'lastname', 'company', 'phone', 'email', 'vat', 'country', 'postalCode', 'city', 'street'];

export type QuoteFormCopy = {
  next: string;
  back: string;
  formText: string;
  /** Chip question, only in the ERP builder. */
  users?: string;
  userOptions?: string[];
  software: string;
  softwarePlaceholder: string;
  extra: string;
  extraPlaceholder: string;
  submit: string;
  needModule?: string;
};

/**
 * Last part of the ERP builder and of the configurator price builder, in QuoteDialog. Goes through
 * /api/leads like the contact form, with its own interest, so it lands on the OPS
 * leads board as the right kind of lead with every choice in the note. Two short steps, so
 * neither has to scroll far: who asks, then the project (Tom, 28 December 2026).
 */
export function QuoteForm({ copy, interest, estimate, quote, ready = true, blocked, onRequest, note, onSent }: {
  copy: QuoteFormCopy;
  interest: 'custom-erp' | '3d-configurators';
  /** The choices: the server adds the price to the lead itself. */
  estimate: EstimateRequest | null;
  /** The choices in full, for the quote we mail back. */
  quote: QuoteChoices | null;
  /** False while nothing is chosen yet. */
  ready?: boolean;
  /** True when a choice in the builder is still missing; the builder then shows which one. */
  blocked?: () => boolean;
  /** Wishes without a price yet, for the mark on the card in OPS. */
  onRequest?: string[];
  note: (answers: ErpAnswers) => string;
  onSent: () => void;
}) {
  const t = useTranslations('form');
  const locale = useLocale();
  const [users, setUsers] = useState('');
  const [step, setStep] = useState(1);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [captchaToken, setCaptchaToken] = useState('');
  // The time trap in submit-contact drops anything older than an hour.
  const openedAt = useRef(0);
  const log = useCalcLog();
  const touched = useRef(false);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function messageFor(code: string) {
    if (code === 'email') return t('errEmail');
    if (code === 'invalid') return t('errPhone');
    if (code === 'consent_required') return t('errConsent');
    return t('errRequired');
  }

  function goTo(n: number) {
    setStep(n);
    log(n > step ? 'step' : 'back', { step: n === 1 ? 'contact' : 'project' });
    requestAnimationFrame(() => {
      formRef.current?.closest('dialog')?.scrollTo(0, 0);
      formRef.current?.querySelector<HTMLElement>(`[data-quote-step="${n}"]`)?.focus({ preventScroll: true });
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setStatus('idle');
    if (!ready) {
      setErrors({ modules: copy.needModule });
      return;
    }
    if (blocked?.()) return;
    const data = new FormData(e.currentTarget);
    const text = (name: string) => String(data.get(name) ?? '');
    const parsed = contactLeadSchema.safeParse({
      formType: 'contact',
      firstname: text('firstname'),
      lastname: text('lastname'),
      company: text('company'),
      phone: text('phone'),
      email: text('email'),
      message: note({ users, software: text('software'), extra: text('extra') }),
      lang: (CONTACT_LANGS as readonly string[]).includes(locale) ? locale : 'en',
      interests: [interest],
      estimate: estimate ?? undefined,
      quote: quote ?? undefined,
      vat: text('vat'),
      street: text('street'),
      postalCode: text('postalCode'),
      city: text('city'),
      country: text('street') || text('city') ? text('country') : '',
      onRequest,
      consent: data.get('consent') === 'on',
      website: text('website'), // honeypot
      sourceLocale: locale,
      ...readAttribution(),
      turnstileToken: captchaToken || undefined,
      renderedAt: openedAt.current,
    });
    if (!parsed.success) {
      const next: Partial<Record<string, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? 'form');
        if (!next[field]) next[field] = messageFor(issue.message);
      }
      const wrong = Object.keys(next);
      const early = wrong.filter((f) => FIRST_STEP.includes(f));
      if (step === 1 && !early.length) return goTo(2);
      const shown = early.length ? early : wrong;
      setErrors(Object.fromEntries(shown.map((f) => [f, next[f]])));
      // Which field, never what was typed in it.
      shown.forEach((f) => log('form_error', { step: early.length ? 'contact' : 'project', code: f }));
      setStep(early.length ? 1 : 2);
      // Nothing on the form to point at: say that it went wrong, never stay silent.
      if (!showFirstError(formRef.current, shown)) setStatus('error');
      return;
    }
    if (step === 1) return goTo(2);
    setStatus('submitting');
    log('send');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (res.status === 429) {
        setStatus('rateLimited');
        log('send_failed', { code: 'rate_limited' });
        return;
      }
      if (!res.ok) throw new Error('request failed');
      log('sent', { step: 'sent' });
      onSent();
    } catch {
      setStatus('error');
      log('send_failed', { code: 'error' });
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onInput={(e) => {
        const { name } = e.target as HTMLInputElement;
        if (!touched.current) {
          touched.current = true;
          log('form_start');
        }
        if (errors[name]) setErrors((cur) => ({ ...cur, [name]: undefined }));
      }}
      className="min-w-0"
    >
      <ol className="flex flex-wrap gap-x-6 gap-y-2">
        {[t('stepContact'), t('stepProject')].map((name, i) => {
          const now = step === i + 1;
          const past = step > i + 1;
          return (
            <li key={name} aria-current={now ? 'step' : undefined} className={`flex items-center gap-2.5 text-[17px] font-semibold ${now ? 'text-navy' : 'text-ink-soft'}`}>
              <span aria-hidden className={`flex h-8 w-8 items-center justify-center rounded-full text-[15px] ${now ? 'bg-navy text-white' : past ? 'bg-mint text-navy' : 'bg-mist text-ink-soft'}`}>
                {past ? <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M3 8.5l3.5 3.5L13 4.5" /></svg> : i + 1}
              </span>
              {name}
            </li>
          );
        })}
      </ol>
      <div data-quote-step={1} tabIndex={-1} hidden={step !== 1} className="outline-none">
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">{copy.formText}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-6">
          <Field label={t('firstname')} name="firstname" required error={errors.firstname} className="sm:col-span-3" />
          <Field label={t('lastname')} name="lastname" required error={errors.lastname} className="sm:col-span-3" />
          <Field label={t('company')} name="company" required error={errors.company} className="sm:col-span-3 md:col-span-2" />
          <Field label={t('phone')} name="phone" type="tel" required error={errors.phone} className="sm:col-span-3 md:col-span-2" />
          <Field label={t('email')} name="email" type="email" required error={errors.email} className="sm:col-span-6 md:col-span-2" />
          <CompanyFields />
        </div>
      </div>
      <div data-quote-step={2} tabIndex={-1} hidden={step !== 2} className="outline-none">
        <div className="mt-6 grid gap-5">
          {copy.users && copy.userOptions && <ChipChoice id="erp-users" label={copy.users} options={copy.userOptions} value={users} onChange={setUsers} />}
          <div>
            <label htmlFor="software" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.software}</label>
            <input id="software" name="software" type="text" maxLength={200} placeholder={copy.softwarePlaceholder} className={fieldClass(false)} />
          </div>
          <div>
            <label htmlFor="extra" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.extra}</label>
            <textarea id="extra" name="extra" rows={4} maxLength={ERP_EXTRA_LENGTH} placeholder={copy.extraPlaceholder} className={fieldClass(false)} />
          </div>
          <ConsentField error={errors.consent} />
        </div>
      </div>
      {/* Honeypot: hidden from users, catches bots. */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-6 flex items-stretch justify-end gap-3">
        {step === 2 && (
          <button type="button" onClick={() => goTo(1)} disabled={status === 'submitting'} className="btn btn-ghost-ink min-h-[54px] !px-5">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4"><path d="M10 3L5 8l5 5" /></svg>
            {copy.back}
          </button>
        )}
        <button key={step} type="submit" disabled={status === 'submitting'} className="btn btn-onink min-h-[54px] justify-center text-[16px] disabled:opacity-60 max-sm:flex-1 sm:px-8">
          {step === 1 ? <>{copy.next} <span aria-hidden className="btn-arrow" /></> : status === 'submitting' ? t('sending') : copy.submit}
        </button>
      </div>
      <div aria-live="polite" className="text-[15px] text-danger">
        {errors.modules && <p className="mt-4">{errors.modules}</p>}
        {status === 'error' && <p className="mt-4">{t('errGeneric')}</p>}
        {status === 'rateLimited' && <p className="mt-4">{t('errRateLimit', { email: CONTACT_EMAIL })}</p>}
      </div>
      <Turnstile onToken={setCaptchaToken} />
    </form>
  );
}
