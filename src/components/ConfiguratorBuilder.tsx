'use client';

import { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import { QuoteForm } from '@/components/ErpQuoteForm';
import { IncludedLine, OptionCard, PartQuestions, ProductQuestions } from '@/components/ConfiguratorOptions';
import { CONF_PART_IDS, CONF_START, confChange, confMonthly, confNote, confPrice, needsModels, type ConfChoice } from '@/content/configuratorBuilder';
import { CONFIGURATOR_COPY, type ConfCopy } from '@/content/configuratorCopy';
import { euro } from '@/content/erpBuilder';

/**
 * Price builder on the 3D configurator page, in three steps: the product, what
 * the configurator should do, hosting. Same look as the ERP builder. Every step
 * is in the server HTML, so search engines read all of it.
 */
export function ConfiguratorBuilder({ copy, children }: { copy: ConfCopy; children: React.ReactNode }) {
  const locale = useLocale();
  const [choice, setChoice] = useState<ConfChoice>(CONF_START);
  const [hosting, setHosting] = useState<'yes' | 'no' | ''>('');
  const [step, setStep] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const set = (change: Partial<ConfChoice>) => setChoice((cur) => confChange(cur, change));
  const price = euro(confPrice(choice), locale);
  const monthly = copy.perMonth.replace('{price}', euro(confMonthly(choice), locale));
  const scroll = (el: Element | null | undefined) =>
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

  function goTo(n: number) {
    setStep(n);
    track('configurator_builder_step', { step: n });
    requestAnimationFrame(() => {
      scroll(rootRef.current);
      rootRef.current?.querySelector<HTMLElement>(`[data-conf-step="${n}"] [tabindex="-1"]`)?.focus({ preventScroll: true });
    });
  }

  function openForm() {
    if (!formOpen) track('configurator_builder_form_opened', { step });
    setFormOpen(true);
    requestAnimationFrame(() => {
      scroll(formRef.current);
      formRef.current?.querySelector<HTMLInputElement>('input[name="firstname"]')?.focus({ preventScroll: true });
    });
  }

  const lines = [
    choice.size && copy.sizes[choice.size].name,
    choice.size && `${choice.products} ${choice.products === 1 ? copy.product : copy.products}`,
    choice.families > 1 && `${choice.families} ${copy.families}`,
    ...CONF_PART_IDS.filter((id) => choice.parts.includes(id)).map((id) => (id === 'dealers' ? `${copy.parts.dealers} (${choice.dealers})` : copy.parts[id])),
    choice.languages > 0 && `${copy.languages}: ${choice.languages}`,
    choice.integrations > 0 && `${copy.integrations}: ${choice.integrations}`,
  ].filter(Boolean) as string[];
  const title = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold tracking-[-0.02em] text-navy outline-none';
  const nl = CONFIGURATOR_COPY.nl;

  return (
    <div>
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
              <div className="mb-7 mt-4"><IncludedLine copy={copy} /></div>
              <PartQuestions copy={copy} choice={choice} set={set} />
            </div>
            <div data-conf-step={3} hidden={step !== 3}>
              <h3 tabIndex={-1} className={title}>{copy.hostingTitle}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.hostingText}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <OptionCard on={hosting === 'yes'} name={copy.hostYes.name} text={copy.hostYes.text} foot={monthly} onClick={() => setHosting('yes')} />
                <OptionCard on={hosting === 'no'} name={copy.hostNo.name} text={copy.hostNo.text} foot={copy.noMonthly} onClick={() => setHosting('no')} />
              </div>
            </div>
          </div>

          <div className="rounded-[20px] bg-navy-soft p-[clamp(18px,1.7vw,24px)] text-white lg:sticky lg:top-24 lg:self-start">
            <h3 className="font-display text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-white">{copy.summaryTitle}</h3>
            {choice.size ? (
              <>
                <ul className="mt-4 space-y-2 text-[16px] text-paper/90">
                  {lines.map((l) => (
                    <li key={l} className="flex gap-2.5">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-mint"><path d="M3 8.5l3.5 3.5L13 4.5" /></svg>
                      {l}
                    </li>
                  ))}
                </ul>
                <div className="mt-6" data-conf-price aria-live="polite" aria-atomic="true">
                  <p className="text-[16px] text-paper/85">{copy.priceLabel}</p>
                  <p className="font-display text-[clamp(26px,2.1vw,33px)] font-semibold leading-tight tracking-[-0.02em] text-white">{price}</p>
                  <p className="mt-1 text-[16px] text-paper/85">{copy.priceOnce}</p>
                  {needsModels(choice) && <p className="mt-1 text-[16px] text-paper/85">{copy.priceModels}</p>}
                  {hosting === 'yes' && <p className="mt-1 text-[16px] text-mint">{copy.priceHosting.replace('{price}', euro(confMonthly(choice), locale))}</p>}
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/75">{copy.indicative}</p>
                </div>
                {!sent && (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {step > 1 && (
                      <button type="button" onClick={() => goTo(step - 1)} className="btn btn-ghost !px-3 whitespace-nowrap">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4"><path d="M10 3L5 8l5 5" /></svg>
                        {copy.back}
                      </button>
                    )}
                    <button type="button" onClick={step < 3 ? () => goTo(step + 1) : openForm} className="btn btn-spark !px-4 whitespace-nowrap">
                      {step < 3 ? copy.next : copy.openForm} <span aria-hidden className="btn-arrow" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className="mt-4 text-[17px] leading-relaxed text-paper/85">{copy.start}</p>
            )}
          </div>
        </div>
      </div>

      <div ref={formRef} className="scroll-mt-24">
        {sent ? (
          <div role="status" className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
            <h3 className="h3 text-ok">{copy.okTitle}</h3>
            <p className="mt-2 text-[17px] text-ink-soft">{copy.okText}</p>
          </div>
        ) : formOpen ? (
          <QuoteForm
            copy={{ formTitle: copy.formTitle, formText: copy.formText, software: copy.productField, softwarePlaceholder: copy.productPlaceholder, extra: copy.extra, extraPlaceholder: copy.extraPlaceholder, submit: copy.openForm }}
            interest="3d-configurators"
            onSent={() => {
              setSent(true);
              track('configurator_quote_requested', { size: choice.size, products: choice.products });
            }}
            note={(a) =>
              confNote(choice, {
                product: a.software,
                wishes: a.extra,
                price: `${euro(confPrice(choice), 'nl')} ${nl.priceOnce}${needsModels(choice) ? `, ${nl.priceModels}` : ''}`,
                hosting: hosting === 'yes' ? `${nl.hostYes.name} (${nl.perMonth.replace('{price}', euro(confMonthly(choice), 'nl'))})` : hosting === 'no' ? nl.hostNo.name : undefined,
                language: locale,
              })
            }
          />
        ) : null}
      </div>
    </div>
  );
}
