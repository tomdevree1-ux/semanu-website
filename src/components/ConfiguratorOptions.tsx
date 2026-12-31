'use client';

import { useBooking } from '@/components/BookingPanel';
import { Check } from '@/components/HostingStep';
import { InfoTip } from '@/components/InfoTip';
import { Reveal } from '@/components/Reveal';
import { CONF_MAX, productAnswered, type ConfChoice } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';

// The questions of the configurator price: used on the configurator page and on
// the configurator card of the ERP builder.

export type SetChoice = (change: Partial<ConfChoice>) => void;

export const HEAD = 'font-display text-[clamp(19px,1.4vw,22px)] font-semibold tracking-[-0.02em] text-navy';

/** Large answer with an explanation. */
export function OptionCard({ on, name, text, foot, onClick }: { on: boolean; name: string; text: string; foot?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex flex-col rounded-[20px] border p-[clamp(18px,1.7vw,26px)] text-left transition-[scale,border-color,background-color] duration-150 active:scale-[0.98] ${on ? 'border-mint-deep bg-hero-wash' : 'border-dashed border-[#aeb8ca] bg-white hover:border-mint-deep'}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="font-display text-[clamp(19px,1.5vw,23px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{name}</span>
        <Check on={on} />
      </span>
      <span className="mt-2.5 text-[17px] leading-relaxed text-ink-soft">{text}</span>
      {foot && <span className="mt-auto pt-5 text-[18px] font-semibold text-mint-deep">{foot}</span>}
    </button>
  );
}

export function Stepper({ copy, label, value, min, max, onChange }: { copy: ConfCopy; label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n) || min));
  const button = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-hero-wash text-mint-deep transition-colors hover:bg-mint disabled:opacity-40';
  const icon = (d: string) => (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="h-4 w-4"><path d={d} /></svg>
  );
  return (
    <span role="group" aria-label={label} className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border border-[var(--line-strong)] bg-white px-1">
      <button type="button" aria-label={copy.less} disabled={value <= min} onClick={() => onChange(clamp(value - 1))} className={button}>{icon('M3 8h10')}</button>
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(clamp(e.target.valueAsNumber))}
        className="w-11 bg-transparent text-center text-[17px] font-semibold text-navy outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button type="button" aria-label={copy.more} disabled={value >= max} onClick={() => onChange(clamp(value + 1))} className={button}>{icon('M8 3v10M3 8h10')}</button>
    </span>
  );
}

/** Short answer with the explanation behind an i. The name is the button and covers the whole card, so the i can be a button of its own. */
function InfoCard({ on, name, text, info, onClick }: { on: boolean; name: string; text: string; info: string; onClick: () => void }) {
  return (
    <div className={`relative flex items-center justify-between gap-3 rounded-[20px] border px-[clamp(18px,1.7vw,26px)] py-[clamp(18px,1.5vw,22px)] transition-[border-color,background-color] duration-150 ${on ? 'border-mint-deep bg-hero-wash' : 'border-dashed border-[#aeb8ca] bg-white hover:border-mint-deep'}`}>
      <span className="flex items-center gap-2">
        <button
          type="button"
          aria-pressed={on}
          onClick={onClick}
          className="text-left font-display text-[clamp(19px,1.5vw,23px)] font-semibold leading-tight tracking-[-0.02em] text-navy outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-mint"
        >
          {name}
        </button>
        <InfoTip label={`${name}: ${info}`} text={text} />
      </span>
      <Check on={on} />
    </div>
  );
}

/** Dimensions, 3D models and the number of product families: each question opens after the one before. */
export function ProductQuestions({ copy, choice, set, first = true }: { copy: ConfCopy; choice: ConfChoice; set: SetChoice; first?: boolean }) {
  const booking = useBooking('configurator_families');
  return (
    <div>
      {first && <h4 className={HEAD}>{copy.sizeTitle}</h4>}
      <div className={`grid gap-4 sm:grid-cols-2 ${first ? 'mt-4' : ''}`}>
        {(['fixed', 'free'] as const).map((s) => (
          <InfoCard info={copy.info} key={s} on={choice.size === s} name={copy.sizes[s].name} text={copy.sizes[s].text} onClick={() => set({ size: s })} />
        ))}
      </div>
      <Reveal open={choice.size === 'fixed'}>
        <h4 className={`mt-8 ${HEAD}`}>{copy.modelsTitle}</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <InfoCard info={copy.info} on={choice.models === 'yes'} name={copy.modelsYes.name} text={copy.modelsYes.text} onClick={() => set({ models: 'yes' })} />
          <InfoCard info={copy.info} on={choice.models === 'no'} name={copy.modelsNo.name} text={copy.modelsNo.text} onClick={() => set({ models: 'no' })} />
        </div>
      </Reveal>
      <Reveal open={productAnswered(choice)}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <h4 className={HEAD}>{copy.familiesLabel}</h4>
          <Stepper copy={copy} label={copy.familiesLabel} value={choice.families} min={1} max={CONF_MAX.families} onChange={(families) => set({ families })} />
        </div>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
          {copy.familiesHelp}{' '}
          <button type="button" onClick={booking.open} className="text-left font-semibold text-mint-deep underline underline-offset-4 hover:text-navy">{copy.familiesCall}</button>
        </p>
      </Reveal>
      {booking.dialog}
    </div>
  );
}
