'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import { ErpQuoteForm } from '@/components/ErpQuoteForm';
import { CHIP, CHIP_OFF, Check, HostingStep, ModuleCard, PartsStep, Stepper } from '@/components/ErpSteps';
import { ErpMiniSlots, ErpSlots, flyToSlot, hopRow } from '@/components/ErpSystem';
import {
  ERP_HOSTING_MONTHLY,
  erpNote,
  erpPrice,
  erpSuggestion,
  euro,
  type ErpBuilderCopy,
  type ErpHosting,
  type ErpSelection,
} from '@/content/erpBuilder';

/** How long a card says "Added" before the module name is back. */
const ADDED_MS = 1000;

/**
 * ERP builder in three steps: modules, their parts, hosting. The summary shows
 * the system and an indicative price that sharpens along the way; the quote
 * form can be opened from any step. All steps are in the server HTML (hidden
 * ones too), so search engines read the full list.
 */
export function ErpBuilder({ copy }: { copy: ErpBuilderCopy }) {
  const locale = useLocale();
  const modules = copy.phases.flatMap((p) => p.modules);
  const [selection, setSelection] = useState<ErpSelection>({});
  const [hosting, setHosting] = useState<ErpHosting | ''>('');
  const [wanted, setWanted] = useState(1);
  const [last, setLast] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  // Modules on their way to their slot: chosen, but the slot fills on arrival.
  const [flying, setFlying] = useState<string[]>([]);
  // Modules that show "Added" for a moment in place of their name.
  const [added, setAdded] = useState<string[]>([]);
  const addedTimers = useRef(new Map<string, number>());
  const [doomed, setDoomed] = useState<string | null>(null);
  const aimTimer = useRef(0);
  const armed = useRef('');
  // Just added and the pointer has not left the card: no bin yet.
  const [fresh, setFresh] = useState('');
  const [reached, setReached] = useState(false);
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    const timers = addedTimers.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(aimTimer.current);
    };
  }, []);

  const chosen = modules.filter((m) => selection[m.id]);
  // Without modules there is nothing to detail: back to the first step.
  const step = chosen.length ? wanted : 1;
  const suggestion = erpSuggestion(selection, last);
  const filled = (id: string) => !!selection[id] && !flying.includes(id);
  const countText = `${chosen.length} ${chosen.length === 1 ? copy.countOne : copy.count}`;
  const nameOf = (id: string) => modules.find((m) => m.id === id)?.name ?? '';
  const amount = (n: number) => euro(n, locale);
  const price = erpPrice(copy.phases, selection);
  const priceText = price ? copy.priceRange.replace('{low}', amount(price.low)).replace('{high}', amount(price.high)) : '';
  const hostingName = copy.hostingOptions.find((o) => o.id === hosting)?.name;
  const hostingText =
    hosting === 'semanu' ? `${hostingName} (${copy.perMonth.replace('{price}', amount(ERP_HOSTING_MONTHLY))})` : hostingName;

  function pickModule(id: string, pointer: boolean) {
    if (added.includes(id)) return; // second half of a double click
    if (selection[id]) {
      removeModule(id);
      return;
    }
    if (pointer && window.matchMedia('(hover: hover)').matches) setFresh(id);
    addModule(id);
  }

  function addModule(id: string) {
    setLast(id);
    reward(id);
    setSelection((cur) => ({ ...cur, [id]: cur[id] ?? [] }));
  }

  function removeModule(id: string) {
    hideAdded(id);
    aim(null);
    setSelection((cur) => {
      const next = { ...cur };
      delete next[id];
      return next;
    });
  }

  // The module the bin points at: its card and its slot both turn red.
  function aim(id: string | null) {
    window.clearTimeout(aimTimer.current);
    setDoomed(id);
  }

  // A slot has no room for a bin of its own. A mouse shows it on hover; on a
  // touch screen the first tap shows it and the second one removes.
  function tapSlot(id: string) {
    if (window.matchMedia('(hover: none)').matches && armed.current !== id) {
      armed.current = id;
      aim(id);
      aimTimer.current = window.setTimeout(() => {
        armed.current = '';
        setDoomed(null);
      }, 2500);
      return;
    }
    armed.current = '';
    removeModule(id);
  }

  function hideAdded(id: string) {
    window.clearTimeout(addedTimers.current.get(id));
    addedTimers.current.delete(id);
    setAdded((cur) => cur.filter((x) => x !== id));
  }

  function showAdded(id: string) {
    hideAdded(id);
    setAdded((cur) => [...cur, id]);
    addedTimers.current.set(id, window.setTimeout(() => hideAdded(id), ADDED_MS));
  }

  // Adding a module pays off visibly: the card says so, its block flies to the slot and a
  // finished phase hops. Removing one stays quiet.
  function reward(id: string) {
    showAdded(id);
    const root = rootRef.current;
    if (!root) return;
    setFlying((cur) => [...cur, id]);
    const phase = copy.phases.find((p) => p.modules.some((m) => m.id === id));
    const completes = !!phase?.modules.every((m) => m.id === id || selection[m.id]);
    const fly = () =>
      flyToSlot(root, id, () => {
        setFlying((cur) => cur.filter((x) => x !== id));
        if (completes) hopRow(root, id);
      });
    // On a phone the first block waits for the bar it lands in to slide up.
    const barFirst = !chosen.length && !window.matchMedia('(min-width: 64rem)').matches;
    if (barFirst) window.setTimeout(fly, 460);
    else fly();
  }

  // The bar slides up with the first module and stays until the visitor scrolls
  // back above the builder title. Only the open form hides it, so it never
  // covers the send button. The WhatsApp button moves up along (--bottom-bar).
  useEffect(() => {
    const root = rootRef.current;
    const form = formRef.current;
    if (!root || !form) return;
    const title = root.closest('section')?.querySelector('h2') ?? root;
    // The huge top margin counts everything above the screen as "in view".
    const passed = new IntersectionObserver(([e]) => setReached(e.isIntersecting), { rootMargin: '100000px 0px 0px 0px' });
    const atForm = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { rootMargin: '0px 0px -25% 0px' });
    passed.observe(title);
    atForm.observe(form);
    return () => {
      passed.disconnect();
      atForm.disconnect();
    };
  }, []);
  const showBar = reached && chosen.length > 0 && !(formOpen && formInView) && !sent;
  useEffect(() => {
    document.documentElement.style.setProperty('--bottom-bar', showBar ? '76px' : '0px');
    // Room under the footer, so the bar does not cover its last line.
    document.body.style.paddingBottom = showBar ? '76px' : '';
    document.documentElement.toggleAttribute('data-bottom-bar', showBar);
    return () => {
      document.documentElement.style.removeProperty('--bottom-bar');
      document.body.style.paddingBottom = '';
      document.documentElement.removeAttribute('data-bottom-bar');
    };
  }, [showBar]);

  function togglePart(id: string, part: string) {
    setSelection((cur) => {
      const parts = cur[id] ?? [];
      return { ...cur, [id]: parts.includes(part) ? parts.filter((p) => p !== part) : [...parts, part] };
    });
  }

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(n: number) {
    if (n > 1 && !chosen.length) return;
    setWanted(n);
    if (n !== step) track('erp_builder_step', { step: n, modules: chosen.length });
    requestAnimationFrame(() => {
      rootRef.current?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      rootRef.current?.querySelector<HTMLElement>(`[data-erp-step="${n}"] [tabindex="-1"]`)?.focus({ preventScroll: true });
    });
  }

  function openForm() {
    if (!formOpen) {
      setFormOpen(true);
      track('erp_builder_form_opened', { modules: chosen.length, step });
    }
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      formRef.current?.querySelector<HTMLInputElement>('input[name="firstname"]')?.focus({ preventScroll: true });
    });
  }

  const forward = step < 3 ? () => goTo(step + 1) : openForm;
  const forwardLabel = step < 3 ? copy.next : copy.openForm;
  const title = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold tracking-[-0.02em] text-navy outline-none';
  const back = (
    <button type="button" onClick={() => goTo(step - 1)} className="mt-6 min-h-[44px] text-[17px] font-semibold text-navy underline underline-offset-4">
      {copy.back}
    </button>
  );

  return (
    <div ref={rootRef} className="mt-[clamp(24px,2.6vw,40px)] scroll-mt-28">
      <Stepper labels={copy.steps} step={step} reachable={chosen.length > 0} onGo={goTo} />

      <div className="mt-[clamp(24px,2.2vw,36px)] grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          {/* Step 1. Modules, in the order an order runs through the company */}
          <div data-erp-step={1} hidden={step !== 1}>
            <div data-erp-list tabIndex={-1} className="grid gap-x-3 gap-y-8 outline-none max-lg:gap-x-6 sm:grid-cols-2 min-[85rem]:grid-cols-4">
              {copy.phases.map((phase) => (
                <div key={phase.title} role="group" aria-label={phase.title}>
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-navy">{phase.title}</h3>
                  <div className="mt-4 space-y-3">
                    {phase.modules.map((m) => (
                      <ModuleCard
                        key={m.id}
                        copy={copy}
                        module={m}
                        on={!!selection[m.id]}
                        red={doomed === m.id}
                        added={added.includes(m.id)}
                        bin={fresh !== m.id && !added.includes(m.id)}
                        onPick={(pointer) => pickModule(m.id, pointer)}
                        onAim={aim}
                        onLeave={() => setFresh((cur) => (cur === m.id ? '' : cur))}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2. Parts per chosen module */}
          <div data-erp-step={2} hidden={step !== 2}>
            <h3 tabIndex={-1} className={title}>{copy.partsTitle}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.partsText}</p>
            <PartsStep copy={copy} modules={modules} selection={selection} onToggle={togglePart} />
            {back}
          </div>

          {/* Step 3. Hosting and SLA */}
          <div data-erp-step={3} hidden={step !== 3}>
            <h3 tabIndex={-1} className={title}>{copy.hostingTitle}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.hostingText}</p>
            <HostingStep copy={copy} value={hosting} amount={amount} onChange={setHosting} />
            {back}
          </div>
        </div>

        {/* Summary: the system, the indicative price and the way forward */}
        <div className="rounded-[24px] bg-navy p-[clamp(20px,1.8vw,26px)] text-white lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-white">{copy.summaryTitle}</h3>
            <p className="text-[17px] text-mint" aria-live="polite" aria-atomic="true">{countText}</p>
          </div>
          <div className="mt-4">
            <ErpSlots phases={copy.phases} filled={filled} doomed={doomed} label={copy.removeLabel} onAim={aim} onRemove={tapSlot} />
          </div>
          {step === 1 && suggestion && (
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[16px] text-paper/85">
              {copy.suggest.replace('{module}', nameOf(suggestion.from))}
              <button type="button" onClick={() => addModule(suggestion.to)} className={`${CHIP} ${CHIP_OFF} font-semibold text-navy`}>
                <span aria-hidden>+</span> {nameOf(suggestion.to)}
              </button>
            </p>
          )}
          {price ? (
            <div className="mt-4 border-t border-white/15 pt-4" data-erp-price>
              <p className="text-[16px] text-paper/85">{copy.priceLabel}</p>
              <p className="font-display text-[clamp(24px,1.9vw,29px)] font-semibold leading-tight tracking-[-0.02em] text-white">{priceText}</p>
              <p className="mt-1 text-[16px] text-paper/85">{copy.priceOnce}</p>
              {hosting === 'semanu' && <p className="mt-1 text-[16px] text-mint">{copy.priceHosting.replace('{price}', amount(ERP_HOSTING_MONTHLY))}</p>}
            </div>
          ) : (
            <p className="mt-4 text-[16px] leading-relaxed text-paper/85">{copy.priceNote}</p>
          )}
          {price && !sent && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" onClick={forward} className="btn btn-spark">
                {forwardLabel} <span aria-hidden className="btn-arrow" />
              </button>
              {step < 3 && (
                <button type="button" onClick={openForm} className="min-h-[44px] text-left text-[16px] text-paper/85 underline underline-offset-4 hover:text-white">
                  {copy.skipToForm}
                </button>
              )}
            </div>
          )}
          {price && <p className="mt-3 text-[15px] leading-relaxed text-paper/75">{copy.priceDisclaimer}</p>}
        </div>
      </div>

      {/* Quote request */}
      <div ref={formRef} className="scroll-mt-24">
        {sent ? (
          <div role="status" className="mt-6 rounded-[24px] border border-[var(--line)] bg-white p-[clamp(24px,2.4vw,36px)]">
            <h3 className="h3 text-ok">{copy.okTitle}</h3>
            <p className="mt-2 text-[17px] text-ink-soft">{copy.okText}</p>
          </div>
        ) : formOpen ? (
          <ErpQuoteForm
            copy={copy}
            count={chosen.length}
            note={(answers) => erpNote(copy, selection, { ...answers, hosting: hostingText, price: priceText && `${priceText} ${copy.priceOnce}` })}
            onSent={() => setSent(true)}
          />
        ) : null}
      </div>

      {/* What every module can have */}
      <div className="mt-10">
        <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-navy">{copy.baseTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-[17px] text-ink-soft">
          {copy.base.map((b) => (
            <li key={b} className="flex items-center gap-2.5">
              <Check on /> {b}
            </li>
          ))}
        </ul>
      </div>

      {/* Bar that keeps the slots, the price and the next step in view */}
      <div
        inert={!showBar}
        className={`fixed inset-x-0 bottom-0 z-[45] bg-navy pb-[env(safe-area-inset-bottom)] text-white transition-[translate,visibility] duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none print:hidden ${showBar ? 'visible translate-y-0' : 'invisible translate-y-full'}`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-row md:items-center md:gap-5">
            <ErpMiniSlots phases={copy.phases} filled={filled} />
            <span className="whitespace-nowrap text-[14px] font-semibold leading-none text-mint md:text-[18px]">{priceText}</span>
            <span className="hidden whitespace-nowrap text-[16px] text-paper/85 lg:inline">{copy.priceOnce}</span>
          </div>
          <button type="button" onClick={forward} className="btn btn-spark shrink-0">
            {forwardLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
