import type { Hosting, HostingOption } from '@/content/slaOptions';

export function Check({ on }: { on: boolean }) {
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

/** Hosting with one of the two service levels, or hosting it themselves: in the ERP and in the configurator price builder. */
export function HostingStep({ copy, value, missing, monthly, onChange }: {
  copy: { hostingOptions: HostingOption[]; perMonth: string; noMonthly: string };
  value: Hosting | '';
  missing: boolean;
  /** Formatted amounts per SLA level, once the server answered. */
  monthly: { essential?: string; premium?: string };
  onChange: (v: Hosting) => void;
}) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {copy.hostingOptions.map((o) => {
        const on = value === o.id;
        const amount = o.id === 'self' ? undefined : monthly[o.id];
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={`flex flex-col rounded-[20px] border p-[clamp(20px,2vw,30px)] text-left transition-[scale,border-color,background-color] duration-150 active:scale-[0.98] ${o.id === 'self' ? 'sm:col-span-2' : ''} ${on ? 'border-mint-deep bg-hero-wash' : missing ? 'border-danger bg-white hover:border-mint-deep' : 'border-dashed border-[#aeb8ca] bg-white hover:border-mint-deep'}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-[clamp(20px,1.6vw,25px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{o.name}</span>
              <Check on={on} />
            </span>
            <span className="mb-5 mt-3 text-[17px] leading-relaxed text-ink-soft">
              {o.text}
              {o.points?.map((p) => (
                <span key={p} className="mt-2 flex items-start gap-2.5 text-[16px] leading-snug first:mt-4">
                  <svg viewBox="0 0 8 11" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden className="mt-1.5 h-[11px] w-2 shrink-0 text-mint-deep">
                    <path d="M1.5 1.5l4.5 4-4.5 4" />
                  </svg>
                  {p}
                </span>
              ))}
            </span>
            <span className="mt-auto text-[18px] font-semibold text-mint-deep">
              {o.id === 'self' ? copy.noMonthly : amount ? copy.perMonth.replace('{price}', amount) : '\u00a0'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
