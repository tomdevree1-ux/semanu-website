'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { OptionCard, ProductQuestions, type SetChoice } from '@/components/ConfiguratorOptions';
import { Reveal } from '@/components/Reveal';
import { TrashIcon } from '@/components/ErpSystem';
import { PartQuestions } from '@/components/ConfiguratorParts';
import { StepButtons } from '@/components/StepButtons';
import { confLines, needsModels, productAnswered, type ConfChoice, type ConfLine } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';
import { useCalcLog } from '@/components/useCalcMeasure';
import { useEstimate } from '@/components/useEstimate';
import { confRequest } from '@/lib/pricing/request';

export type ConfHosting = 'yes' | 'no' | '';

/**
 * The questions and the price of a 3D configurator: the product, what it should do
 * and hosting. The configurator page and the ERP builder both use this one component,
 * so a configurator costs the same in both. The ERP asks about hosting itself and
 * leaves out `onHosting`. Every step is in the server HTML, for search engines.
 */
export function ConfiguratorWizard({ copy, choice, set, inErp = false, hosting = '', onHosting, finishLabel, onFinish, finished = false, problem, onStep, onBand, children }: {
  copy: ConfCopy;
  choice: ConfChoice;
  set: SetChoice;
  /** Without the parts an ERP already has. */
  inErp?: boolean;
  hosting?: ConfHosting;
  onHosting?: (v: ConfHosting) => void;
  finishLabel: string;
  onFinish: (step: number) => void;
  /** Hides the buttons, once the request is sent. */
  finished?: boolean;
  problem?: string;
  /** For the statistics: the step on screen and the range of the price. */
  onStep?: (name: string) => void;
  onBand?: (band: string | undefined) => void;
  /** The title. */
  children: React.ReactNode;
}) {
  const [step, setStep] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const { price, busy } = useEstimate(confRequest(choice));
  const monthly = price ? copy.perMonth.replace('{price}', price.monthly) : '\u00a0';
  const last = onHosting ? 3 : 2;
  const log = useCalcLog();
  const stepName = (n: number) => (inErp ? 'configurator_' : '') + ['product', 'parts', 'hosting'][n - 1];
  const band = price?.band;
  useEffect(() => onBand?.(band), [band, onBand]);
  const lines = confLines(choice, copy);
  const title = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold tracking-[-0.02em] text-navy outline-none';

  function goTo(n: number) {
    setStep(n);
    onStep?.(stepName(n));
    log(n > step ? 'step' : 'back', { step: stepName(n) });
    track('configurator_builder_step', { step: n });
    requestAnimationFrame(() => {
      rootRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      rootRef.current?.querySelector<HTMLElement>(`[data-conf-step="${n}"] [tabindex="-1"]`)?.focus({ preventScroll: true });
    });
  }

  /** Takes a line out of the summary; the focus stays in the list. */
  function removeLine(line: ConfLine, index: number) {
    set(line.without);
    if (line.without.size === '') {
      goTo(1);
      return;
    }
    requestAnimationFrame(() => {
      const bins = rootRef.current?.querySelectorAll<HTMLElement>('[data-conf-remove]');
      bins?.[Math.min(index, bins.length - 1)]?.focus({ preventScroll: true });
    });
  }

  return (
    <div ref={rootRef} className="scroll-mt-24 rounded-[24px] bg-navy p-[clamp(12px,1.75vw,28px)] pt-[clamp(20px,2.2vw,34px)]">
      <div className="px-2">{children}</div>
      <div className="mt-[clamp(18px,2vw,30px)] grid gap-5 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-[20px] bg-paper p-[clamp(16px,2vw,32px)]">
          <div data-conf-step={1} hidden={step !== 1}>
            <h3 tabIndex={-1} className={title}>{copy.sizeTitle}</h3>
            <div className="mt-5"><ProductQuestions copy={copy} choice={choice} set={set} first={false} /></div>
          </div>
          <div data-conf-step={2} hidden={step !== 2}>
            <h3 tabIndex={-1} className={title}>{copy.partsTitle}</h3>
            <div className="mt-6"><PartQuestions copy={copy} choice={choice} set={set} inErp={inErp} /></div>
          </div>
          {onHosting && <div data-conf-step={3} hidden={step !== 3}>
            <h3 tabIndex={-1} className={title}>{copy.hostingTitle}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.hostingText}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <OptionCard on={hosting === 'yes'} name={copy.hostYes.name} text={copy.hostYes.text} foot={monthly} onClick={() => onHosting('yes')} />
              <OptionCard on={hosting === 'no'} name={copy.hostNo.name} text={copy.hostNo.text} foot={copy.noMonthly} onClick={() => onHosting('no')} />
            </div>
          </div>}
        </div>

        <div className={`rounded-[20px] bg-navy-soft p-[clamp(18px,1.7vw,24px)] text-white lg:sticky lg:self-start ${inErp ? 'lg:top-5' : 'lg:top-24'}`}>
          <h3 className="font-display leading-tight text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-white">{copy.summaryTitle}</h3>
          {choice.size ? (
            <>
              {/* A long list scrolls, so the price and the buttons stay in view */}
              <ul className="mt-4 space-y-2 text-[16px] text-paper/90 lg:max-h-[max(180px,calc(100dvh-460px))] lg:overflow-y-auto lg:overscroll-contain lg:pr-2">
                {lines.map((l, i) => (
                  <li key={l.text} className="flex gap-2.5">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-mint"><path d="M3 8.5l3.5 3.5L13 4.5" /></svg>
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{l.text}</span>
                    {!finished && (
                      <button type="button" data-conf-remove aria-label={`${copy.otherRemove}: ${l.text}`} title={copy.otherRemove} onClick={() => removeLine(l, i)} className="-my-2 -mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-paper/70 transition-colors hover:bg-white/10 hover:text-white">
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              <div className={`mt-6 min-h-[68px] transition-opacity ${busy ? 'opacity-60' : ''}`} data-conf-price aria-live="polite" aria-atomic="true" aria-busy={busy}>
                <p className="text-[16px] text-paper/85">{copy.priceLabel}</p>
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className="font-display text-[clamp(26px,2.1vw,33px)] font-semibold leading-tight tracking-[-0.02em] text-white">{price?.once ?? '...'}</span>
                  {price && <span className="text-[16px] text-paper/85">{copy.priceVat}</span>}
                </p>
                {needsModels(choice) && <p className="mt-1 text-[16px] text-paper/85">{copy.priceModels}</p>}
                {price && hosting === 'yes' && <p className="mt-1 text-[16px] text-mint">{copy.priceHosting.replace('{price}', price.monthly)}</p>}
              </div>
            </>
          ) : (
            <p className="mt-4 text-[17px] leading-relaxed text-paper/85">{copy.start}</p>
          )}
          {/* On a navy card: a light red reads, the form red does not */}
          {problem && <p role="alert" className="mt-4 text-[16px] font-semibold text-[#ffb4ab]">{problem}</p>}
          {finished && <p className="mt-5 text-[16px] leading-relaxed text-paper/85"><strong className="block text-[17px] font-semibold text-mint">{copy.okTitle}</strong> {copy.okText}</p>}
          <Reveal open={productAnswered(choice) && !finished}>
            <StepButtons back={step > 1 ? () => goTo(step - 1) : undefined} backLabel={copy.back} next={step < last ? () => goTo(step + 1) : () => onFinish(step)} nextLabel={step < last ? copy.next : finishLabel} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
