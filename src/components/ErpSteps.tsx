'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { ErpIcon, TrashIcon } from '@/components/ErpSystem';
import { ErpConfigurator } from '@/components/ErpConfigurator';
import type { ConfChoice } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';
import { CONFIGURATOR, ERP_OWN_LENGTH, ERP_OWN_MAX, chosenConf, hasChoices, ownParts, partsInConfigurator, type ErpBuilderCopy, type ErpHosting, type ErpModule, type ErpSelection } from '@/content/erpBuilder';

// The three steps of the ERP builder: modules, their parts, hosting.

export const CHIP =
  'inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-left text-[16px] leading-snug transition-colors';
export const CHIP_ON = 'border-mint-deep bg-hero-wash text-navy';
export const CHIP_OFF = 'border-[var(--line)] bg-white text-ink-soft hover:border-mint-deep';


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

/** Right side of a card that is not in the system yet. */
function AddMark() {
  return (
    <span
      aria-hidden
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-mint-deep bg-white text-mint-deep transition-colors duration-200 group-hover:bg-mint-deep group-hover:text-white lg:h-6 lg:w-6"
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" className="h-4 w-4">
        <path d="M8 3v10M3 8h10" />
      </svg>
    </span>
  );
}

/**
 * Short confirmation over a module card: green opens from the finger, "Added"
 * with a check that draws itself, then it fades and the name is back.
 * Screen readers get the change from aria-pressed and the live count.
 */
function AddedFlash({ id, show, text }: { id: string; show: boolean; text: string }) {
  return (
    <span
      aria-hidden
      data-erp-added={show ? '' : undefined}
      className="pointer-events-none absolute -inset-px flex items-center gap-3 bg-mint-deep px-[17px] lg:gap-2 lg:px-[11px] text-white motion-reduce:!transition-none"
      style={{
        clipPath: `circle(${show ? '150%' : '0%'} at var(--x, 28px) var(--y, 50%))`,
        opacity: show ? 1 : 0,
        // In: the circle grows. Out: fade first, then the circle resets unseen.
        transition: show ? 'clip-path 420ms cubic-bezier(.2,.7,.2,1)' : 'opacity 280ms ease-out, clip-path 0s linear 280ms',
      }}
    >
      <ErpIcon id={id} className="h-7 w-7 shrink-0 lg:h-6 lg:w-6" />
      <span className={`flex items-center gap-1.5 text-[14px] font-normal tracking-[0.01em] transition-[translate] duration-300 ease-out motion-reduce:transition-none ${show ? 'translate-y-0 delay-75' : 'translate-y-2'}`}>
        {text}
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path
            d="M3 8.5l3.5 3.5L13 4.5"
            strokeDasharray="15 30"
            strokeDashoffset={show ? 0 : 18}
            className={`motion-reduce:transition-none ${show ? 'transition-[stroke-dashoffset] delay-200 duration-300' : ''}`}
          />
        </svg>
      </span>
    </span>
  );
}

/** Step 1: a card adds its module; pointing at a chosen one offers to remove it. */
export function ModuleCard({ copy, module: m, on, red, added, bin, onPick, onAim, onLeave }: {
  copy: ErpBuilderCopy;
  module: ErpModule;
  on: boolean;
  /** About to be removed. */
  red: boolean;
  /** Shows "Added" for a moment. */
  added: boolean;
  /** The bin may show (not right after adding). */
  bin: boolean;
  onPick: (pointer: boolean) => void;
  onAim: (id: string | null) => void;
  onLeave: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={(e) => {
        // The green spreads from the finger or pointer (centre left for the keyboard).
        const r = e.currentTarget.getBoundingClientRect();
        const pointer = e.detail > 0;
        e.currentTarget.style.setProperty('--x', `${pointer ? e.clientX - r.left : 28}px`);
        e.currentTarget.style.setProperty('--y', `${pointer ? e.clientY - r.top : r.height / 2}px`);
        onPick(pointer);
      }}
      onPointerEnter={(e) => on && bin && e.pointerType === 'mouse' && onAim(m.id)}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onAim(null);
        onLeave();
      }}
      className={`group relative isolate flex min-h-[60px] w-full items-center gap-3 overflow-hidden rounded-[16px] border px-4 py-3 text-left text-[17px] font-semibold text-navy transition-[scale,border-color,background-color] duration-150 active:scale-[0.97] lg:min-h-[66px] lg:gap-2 lg:px-2.5 lg:text-[16px] lg:leading-tight min-[85rem]:max-[90rem]:text-[15px] ${added ? 'bg-mint-deep' : 'bg-white'} ${red ? 'border-danger' : on ? 'border-mint-deep' : 'border-dashed border-[#aeb8ca] hover:border-mint-deep'}`}
    >
      <span
        aria-hidden
        className={`absolute left-[var(--x,28px)] top-[var(--y,50%)] -z-10 -ml-5 -mt-5 h-10 w-10 rounded-full transition-[scale,background-color] ease-out ${red ? 'bg-[#fbe6e4]' : 'bg-hero-wash'} ${on ? 'scale-[36] duration-500' : 'scale-0 duration-200'}`}
      />
      <ErpIcon id={m.id} className={`h-7 w-7 shrink-0 transition-colors lg:h-6 lg:w-6 ${red ? 'text-danger' : on ? 'text-mint-deep' : 'text-navy'}`} />
      <span className="min-w-0 flex-1">{m.name}</span>
      {on ? (
        <span
          aria-hidden
          data-erp-bin={bin ? '' : undefined}
          className={`flex h-7 w-7 shrink-0 items-center justify-center transition-opacity duration-150 lg:h-6 lg:w-6 ${red ? 'text-danger' : 'text-ink-soft'} ${bin ? '[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:!opacity-100' : 'opacity-0'}`}
        >
          <TrashIcon className="h-5 w-5" />
        </span>
      ) : (
        <AddMark />
      )}
      <AddedFlash id={m.id} show={added} text={copy.added} />
    </button>
  );
}

