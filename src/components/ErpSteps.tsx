'use client';

import { ErpIcon, TrashIcon } from '@/components/ErpSystem';
import { ERP_HOSTING_MONTHLY, type ErpBuilderCopy, type ErpHosting, type ErpModule, type ErpSelection } from '@/content/erpBuilder';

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

/** Step names with the current one marked; earlier steps stay clickable. */
export function Stepper({ labels, step, reachable, onGo }: { labels: string[]; step: number; reachable: boolean; onGo: (n: number) => void }) {
  return (
    <ol className="grid grid-cols-3 gap-2 sm:gap-4">
      {labels.map((label, i) => {
        const n = i + 1;
        const current = n === step;
        const done = n < step;
        return (
          <li key={label}>
            <button
              type="button"
              disabled={!current && n > 1 && !reachable}
              aria-current={current ? 'step' : undefined}
              onClick={() => onGo(n)}
              className={`flex min-h-[48px] w-full flex-col items-start gap-2 border-t-[3px] pt-3 text-left text-[15px] font-semibold leading-tight transition-colors sm:flex-row sm:items-center sm:text-[17px] ${current ? 'border-navy text-navy' : done ? 'border-mint-deep text-navy' : 'border-[#ccd3e0] text-ink-soft'} enabled:hover:text-mint-deep`}
            >
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[14px] ${current ? 'bg-navy text-white' : done ? 'bg-mint-deep text-white' : 'bg-[#dde2ec] text-navy'}`}
              >
                {n}
              </span>
              {label}
            </button>
          </li>
        );
      })}
    </ol>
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
      className={`group relative isolate flex min-h-[60px] w-full items-center gap-3 overflow-hidden rounded-[16px] border px-4 py-3 text-left text-[17px] font-semibold text-navy transition-[scale,border-color,background-color] duration-150 active:scale-[0.97] lg:min-h-[66px] lg:gap-2 lg:px-2.5 lg:text-[16px] lg:leading-tight min-[85rem]:max-[90rem]:text-[15px] ${added ? 'bg-mint-deep' : on ? 'bg-white' : 'bg-[#ebeef4] hover:bg-white'} ${red ? 'border-danger' : on ? 'border-mint-deep' : 'border-dashed border-[#aeb8ca] hover:border-mint-deep'}`}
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

/** Step 2: the parts per chosen module. The others stay in the HTML, hidden, for search engines. */
export function PartsStep({ copy, modules, selection, onToggle }: {
  copy: ErpBuilderCopy;
  modules: ErpModule[];
  selection: ErpSelection;
  onToggle: (id: string, part: string) => void;
}) {
  return (
    <>
      <div className="mt-6 space-y-4">
        {modules.map((m) => (
          <div key={m.id} hidden={!selection[m.id]} role="group" aria-label={m.name} className="rounded-[20px] border border-[var(--line)] bg-white p-[clamp(18px,1.9vw,28px)]">
            <h4 className="flex items-center gap-3 font-display text-[clamp(20px,1.5vw,24px)] font-semibold tracking-[-0.02em] text-navy">
              <ErpIcon id={m.id} className="h-7 w-7 shrink-0 text-mint-deep" />
              {m.name}
            </h4>
            <p className="mt-1.5 text-[17px] leading-relaxed text-ink-soft">{m.text}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px] text-navy">
              <span className="font-semibold">{copy.included}:</span>
              {m.included.map((x) => (
                <span key={x} className="flex items-center gap-2">
                  <Check on /> {x}
                </span>
              ))}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {m.parts.map((part) => {
                const on = !!selection[m.id]?.includes(part);
                return (
                  <button key={part} type="button" aria-pressed={on} onClick={() => onToggle(m.id, part)} className={`${CHIP} ${on ? CHIP_ON : 'border-dashed border-[#aeb8ca] bg-[#f4f6fa] text-ink-soft hover:border-mint-deep hover:bg-white'}`}>
                    {part}
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-3.5 w-3.5 shrink-0 text-mint-deep">
                      <path d={on ? 'M3 8.5l3.5 3.5L13 4.5' : 'M8 3v10M3 8h10'} />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[17px] font-semibold text-mint-deep">{copy.customPart}</p>
    </>
  );
}

/** Step 3: hosting and SLA by SEMANU or by the client. */
export function HostingStep({ copy, value, amount, onChange }: {
  copy: ErpBuilderCopy;
  value: ErpHosting | '';
  amount: (n: number) => string;
  onChange: (v: ErpHosting) => void;
}) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {copy.hostingOptions.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={`flex flex-col rounded-[20px] border p-[clamp(20px,2vw,30px)] text-left transition-[scale,border-color,background-color] duration-150 active:scale-[0.98] ${on ? 'border-mint-deep bg-hero-wash' : 'border-dashed border-[#aeb8ca] bg-[#ebeef4] hover:border-mint-deep hover:bg-white'}`}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-[clamp(20px,1.6vw,25px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{o.name}</span>
              <Check on={on} />
            </span>
            <span className="mb-5 mt-3 text-[17px] leading-relaxed text-ink-soft">{o.text}</span>
            <span className="mt-auto text-[18px] font-semibold text-mint-deep">
              {o.id === 'semanu' ? copy.perMonth.replace('{price}', amount(ERP_HOSTING_MONTHLY)) : copy.noMonthly}
            </span>
          </button>
        );
      })}
    </div>
  );
}
