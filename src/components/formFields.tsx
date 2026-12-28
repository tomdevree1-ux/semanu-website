'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

// Form building blocks shared by the contact form and the ERP builder.

export function fieldClass(hasError: boolean) {
  return [
    'w-full rounded-2xl border bg-mist px-4 py-3 text-[16px] text-ink outline-none transition',
    'placeholder:text-ink-soft/70 focus:bg-white focus:ring-4 focus:ring-navy/10',
    hasError ? 'border-danger' : 'border-transparent focus:border-navy/40',
  ].join(' ');
}

/** Brings the first field with an error into view, with the cursor in it. False when no field on the form has one. */
export function showFirstError(form: HTMLFormElement | null, names: string[]): boolean {
  const field = Array.from(form?.elements ?? []).find((el): el is HTMLInputElement => names.includes((el as HTMLInputElement).name));
  if (!field) return false;
  // After the errors, and the step they are on, are drawn.
  requestAnimationFrame(() => {
    field.focus({ preventScroll: true });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    (field.closest('[data-field]') ?? field).scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  });
  return true;
}

export function FieldError({ msg }: { msg: string }) {
  return <span className="mt-1 block text-xs font-semibold text-danger">{msg}</span>;
}

export function Field({
  label,
  name,
  type = 'text',
  required = false,
  error,
  className = '',
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  className?: string;
}) {
  return (
    <div data-field className={className}>
      <label htmlFor={name} className="mb-1.5 block text-[14px] font-semibold text-navy">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <input id={name} name={name} type={type} aria-invalid={!!error} className={fieldClass(!!error)} />
      {error && <FieldError msg={error} />}
    </div>
  );
}

/** Required privacy consent (checkbox name "consent"). */
export function ConsentField({ error }: { error?: string }) {
  const t = useTranslations('form');
  return (
    <label data-field className="flex items-start gap-3 text-sm text-ink-soft sm:max-w-[60%]">
      <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
        <input
          type="checkbox"
          name="consent"
          className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-[var(--line-strong)] bg-paper transition-colors checked:border-red checked:bg-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red/40"
        />
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100"
        >
          <path d="M3 8.5l3.5 3.5L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>
        {t.rich('consent', {
          link: (chunks) => (
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener"
              className="font-medium text-ink underline underline-offset-2 hover:text-red"
            >
              {chunks}
            </Link>
          ),
        })}{' '}
        <span className="text-red">*</span>
        {error && <FieldError msg={error} />}
      </span>
    </label>
  );
}