/** Chip that turns into a small text field, for a part that is not in the list. */
function OwnPart({ copy, module, onAdd }: { copy: ErpBuilderCopy; module: string; onAdd: (text: string) => void }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const plus = (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="h-3.5 w-3.5 shrink-0">
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
  // Leaving the field keeps what was typed, so nothing gets lost on a phone.
  function commit(stay: boolean) {
    const text = input.current?.value.trim().replace(/\s+/g, ' ') ?? '';
    if (text) onAdd(text);
    if (input.current) input.current.value = '';
    if (!stay || !text) setOpen(false);
  }
  if (!open) {
    return (
      <button type="button" aria-label={`${copy.ownPart}: ${module}`} onClick={() => setOpen(true)} className={`${CHIP} border-mint-deep bg-white font-semibold text-mint-deep hover:bg-hero-wash`}>
        {copy.ownPart} {plus}
      </button>
    );
  }
  return (
    <span className="inline-flex min-h-[44px] w-full max-w-[340px] items-center rounded-full border-2 border-mint-deep bg-white pl-4 pr-1">
      <input
        ref={input}
        autoFocus
        type="text"
        maxLength={ERP_OWN_LENGTH}
        enterKeyHint="done"
        aria-label={`${copy.ownPart}: ${module}`}
        placeholder={copy.ownPlaceholder}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit(true);
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
        onBlur={() => commit(false)}
        className="min-w-0 flex-1 bg-transparent text-[16px] text-navy outline-none placeholder:text-ink-soft"
      />
      <button
        type="button"
        aria-label={copy.ownConfirm}
        onPointerDown={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => commit(true)}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-deep text-white"
      >
        {plus}
      </button>
    </span>
  );
}

/** Two systems side by side that exchange everything: what happens where. */
function Engine({ via, sides }: NonNullable<ErpModule['engine']>) {
  return (
    <div className="mt-5 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      {sides.map((s, i) => (
        <Fragment key={s.title}>
          {i > 0 && (
            <span className="flex items-center justify-center gap-2 text-[15px] font-semibold text-mint-deep sm:flex-col sm:gap-1">
              {via}
              <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-8 max-sm:rotate-90">
                <path d="M7 3L2 8l5 5M25 3l5 5-5 5M2 8h28" />
              </svg>
            </span>
          )}
          <div className={`h-full rounded-[16px] p-[clamp(16px,1.5vw,22px)] ${i ? 'bg-[#f4f6fa]' : 'bg-hero-wash'}`}>
            <p className="text-[17px] font-semibold text-navy">{s.title}</p>
            <ul className="mt-3 space-y-2 text-[16px] leading-snug text-ink-soft">
              {s.items.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check on /> {t}
                </li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** Step 2: the parts per chosen module. The others stay in the HTML, hidden, for search engines. */
export function PartsStep({ copy, modules, selection, missing, onToggle, conf, confCopy, confPrice, onConf }: {
  copy: ErpBuilderCopy;
  modules: ErpModule[];
  selection: ErpSelection;
  /** Modules to point out: they still need a part. */
  missing: string[];
  onToggle: (id: string, part: string) => void;
  conf: ConfChoice;
  confCopy: ConfCopy;
  confPrice?: string;
  onConf: (c: ConfChoice) => void;
}) {
  const inConf = chosenConf(selection, conf);
  const room = modules.reduce((n, m) => n + ownParts(m, selection).length, 0) < ERP_OWN_MAX;
  // Typing the name of an existing part picks that part; what is on already stays on.
  function addOwn(m: ErpModule, text: string) {
    const same = (p: string) => p.toLowerCase() === text.toLowerCase();
    if (selection[m.id]?.some(same)) return;
    onToggle(m.id, m.parts.find(same) ?? text);
  }
  return (
    <>
      {/* On a computer the whole builder stays in view: a longer list scrolls by itself */}
      <div data-erp-parts className={`mt-5 space-y-4 ${modules.length > 2 ? 'lg:scroll-bar lg:h-0 lg:min-h-[max(440px,calc(100dvh-400px))] lg:grow lg:overflow-y-auto lg:pr-3' : ''}`}>
        {modules.map((m) => (
          <div key={m.id} hidden={!selection[m.id]} data-erp-missing={missing.includes(m.id) ? '' : undefined} role="group" aria-label={m.name} className={`scroll-mt-28 rounded-[20px] border bg-white p-[clamp(18px,1.9vw,28px)] ${missing.includes(m.id) ? 'border-danger' : 'border-[var(--line)]'}`}>
            <h4 className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-display text-[clamp(20px,1.5vw,24px)] font-semibold tracking-[-0.02em] text-navy">
              <ErpIcon id={m.id} className="h-7 w-7 shrink-0 text-mint-deep" />
              {m.name}
              {m.onRequest && <span className="whitespace-nowrap rounded-full bg-mint px-3 py-1 font-sans text-[14px] font-semibold tracking-normal text-navy">{copy.ownPrice}</span>}
            </h4>
            <p className="mt-1.5 text-[17px] leading-relaxed text-ink-soft">{m.text}</p>
            {missing.includes(m.id) && <p className="mt-4 text-[16px] font-semibold text-danger">{copy.needPartHere}</p>}
            {m.id === CONFIGURATOR && (
              <ErpConfigurator copy={copy} confCopy={confCopy} value={conf} price={confPrice} onDone={onConf} />
            )}
            {m.engine && <Engine {...m.engine} />}
            <div className="mt-4 flex flex-wrap gap-2.5 empty:hidden">
              {[...m.parts, ...ownParts(m, selection)].map((part, i) => {
                // Chosen and paid for in the configurator: nothing left to pick here.
                if (partsInConfigurator(m.id, inConf).includes(i)) {
                  return (
                    <span key={part} data-erp-inconf className={`${CHIP} ${CHIP_ON}`}>
                      {part}
                      <span className="rounded-full bg-mint px-2.5 py-0.5 text-[13px] font-semibold text-navy">{copy.inConf}</span>
                    </span>
                  );
                }
                const on = !!selection[m.id]?.includes(part);
                return (
                  <button key={part} type="button" aria-pressed={on} onClick={() => onToggle(m.id, part)} className={`${CHIP} ${on ? CHIP_ON : 'border-dashed border-[#aeb8ca] bg-[#f4f6fa] text-ink-soft hover:border-mint-deep hover:bg-white'}`}>
                    {part}
                    {i >= m.parts.length && <span className="rounded-full bg-white px-2.5 py-0.5 text-[13px] font-semibold text-navy">{copy.ownPrice}</span>}
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-3.5 w-3.5 shrink-0 text-mint-deep">
                      <path d={on ? 'M3 8.5l3.5 3.5L13 4.5' : 'M8 3v10M3 8h10'} />
                    </svg>
                  </button>
                );
              })}
              {room && m.id !== CONFIGURATOR && hasChoices(m) && <OwnPart copy={copy} module={m.name} onAdd={(text) => addOwn(m, text)} />}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Step 3: hosting and SLA by SEMANU or by the client. */
export function HostingStep({ copy, value, missing, monthly, onChange }: {
  copy: ErpBuilderCopy;
  value: ErpHosting | '';
  missing: boolean;
  /** Formatted amounts per SLA level, once the server answered. */
  monthly: { essential?: string; premium?: string };
  onChange: (v: ErpHosting) => void;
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

const PER_VIEW = 3;
const VIEW_MS = 4500;

/**
 * What every module can have, three at a time: the groups take turns and wait
 * while the pointer is on them. All of it is in the HTML; without motion
 * everything simply stays in view.
 */
export function BaseList({ title, items }: { title: string; items: string[] }) {
  const groups = Array.from({ length: Math.ceil(items.length / PER_VIEW) }, (_, i) => items.slice(i * PER_VIEW, (i + 1) * PER_VIEW));
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || groups.length < 2) return;
    const timer = window.setInterval(() => setShown((n) => (n + 1) % groups.length), VIEW_MS);
    return () => window.clearInterval(timer);
  }, [paused, groups.length]);
  return (
    <div role="group" aria-label={title} data-erp-base className="grid gap-y-3" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      {groups.map((group, g) => (
        <ul
          key={group[0]}
          className={`flex flex-wrap justify-start gap-x-8 gap-y-3 text-[17px] text-ink-soft transition-opacity duration-500 [grid-area:1/1] motion-reduce:!opacity-100 motion-reduce:[grid-area:auto] max-lg:flex-col lg:justify-center ${g === shown ? 'opacity-100 delay-300' : 'opacity-0'}`}
        >
          {group.map((b) => (
            <li key={b} className="flex items-center gap-2.5">
              <Check on /> {b}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
