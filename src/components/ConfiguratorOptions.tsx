'use client';

import { CHIP, CHIP_ON, Check } from '@/components/ErpSteps';
import { CONF_MAX, CONF_NOT_IN_ERP, CONF_PARTS, CONF_PART_IDS, type ConfChoice, type ConfGroup, type ConfPart } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';

// The questions of the configurator price: used on the configurator page and on
// the configurator card of the ERP builder.

export type SetChoice = (change: Partial<ConfChoice>) => void;

const HEAD = 'font-display text-[clamp(19px,1.4vw,22px)] font-semibold tracking-[-0.02em] text-navy';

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

function Stepper({ copy, label, value, min, max, onChange }: { copy: ConfCopy; label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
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

/** Dimensions, 3D models and the number of models. */
export function ProductQuestions({ copy, choice, set, first = true }: { copy: ConfCopy; choice: ConfChoice; set: SetChoice; first?: boolean }) {
  return (
    <div>
      {first && <h4 className={HEAD}>{copy.sizeTitle}</h4>}
      <div className={`grid gap-4 sm:grid-cols-2 ${first ? 'mt-4' : ''}`}>
        {(['fixed', 'free'] as const).map((s) => (
          <OptionCard key={s} on={choice.size === s} name={copy.sizes[s].name} text={copy.sizes[s].text} onClick={() => set({ size: s })} />
        ))}
      </div>
      <div hidden={choice.size !== 'fixed'}>
        <h4 className={`mt-8 ${HEAD}`}>{copy.modelsTitle}</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <OptionCard on={choice.models === 'yes'} name={copy.modelsYes.name} text={copy.modelsYes.text} onClick={() => set({ models: 'yes' })} />
          <OptionCard on={choice.models === 'no'} name={copy.modelsNo.name} text={copy.modelsNo.text} onClick={() => set({ models: 'no' })} />
        </div>
      </div>
      <p hidden={choice.size !== 'free'} className="mt-5 max-w-[70ch] text-[17px] leading-relaxed text-ink-soft">{copy.modelsFree}</p>
      <div hidden={!choice.size}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <h4 className={HEAD}>{copy.familiesLabel}</h4>
          <Stepper copy={copy} label={copy.familiesLabel} value={choice.families} min={1} max={CONF_MAX.families} onChange={(families) => set({ families })} />
        </div>
        <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.familiesHint}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <h4 className={HEAD}>{copy.productsLabel}</h4>
          <Stepper copy={copy} label={copy.productsLabel} value={choice.products} min={1} max={CONF_MAX.products} onChange={(products) => set({ products })} />
        </div>
        <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.productsHint}</p>
      </div>
    </div>
  );
}

/** Documents, plans, sales and management. */
export function PartQuestions({ copy, choice, set, inErp = false }: { copy: ConfCopy; choice: ConfChoice; set: SetChoice; inErp?: boolean }) {
  const toggle = (id: ConfPart) => set({ parts: choice.parts.includes(id) ? choice.parts.filter((p) => p !== id) : [...choice.parts, id] });
  const ids = CONF_PART_IDS.filter((id) => !inErp || !CONF_NOT_IN_ERP.includes(id));
  const row = 'flex items-center gap-4 text-[17px] leading-snug text-navy';
  return (
    <div className="space-y-7">
      {(['documents', 'plans', 'sales'] as ConfGroup[]).map((group) => (
        <div key={group} role="group" aria-label={copy.groups[group]}>
          <h4 className={HEAD}>{copy.groups[group]}</h4>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {ids.filter((id) => CONF_PARTS[id].group === group).map((id) => {
              const on = choice.parts.includes(id);
              return (
                <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)} className={`${CHIP} ${on ? CHIP_ON : 'border-dashed border-[#aeb8ca] bg-[#f4f6fa] text-ink-soft hover:border-mint-deep hover:bg-white'}`}>
                  {copy.parts[id]}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-3.5 w-3.5 shrink-0 text-mint-deep">
                    <path d={on ? 'M3 8.5l3.5 3.5L13 4.5' : 'M8 3v10M3 8h10'} />
                  </svg>
                </button>
              );
            })}
          </div>
          {group === 'sales' && (
            <div className="mt-5 grid gap-3">
              {!inErp && choice.parts.includes('dealers') && (
                <div className={row}>
                  <Stepper copy={copy} label={copy.dealersLabel} value={choice.dealers} min={1} max={CONF_MAX.dealers} onChange={(dealers) => set({ dealers })} /> {copy.dealersLabel}
                </div>
              )}
              <div className={row}>
                <Stepper copy={copy} label={copy.languages} value={choice.languages} min={0} max={CONF_MAX.languages} onChange={(languages) => set({ languages })} /> {copy.languages}
              </div>
              {!inErp && (
                <div className={row}>
                  <Stepper copy={copy} label={copy.integrations} value={choice.integrations} min={0} max={CONF_MAX.integrations} onChange={(integrations) => set({ integrations })} /> {copy.integrations}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function IncludedLine({ copy }: { copy: ConfCopy }) {
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px] text-navy">
      <span className="font-semibold">{copy.included}:</span>
      {copy.includedItems.map((x) => (
        <span key={x} className="flex items-center gap-2"><Check on /> {x}</span>
      ))}
    </p>
  );
}
