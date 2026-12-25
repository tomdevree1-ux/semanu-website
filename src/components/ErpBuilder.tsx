'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import { QuoteForm } from '@/components/ErpQuoteForm';
import { Check, HostingStep, ModuleCard, PartsStep } from '@/components/ErpSteps';
import { ErpMiniSlots, ErpSlots, flyToSlot, hopRow } from '@/components/ErpSystem';
import {
  erpNote,
  erpOnRequest,
  ownParts,
  modulesWithoutPart,
  type ErpBuilderCopy,
  type ErpHosting,
  type ErpSelection,
} from '@/content/erpBuilder';
import { CONF_START, needsModels, type ConfChoice } from '@/content/configuratorBuilder';
import { getConfCopy } from '@/content/configuratorCopy';
import { useEstimate } from '@/components/useEstimate';
import { erpRequest } from '@/lib/pricing/request';

/** How long a card says "Added" before the module name is back. */
const ADDED_MS = 1000;

/**
 * `children` is the title, shown on the same card.
 *
 * ERP builder in three steps: modules, their parts, hosting. The summary shows
 * the system and an indicative price that sharpens along the way; the quote
 * form can be opened from any step. All steps are in the server HTML (hidden
 * ones too), so search engines read the full list.
 */
export function ErpBuilder({ copy, children }: { copy: ErpBuilderCopy; children: React.ReactNode }) {
  const locale = useLocale();
  const modules = copy.phases.flatMap((p) => p.modules);
  const [selection, setSelection] = useState<ErpSelection>({});
  // The configurator has its own wizard; no size means not put together yet.
  const [conf, setConf] = useState<ConfChoice>(CONF_START);
  const confCopy = getConfCopy(locale);
  const [hosting, setHosting] = useState<ErpHosting | ''>('');
  const [wanted, setWanted] = useState(1);
  // The visitor tried to move on while a choice was missing: point it out.
  const [tried, setTried] = useState(false);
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
  const justRemoved = useRef(false);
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
  // Same modules in the order they were added, which is how the slots fill.
  const order = Object.keys(selection).flatMap((id) => modules.find((m) => m.id === id) ?? []);
  // Without modules there is nothing to detail: back to the first step.
  const step = chosen.length ? wanted : 1;
  const withoutPart = modulesWithoutPart(chosen, selection, conf);
  const problem = step === 2 && withoutPart.length ? copy.needPart : step === 3 && !hosting ? copy.needHosting : '';
  const own = chosen.reduce((n, m) => n + ownParts(m, selection).length, 0);
  const filled = (id: string) => !!selection[id] && !flying.includes(id);
  const countText = `${chosen.length} ${chosen.length === 1 ? copy.countOne : copy.count}`;
  const request = erpRequest(modules, selection, conf);
  // The price only shows from step 2 on, so step 1 asks for nothing.
  const { price, busy } = useEstimate(step > 1 ? request : null);
  const priceText = price?.once ?? '...';
  const hostingName = copy.hostingOptions.find((o) => o.id === hosting)?.name;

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
    // The blocks after a removed one move up: a double click must not take the next one too.
    if (justRemoved.current) return;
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
    justRemoved.current = true;
    window.setTimeout(() => {
      justRemoved.current = false;
    }, 400);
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
    const completes = (chosen.length + 1) % 4 === 0; // fourth, eighth, ... block: a full row
    const fly = () =>
      flyToSlot(root, id, () => {
        setFlying((cur) => cur.filter((x) => x !== id));
        if (completes) hopRow(root, id);
      });
    // On a phone the first block waits for the bar it lands in to slide up.
    const barFirst = !chosen.length && !window.matchMedia('(min-width: 64rem)').matches;
    if (barFirst) window.setTimeout(fly, 460);
    else requestAnimationFrame(fly); // the slot exists once the choice is drawn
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
    setTried(false);
    setWanted(n);
    if (n !== step) track('erp_builder_step', { step: n, modules: chosen.length });
    requestAnimationFrame(() => {
      rootRef.current?.querySelector(`[data-erp-step="${n}"]`)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      rootRef.current?.querySelector<HTMLElement>(`[data-erp-step="${n}"] [tabindex="-1"]`)?.focus({ preventScroll: true });
    });
  }

  /** Every module needs a part and hosting an answer. Shows the first one missing before step `target`. */
  function blocked(target: number): boolean {
    const at = target > 2 && withoutPart.length ? 2 : target > 3 && !hosting ? 3 : 0;
    if (!at) return false;
    setWanted(at);
    setTried(true);
    requestAnimationFrame(() => {
      const el = rootRef.current?.querySelector(`[data-erp-step="${at}"]`);
      const spot = el?.querySelector('[data-erp-missing]') ?? el;
      spot?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      spot?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    });
    return true;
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

  function forward() {
    if (blocked(step + 1)) return;
    if (step < 3) goTo(step + 1);
    else openForm();
  }
  const forwardLabel = step < 3 ? copy.next : copy.openForm;
  const title = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold tracking-[-0.02em] text-navy outline-none';
  const goBack = () => goTo(step - 1);
  const backArrow = (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4">
      <path d="M10 3L5 8l5 5" />
    </svg>
  );

  return (
    <div ref={rootRef}>
      <div className="rounded-[24px] bg-navy p-[clamp(12px,1.75vw,28px)] pt-[clamp(20px,2.2vw,34px)]">
      <div className="px-2">{children}</div>
      <div className="mt-[clamp(18px,2vw,30px)] grid gap-5 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-[20px] bg-paper p-[clamp(14px,1.3vw,18px)]">
          {/* Step 1. Modules, in the order an order runs through the company */}
          <div data-erp-step={1} className="scroll-mt-28" hidden={step !== 1}>
            <div data-erp-list tabIndex={-1} className="grid gap-x-3 gap-y-8 outline-none max-lg:gap-x-6 sm:grid-cols-2 min-[85rem]:grid-cols-4 min-[85rem]:gap-x-2">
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
          <div data-erp-step={2} className="scroll-mt-28" hidden={step !== 2}>
            <h3 tabIndex={-1} className={title}>{copy.partsTitle}</h3>
            <PartsStep copy={copy} modules={modules} selection={selection} missing={tried ? withoutPart : []} onToggle={togglePart} conf={conf} confCopy={confCopy} confPrice={price?.conf?.once} onConf={setConf} />
          </div>

          {/* Step 3. Hosting and SLA */}
          <div data-erp-step={3} className="scroll-mt-28" hidden={step !== 3}>
            <h3 tabIndex={-1} className={title}>{copy.hostingTitle}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{copy.hostingText}</p>
            {tried && !hosting && <p className="mt-3 text-[16px] font-semibold text-danger">{copy.needHosting}</p>}
            <HostingStep copy={copy} value={hosting} missing={tried && !hosting} monthly={price?.monthly} onChange={setHosting} />
          </div>
        </div>

        {/* Summary: the system, the indicative price and the way forward */}
        <div className="rounded-[20px] bg-navy-soft p-[clamp(18px,1.7vw,24px)] text-white lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-[clamp(22px,1.8vw,28px)] font-semibold tracking-[-0.02em] text-white">{copy.summaryTitle}</h3>
            <p className="text-[17px] text-mint" aria-live="polite" aria-atomic="true">{countText}</p>
          </div>
          <div className="mt-4">
            <ErpSlots modules={order} total={modules.length} filled={filled} doomed={doomed} label={copy.removeLabel} onAim={aim} onRemove={tapSlot} />
          </div>
          {/* The price follows once the modules are settled */}
          {step > 1 && !request ? (
            <p className="mt-6 text-[16px] leading-relaxed text-paper/85">{copy.confFirst}</p>
          ) : step > 1 ? (
            <div className={`mt-6 transition-opacity ${busy ? 'opacity-60' : ''}`} data-erp-price aria-busy={busy}>
              <p className="text-[16px] text-paper/85">{copy.priceLabel}</p>
              <p className="font-display text-[clamp(24px,1.9vw,29px)] font-semibold leading-tight tracking-[-0.02em] text-white">{priceText}</p>
              <p className="mt-1 text-[16px] text-paper/85">{copy.priceOnce}</p>
              {own > 0 && <p className="mt-1 text-[16px] text-paper/85">{own === 1 ? copy.ownPriceOne : copy.ownPriceMany.replace('{count}', String(own))}</p>}
              {selection.configurator && needsModels(conf) && <p className="mt-1 text-[16px] text-paper/85">{confCopy.priceModels}</p>}
              {price && hosting === 'semanu' && <p className="mt-1 text-[16px] text-mint">{copy.priceHosting.replace('{price}', price.monthly)}</p>}
            </div>
          ) : (
            <p className="mt-4 text-[16px] leading-relaxed text-paper/85">{copy.priceNote}</p>
          )}
          {/* On a navy card: a light red reads, the form red does not */}
          <div aria-live="polite" data-erp-problem>
            {tried && problem && <p className="mt-4 text-[16px] font-semibold text-[#ffb4ab]">{problem}</p>}
          </div>
          {chosen.length > 0 && !sent && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {step > 1 && (
                <button type="button" onClick={goBack} className="btn btn-ghost !px-3 whitespace-nowrap">
                  {backArrow} {copy.back}
                </button>
              )}
              <button type="button" onClick={forward} className="btn btn-spark !px-4 whitespace-nowrap">
                {forwardLabel} <span aria-hidden className="btn-arrow max-xl:hidden" />
              </button>
            </div>
          )}
        </div>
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
          <QuoteForm
            copy={copy}
            interest="custom-erp"
            estimate={request && { ...request, hosted: hosting === 'semanu' }}
            ready={chosen.length > 0}
            blocked={() => blocked(4)}
            onRequest={erpOnRequest(modules, selection, conf)}
            note={(answers) => erpNote(copy, selection, { ...answers, hosting: hostingName }, conf)}
            onSent={() => {
              setSent(true);
              track('erp_quote_requested', { modules: chosen.length });
            }}
          />
        ) : null}
      </div>

      {/* What every module can have */}
      <div className="mt-8">
        <ul aria-label={copy.baseTitle} className="flex flex-wrap justify-start gap-x-8 gap-y-3 text-[17px] text-ink-soft lg:justify-center lg:gap-y-2">
          {copy.base.map((b, i) => (
            <Fragment key={b}>
              {/* Two centred rows of three on a wide screen.  */}
              {i === 3 && <li aria-hidden className="hidden h-0 basis-full lg:block" />}
              <li className="flex items-center gap-2.5">
                <Check on /> {b}
              </li>
            </Fragment>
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
            <ErpMiniSlots modules={order} total={modules.length} filled={filled} />
            <span className="whitespace-nowrap text-[14px] font-semibold leading-none text-mint md:text-[18px]">{step > 1 && request ? priceText : countText}</span>
            {step > 1 && request && <span className="hidden whitespace-nowrap text-[16px] text-paper/85 lg:inline">{copy.priceOnce}</span>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {step > 1 && (
              <button type="button" onClick={goBack} aria-label={copy.back} className={`btn btn-ghost !px-3 sm:!px-4 ${step === 3 ? 'max-sm:hidden' : ''}`}>
                {backArrow} <span className="max-sm:hidden">{copy.back}</span>
              </button>
            )}
            <button type="button" onClick={forward} className="btn btn-spark">
              {forwardLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
