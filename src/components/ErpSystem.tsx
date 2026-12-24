'use client';

import type { ErpModule } from '@/content/erpBuilder';
import { ERP_ICONS } from '@/content/erpIcons';

// "Your system" of the ERP builder: one slot per module, one row per phase, plus
// the animation that carries a chosen module from its card to its slot.

export function ErpIcon({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 1024 1024" fill="currentColor" aria-hidden data-erp-icon={id} className={className}>
      <path fillRule="evenodd" d={ERP_ICONS[id]} />
    </svg>
  );
}

/** The semanu chevron: shows once every module of a phase is chosen. */
function Chevron({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="314 208 463 608"
      fill="currentColor"
      className={`h-5 w-4 justify-self-end text-mint transition-[scale,opacity] duration-300 ease-out ${on ? 'scale-100 opacity-100 delay-300' : 'scale-0 opacity-0'}`}
    >
      <path d="M403 208L777 512L403 816L314 707L554 512L314 317Z" />
    </svg>
  );
}

export function TrashIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10.2 10.8v5.2M13.8 10.8v5.2" />
    </svg>
  );
}

type SlotsProps = {
  /** Chosen modules in the order they were added: the slots fill from left to right. */
  modules: ErpModule[];
  /** Number of slots, one per available module. */
  total: number;
  filled: (id: string) => boolean;
};

const PER_ROW = 4;

type LargeSlotsProps = SlotsProps & {
  /** Module that is about to be removed: shows a bin on red. */
  doomed: string | null;
  /** Label for the remove button, with {module}. */
  label: string;
  onAim: (id: string | null) => void;
  onRemove: (id: string) => void;
};

/** Large grid in the summary card; a filled slot can be removed here too. */
export function ErpSlots({ modules, total, filled, doomed, label, onAim, onRemove }: LargeSlotsProps) {
  const rows = Array.from({ length: Math.ceil(total / PER_ROW) }, (_, row) =>
    Array.from({ length: PER_ROW }, (_, col): ErpModule | undefined => modules[row * PER_ROW + col]),
  );
  return (
    <div className="space-y-2">
      {rows.map((slots, row) => (
        <div key={row} data-erp-row className="grid grid-cols-[repeat(4,minmax(0,1fr))_20px] items-center gap-2">
          {slots.map((m, col) => {
            if (!m) return <span key={`empty-${col}`} aria-hidden className="h-12 rounded-[10px] border border-dashed border-white/30" />;
            const on = filled(m.id);
            const red = on && doomed === m.id;
            const text = label.replace('{module}', m.name);
            return (
              <button
                key={m.id}
                type="button"
                disabled={!on}
                data-erp-slot={m.id}
                aria-label={text}
                title={on ? text : undefined}
                onClick={() => onRemove(m.id)}
                onPointerEnter={(e) => on && e.pointerType === 'mouse' && onAim(m.id)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && onAim(null)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && onAim(m.id)}
                onBlur={() => onAim(null)}
                className={`flex h-12 items-center justify-center rounded-[10px] border transition-colors duration-150 ${red ? 'border-danger bg-danger text-white' : on ? 'border-mint bg-mint text-navy' : 'border-dashed border-white/30 text-transparent'}`}
              >
                {red ? <TrashIcon className="h-6 w-6" /> : <ErpIcon id={m.id} className="h-7 w-7" />}
              </button>
            );
          })}
          <Chevron on={slots.every((m) => m && filled(m.id))} />
        </div>
      ))}
    </div>
  );
}

/** Small version for the bar that stays in view. */
export function ErpMiniSlots({ modules, total, filled }: SlotsProps) {
  return (
    <div aria-hidden className="grid grid-cols-10 gap-1 sm:grid-cols-[repeat(20,minmax(0,1fr))]">
      {Array.from({ length: total }, (_, i) => {
        const m: ErpModule | undefined = modules[i];
        return (
          <span
            key={m?.id ?? `empty-${i}`}
            data-erp-slot={m?.id}
            className={`h-3.5 w-3.5 rounded-[4px] border sm:h-4 sm:w-4 ${m && filled(m.id) ? 'border-mint bg-mint' : 'border-white/30'}`}
          />
        );
      })}
    </div>
  );
}

/** Really visible: on screen and not underneath the bar. */
const inView = (el: Element) => {
  const r = el.getBoundingClientRect();
  if (!r.width || r.top < 0 || r.bottom > window.innerHeight) return false;
  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return !!top && el.contains(top);
};

/**
 * Carries the icon of a module from its card to the slot that is in view
 * (summary card or bar) and calls `onLand` when it arrives. Without motion, or
 * with no slot in view, it lands at once.
 */
export function flyToSlot(root: HTMLElement, id: string, onLand: () => void) {
  const icon = root.querySelector(`[data-erp-list] button [data-erp-icon="${id}"]`);
  const slot = [...root.querySelectorAll<HTMLElement>(`[data-erp-slot="${id}"]`)].find(inView);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !icon || !slot || typeof slot.animate !== 'function') {
    onLand();
    return;
  }
  const size = 44;
  const from = icon.getBoundingClientRect();
  const to = slot.getBoundingClientRect();
  const tile = document.createElement('div');
  tile.setAttribute('aria-hidden', 'true');
  tile.className = 'pointer-events-none fixed left-0 top-0 z-[48] flex h-11 w-11 items-center justify-center rounded-[10px] bg-mint text-navy';
  const copy = icon.cloneNode(true) as SVGElement;
  copy.setAttribute('class', 'h-7 w-7');
  tile.append(copy);
  document.body.append(tile);

  const at = (r: DOMRect) => ({ x: r.left + r.width / 2 - size / 2, y: r.top + r.height / 2 - size / 2 });
  const a = at(from);
  const b = at(to);
  const move = (x: number, y: number, s: number) => `translate(${x}px, ${y}px) scale(${s})`;
  const flight = tile.animate(
    [
      { transform: move(a.x, a.y, 0.6), opacity: 0.5 },
      { transform: move((a.x + b.x) / 2, Math.min(a.y, b.y) - 24 + Math.abs(a.y - b.y) * 0.35, 1.1), opacity: 1, offset: 0.45 },
      { transform: move(b.x, b.y, Math.min(1, to.height / size)), opacity: 1 },
    ],
    { duration: 480, easing: 'cubic-bezier(.45,.05,.35,1)' },
  );
  const land = () => {
    tile.remove();
    onLand();
    slot.animate([{ transform: 'scale(1.22)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
  };
  flight.onfinish = land;
  flight.oncancel = land;
}

/** A finished phase: its blocks hop one after the other. */
export function hopRow(root: HTMLElement, id: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const row = root.querySelector(`[data-erp-row] [data-erp-slot="${id}"]`)?.closest('[data-erp-row]');
  row?.querySelectorAll<HTMLElement>('[data-erp-slot]').forEach((s, i) => {
    s.animate?.([{ transform: 'translateY(0)' }, { transform: 'translateY(-7px)' }, { transform: 'translateY(0)' }], { duration: 320, delay: 200 + i * 70, easing: 'ease-out' });
  });
}
