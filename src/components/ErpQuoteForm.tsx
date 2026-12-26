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
import { CHIP, CHIP_OFF, CHIP_ON } from '@/components/ErpSteps';
import { ConsentField, Field, fieldClass } from '@/components/formFields';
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

export type QuoteFormCopy = {
  formTitle: string;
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

/** In place of the form once it is sent. The page just got shorter, so bring it into view. */
export function QuoteSent({ title, text }: { title: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.scrollIntoView?.({ block: 'center' }), []);
  return (
    <div ref={ref} role="status" className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
      <h3 className="h3 text-ok">{title}</h3>
      <p className="mt-2 text-[17px] text-ink-soft">{text}</p>
    </div>
  );
}

/**
 * Last part of the ERP builder and of the configurator price builder. Goes through
 * /api/leads like the contact form, with its own interest, so it lands on the OPS
 * leads board as the right kind of lead with every choice in the note.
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
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [captchaToken, setCaptchaToken] = useState('');
  // The time trap in submit-contact drops anything older than an hour.
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  function messageFor(code: string) {
    if (code === 'email') return t('errEmail');
    if (code === 'invalid') return t('errPhone');
    if (code === 'consent_required') return t('errConsent');
    return t('errRequired');
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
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
      setErrors(next);
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (res.status === 429) {
        setStatus('rateLimited');
        return;
      }
      if (!res.ok) throw new Error('request failed');
      onSent();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(20px,2.4vw,36px)]">
      <h3 className="font-display leading-tight text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.02em] text-navy">{copy.formTitle}</h3>
      <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">{copy.formText}</p>
      <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-6">
        <Field label={t('firstname')} name="firstname" required error={errors.firstname} className="sm:col-span-3" />
        <Field label={t('lastname')} name="lastname" required error={errors.lastname} className="sm:col-span-3" />
        <Field label={t('company')} name="company" required error={errors.company} className="sm:col-span-3 md:col-span-2" />
        <Field label={t('phone')} name="phone" type="tel" required error={errors.phone} className="sm:col-span-3 md:col-span-2" />
        <Field label={t('email')} name="email" type="email" required error={errors.email} className="sm:col-span-6 md:col-span-2" />
        <CompanyFields />
        {copy.users && copy.userOptions && (
          <div className="sm:col-span-6">
            <ChipChoice id="erp-users" label={copy.users} options={copy.userOptions} value={users} onChange={setUsers} />
          </div>
        )}
        <div className="sm:col-span-6">
          <label htmlFor="software" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.software}</label>
          <input id="software" name="software" type="text" maxLength={200} placeholder={copy.softwarePlaceholder} className={fieldClass(false)} />
        </div>
        <div className="sm:col-span-6">
          <label htmlFor="extra" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.extra}</label>
          <textarea id="extra" name="extra" rows={3} maxLength={ERP_EXTRA_LENGTH} placeholder={copy.extraPlaceholder} className={fieldClass(false)} />
        </div>
      </div>
      {/* Honeypot: hidden from users, catches bots. */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ConsentField error={errors.consent} />
        <button type="submit" disabled={status === 'submitting'} className="btn btn-onink min-h-[54px] w-full shrink-0 justify-center text-[16px] disabled:opacity-60 sm:w-auto sm:px-8">
          {status === 'submitting' ? t('sending') : copy.submit}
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
