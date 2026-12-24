'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CONTACT_LANGS, contactLeadSchema } from '@/lib/validation';
import { readAttribution } from '@/lib/attribution';
import { track } from '@/lib/analytics';
import { CONTACT_EMAIL } from '@/lib/contact';
import { Turnstile } from '@/components/Turnstile';
import { ErpIcon, ErpMiniSlots, ErpSlots, flyToSlot, hopRow } from '@/components/ErpSystem';
import { ConsentField, Field, fieldClass } from '@/components/formFields';
import { erpNote, erpSuggestion, type ErpBuilderCopy, type ErpModule, type ErpSelection } from '@/content/erpBuilder';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'rateLimited';

const CHIP =
  'inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-left text-[16px] leading-snug transition-colors';
const CHIP_ON = 'border-mint-deep bg-hero-wash text-navy';
const CHIP_OFF = 'border-[var(--line)] bg-white text-ink-soft hover:border-mint-deep';

function Check({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${on ? 'border-mint-deep bg-mint-deep text-white' : 'border-[var(--line-strong)] bg-white text-transparent'}`}
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-3 w-3">
        <path
          d="M3 8.5l3.5 3.5L13 4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={15}
          strokeDashoffset={on ? 0 : 15}
          className="transition-[stroke-dashoffset] delay-100 duration-300"
        />
      </svg>
    </span>
  );
}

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

/**
 * ERP builder: pick modules and ask for a quote.
 * The request goes through /api/leads like the contact form, with interest
 * 'custom-erp', so it lands on the OPS leads board as an ERP lead with the
 * chosen modules in the note. Every module panel is in the server HTML (hidden
 * ones too), so search engines read the full list.
 */
export function ErpBuilder({ copy }: { copy: ErpBuilderCopy }) {
  const t = useTranslations('form');
  const locale = useLocale();
  const modules = copy.phases.flatMap((p) => p.modules);
  const [selection, setSelection] = useState<ErpSelection>({ [copy.initial]: [] });
  const [active, setActive] = useState(copy.initial);
  const [formOpen, setFormOpen] = useState(false);
  const [users, setUsers] = useState('');
  const [make, setMake] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [captchaToken, setCaptchaToken] = useState('');
  // Set when the form opens: the time trap in submit-contact drops anything older than an hour.
  const openedAt = useRef(0);
  const formRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  // Modules on their way to their slot: chosen, but the slot fills on arrival.
  const [flying, setFlying] = useState<string[]>([]);
  const [barOn, setBarOn] = useState(false);
  // Position of the tapped card: on a phone the previous panel closes above it,
  // so the page scrolls along and the card stays under the finger.
  const tapped = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const t = tapped.current;
    tapped.current = null;
    if (!t) return;
    const shift = t.el.getBoundingClientRect().top - t.top;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' });
  }, [active]);
  const chosen = modules.filter((m) => selection[m.id]);
  const suggestion = erpSuggestion(selection, active);
  const filled = (id: string) => !!selection[id] && !flying.includes(id);
  const countText = `${chosen.length} ${chosen.length === 1 ? copy.countOne : copy.count}`;
  const nameOf = (id: string) => modules.find((m) => m.id === id)?.name ?? '';

  // A click on a chosen module that is not open yet only opens it, so nobody
  // switches a module off by accident while looking at its parts.
  function pickModule(id: string) {
    if (selection[id] && active !== id) setActive(id);
    else toggleModule(id);
  }

  function toggleModule(id: string) {
    setActive(id);
    if (!selection[id]) reward(id);
    setSelection((cur) => {
      const next = { ...cur };
      if (next[id]) delete next[id];
      else next[id] = [];
      return next;
    });
  }

  // Adding a module pays off visibly: its block flies to the slot and a
  // finished phase hops. Removing one stays quiet.
  function reward(id: string) {
    const root = rootRef.current;
    if (!root) return;
    setFlying((cur) => [...cur, id]);
    const phase = copy.phases.find((p) => p.modules.some((m) => m.id === id));
    const completes = !!phase?.modules.every((m) => m.id === id || selection[m.id]);
    flyToSlot(root, id, () => {
      setFlying((cur) => cur.filter((x) => x !== id));
      if (completes) hopRow(root, id);
    });
  }

  // The bar shows while the module list is on screen and the summary card is
  // not; the WhatsApp button moves up by the same height (--bottom-bar).
  useEffect(() => {
    const list = rootRef.current?.querySelector('[data-erp-list]');
    const summary = summaryRef.current;
    if (!list || !summary) return;
    let listIn = false;
    let summaryIn = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === list) listIn = e.isIntersecting;
          else summaryIn = e.intersectionRatio >= 0.55;
        }
        setBarOn(listIn && !summaryIn);
      },
      { threshold: [0, 0.55], rootMargin: '-80px 0px 0px 0px' },
    );
    io.observe(list);
    io.observe(summary);
    return () => io.disconnect();
  }, []);
  const showBar = barOn && status !== 'success';
  useEffect(() => {
    document.documentElement.style.setProperty('--bottom-bar', showBar ? '76px' : '0px');
    return () => {
      document.documentElement.style.removeProperty('--bottom-bar');
    };
  }, [showBar]);

  // Picking a part of a module that is off switches the module on.
  function togglePart(id: string, part: string) {
    if (!selection[id]) reward(id);
    setSelection((cur) => {
      const parts = cur[id] ?? [];
      return { ...cur, [id]: parts.includes(part) ? parts.filter((p) => p !== part) : [...parts, part] };
    });
  }

  function openForm() {
    if (!formOpen) {
      openedAt.current = Date.now();
      setFormOpen(true);
      track('erp_builder_form_opened', { modules: chosen.length });
    }
    requestAnimationFrame(() => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formRef.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      formRef.current?.querySelector<HTMLInputElement>('input[name="firstname"]')?.focus({ preventScroll: true });
    });
  }

  function messageFor(code: string) {
    if (code === 'email') return t('errEmail');
    if (code === 'invalid') return t('errPhone');
    if (code === 'consent_required') return t('errConsent');
    return t('errRequired');
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    if (!chosen.length) {
      setErrors({ modules: copy.needModule });
      return;
    }
    const data = new FormData(e.currentTarget);
    const text = (name: string) => String(data.get(name) ?? '');
    const parsed = contactLeadSchema.safeParse({
      formType: 'contact',
      firstname: text('firstname'),
      lastname: text('lastname'),
      company: text('company'),
      phone: text('phone'),
      email: text('email'),
      message: erpNote(copy, selection, { users, make, software: text('software'), extra: text('extra') }),
      lang: (CONTACT_LANGS as readonly string[]).includes(locale) ? locale : 'en',
      interests: ['custom-erp'],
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
      track('erp_quote_requested', { modules: chosen.length });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const panel = (m: ErpModule) => (
    <>
      <h3 className="hidden font-display text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-navy lg:block">{m.name}</h3>
      <p className="text-[17px] leading-relaxed text-ink-soft lg:mt-2">{m.text}</p>
      <p className="mt-4 text-[16px] font-semibold text-navy lg:mt-5">{copy.panelHint}</p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {m.parts.map((part) => {
          const on = !!selection[m.id]?.includes(part);
          return (
            <button
              key={part}
              type="button"
              aria-pressed={on}
              onClick={() => togglePart(m.id, part)}
              className={`${CHIP} ${on ? CHIP_ON : CHIP_OFF}`}
            >
              {part}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-[16px] font-semibold text-mint-deep">{copy.customPart}</p>
      <button
        type="button"
        onClick={() => toggleModule(m.id)}
        className="mt-3 min-h-[44px] text-[16px] font-semibold text-navy underline underline-offset-4"
      >
        {selection[m.id] ? copy.removeModule : copy.addModule}
      </button>
    </>
  );

  return (
    <div ref={rootRef} className="mt-[clamp(24px,2.6vw,40px)]">
      {/* 1. Modules, in the order an order runs through the company */}
      <div data-erp-list className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {copy.phases.map((phase) => (
          <div key={phase.title} role="group" aria-label={phase.title}>
            <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-navy">{phase.title}</h3>
            <div className="mt-4 space-y-3">
              {phase.modules.map((m) => {
                const on = !!selection[m.id];
                return (
                  <div key={m.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={(e) => {
                        // The green spreads from the finger or pointer (centre left for the keyboard).
                        const r = e.currentTarget.getBoundingClientRect();
                        const pointer = e.detail > 0;
                        e.currentTarget.style.setProperty('--x', `${pointer ? e.clientX - r.left : 28}px`);
                        e.currentTarget.style.setProperty('--y', `${pointer ? e.clientY - r.top : r.height / 2}px`);
                        tapped.current = { el: e.currentTarget, top: r.top };
                        pickModule(m.id);
                      }}
                      className={`relative isolate flex min-h-[60px] w-full items-center gap-3 overflow-hidden rounded-[16px] border bg-white px-4 py-3 text-left text-[17px] font-semibold text-navy transition-[scale,border-color] duration-150 active:scale-[0.97] ${on ? 'border-mint-deep' : 'border-[var(--line)] hover:border-mint-deep'} ${active === m.id ? 'ring-2 ring-mint-deep' : ''}`}
                    >
                      <span
                        aria-hidden
                        className={`absolute left-[var(--x,28px)] top-[var(--y,50%)] -z-10 -ml-5 -mt-5 h-10 w-10 rounded-full bg-hero-wash transition-[scale] ease-out ${on ? 'scale-[36] duration-500' : 'scale-0 duration-200'}`}
                      />
                      <ErpIcon id={m.id} className={`h-7 w-7 shrink-0 transition-colors ${on ? 'text-mint-deep' : 'text-navy'}`} />
                      <span className="min-w-0 flex-1">{m.name}</span>
                      <Check on={on} />
                    </button>
                    {/* Below lg the parts open right under the module */}
                    {active === m.id && (
                      <div className="mt-3 rounded-[16px] border border-[var(--line)] bg-white p-5 lg:hidden">{panel(m)}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* 2. Parts of the module last clicked */}
        <div className="rounded-[24px] border border-[var(--line)] bg-white p-[clamp(20px,2.2vw,32px)] max-lg:hidden lg:col-span-7">
          {modules.map((m) => (
            <div key={m.id} hidden={m.id !== active}>
              {panel(m)}
            </div>
          ))}
        </div>

        {/* 3. Summary with the quote button */}
        <div ref={summaryRef} className="rounded-[24px] bg-navy p-[clamp(20px,2.2vw,32px)] text-white lg:col-span-5 lg:self-start">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-white">{copy.summaryTitle}</h3>
            <p className="text-[17px] text-mint" aria-live="polite" aria-atomic="true">{countText}</p>
          </div>
          <div className="mt-5">
            <ErpSlots phases={copy.phases} filled={filled} />
          </div>
          {suggestion && (
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[16px] text-paper/85">
              {copy.suggest.replace('{module}', nameOf(suggestion.from))}
              <button type="button" onClick={() => toggleModule(suggestion.to)} className={`${CHIP} ${CHIP_OFF} font-semibold text-navy`}>
                <span aria-hidden>+</span> {nameOf(suggestion.to)}
              </button>
            </p>
          )}
          {status !== 'success' && (
            <button type="button" onClick={openForm} aria-expanded={formOpen} className="btn btn-spark mt-6">
              {copy.openForm} <span aria-hidden className="btn-arrow" />
            </button>
          )}
          <p className="mt-4 text-[16px] leading-relaxed text-paper/85">{copy.priceNote}</p>
        </div>

        {/* 4. What every module can have */}
        <div className="pt-2 lg:col-span-12">
          <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-navy">{copy.baseTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-[17px] text-ink-soft">
            {copy.base.map((b) => (
              <li key={b} className="flex items-center gap-2.5">
                <Check on /> {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 5. Quote request */}
      <div ref={formRef} className="scroll-mt-24">
        {status === 'success' ? (
          <div role="status" className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
            <h3 className="h3 text-ok">{copy.okTitle}</h3>
            <p className="mt-2 text-[17px] text-ink-soft">{copy.okText}</p>
          </div>
        ) : formOpen ? (
          <form noValidate onSubmit={onSubmit} className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(20px,2.4vw,36px)]">
            <h3 className="font-display text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.02em] text-navy">{copy.formTitle}</h3>
            <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">{copy.formText}</p>
            <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <Field label={t('firstname')} name="firstname" required error={errors.firstname} />
              <Field label={t('lastname')} name="lastname" required error={errors.lastname} />
              <Field label={t('company')} name="company" required error={errors.company} />
              <Field label={t('phone')} name="phone" type="tel" required error={errors.phone} />
              <Field label={t('email')} name="email" type="email" required error={errors.email} className="sm:col-span-2" />
              <ChipChoice id="erp-users" label={copy.users} options={copy.userOptions} value={users} onChange={setUsers} />
              <ChipChoice id="erp-make" label={copy.make} options={copy.makeOptions} value={make} onChange={setMake} />
              <div className="sm:col-span-2">
                <label htmlFor="software" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.software}</label>
                <input id="software" name="software" type="text" maxLength={200} placeholder={copy.softwarePlaceholder} className={fieldClass(false)} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="extra" className="mb-1.5 block text-[14px] font-semibold text-navy">{copy.extra}</label>
                <textarea id="extra" name="extra" rows={3} maxLength={1500} placeholder={copy.extraPlaceholder} className={fieldClass(false)} />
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
        ) : null}
      </div>

      {/* 6. Bar that keeps the slots and the quote button in view */}
      <div
        inert={!showBar}
        className={`fixed inset-x-0 bottom-0 z-[45] bg-navy pb-[env(safe-area-inset-bottom)] text-white transition-[translate,visibility] duration-300 ease-out print:hidden ${showBar ? 'visible translate-y-0' : 'invisible translate-y-full'}`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <ErpMiniSlots phases={copy.phases} filled={filled} />
            <span className="hidden text-[16px] text-mint md:inline">{countText}</span>
          </div>
          <button type="button" onClick={openForm} className="btn btn-spark shrink-0">
            {copy.openFormShort}
          </button>
        </div>
      </div>
    </div>
  );
}
