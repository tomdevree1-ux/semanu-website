'use client';

import { useRef, useState } from 'react';
import { Check } from '@/components/HostingStep';
import { HEAD, Stepper, type SetChoice } from '@/components/ConfiguratorOptions';
import { InfoTip } from '@/components/InfoTip';
import { PartDrawing } from '@/components/ConfiguratorDrawings';
import { CONF_GROUPS, CONF_MAX, CONF_NOT_IN_ERP, CONF_OWN_LENGTH, CONF_OWN_MAX, CONF_PART_IDS, type ConfChoice, type ConfGroup, type ConfPart } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';

// Step 2 of the configurator price: what it should do. A tile per part with a
// small drawing of the result, and a tile to type something that is not listed.

const TILE = 'flex min-h-[76px] w-full items-center gap-3 rounded-[16px] border p-3 text-left transition-[scale,border-color,background-color] duration-150';
const TILE_ON = 'border-mint-deep bg-hero-wash';
const TILE_OFF = 'border-dashed border-[#aeb8ca] bg-white hover:border-mint-deep';
const NAME = 'min-w-0 flex-1 text-[16px] font-semibold leading-tight text-navy break-words';

function OtherTile({ copy, group, onAdd }: { copy: ConfCopy; group: string; onAdd: (text: string) => void }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // Leaving the field keeps what was typed, so nothing gets lost on a phone.
  function commit() {
    const text = input.current?.value.trim().replace(/\s+/g, ' ') ?? '';
    if (input.current) input.current.value = '';
    if (text) onAdd(text);
    setOpen(false);
  }
  if (!open) {
    return (
      <button type="button" aria-label={`${copy.other}: ${group}`} onClick={() => setOpen(true)} className={`${TILE} ${TILE_OFF} active:scale-[0.98]`}>
        <PartDrawing id="other" />
        <span className={NAME}>{copy.other}</span>
        <Check on={false} />
      </button>
    );
  }
  return (
    <span className={`${TILE} border-2 border-mint-deep bg-white`}>
      <input
        ref={input}
        autoFocus
        type="text"
        maxLength={CONF_OWN_LENGTH}
        enterKeyHint="done"
        aria-label={`${copy.other}: ${group}`}
        placeholder={copy.otherPlaceholder}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          } else if (e.key === 'Escape') {
            // Only the field closes, not the window around it.
            e.preventDefault();
            e.stopPropagation();
            if (input.current) input.current.value = '';
            setOpen(false);
          }
        }}
        onBlur={commit}
        className="min-w-0 flex-1 bg-transparent pl-1 text-[16px] text-navy outline-none placeholder:text-ink-soft"
      />
      <button type="button" aria-label={copy.otherAdd} onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()} onClick={commit} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint-deep text-white">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="h-4 w-4"><path d="M8 3v10M3 8h10" /></svg>
      </button>
    </span>
  );
}

/** Documents, plans, sales and management. */
export function PartQuestions({ copy, choice, set, inErp = false }: { copy: ConfCopy; choice: ConfChoice; set: SetChoice; inErp?: boolean }) {
  const toggle = (id: ConfPart) => set({ parts: choice.parts.includes(id) ? choice.parts.filter((p) => p !== id) : [...choice.parts, id] });
  const ids = CONF_PART_IDS.filter((id) => !inErp || !CONF_NOT_IN_ERP.includes(id));
  const row = 'flex items-center gap-4 text-[17px] leading-snug text-navy';
  function addOwn(group: ConfGroup, text: string) {
    const same = (t: string) => t.toLowerCase() === text.toLowerCase();
    // Typing the name of a listed part picks that part.
    const listed = ids.find((id) => same(copy.parts[id]));
    if (listed) {
      if (!choice.parts.includes(listed)) toggle(listed);
    } else if (!choice.own.some((o) => same(o.text))) {
      set({ own: [...choice.own, { group, text }] });
    }
  }
  return (
    <div className="space-y-7">
      {(['documents', 'plans', 'sales'] as ConfGroup[]).map((group) => (
        <div key={group} role="group" aria-label={copy.groups[group]}>
          <h4 className={HEAD}>{copy.groups[group]}</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {ids.filter((id) => CONF_GROUPS[id] === group).map((id) => {
              const on = choice.parts.includes(id);
              return (
                <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)} className={`${TILE} ${on ? TILE_ON : TILE_OFF} active:scale-[0.98]`}>
                  <PartDrawing id={id} />
                  <span className={NAME}>{copy.parts[id]}</span>
                  <Check on={on} />
                </button>
              );
            })}
            {choice.own.filter((o) => o.group === group).map((o) => (
              <button key={o.text} type="button" aria-pressed title={copy.otherRemove} onClick={() => set({ own: choice.own.filter((x) => x !== o) })} className={`${TILE} ${TILE_ON} active:scale-[0.98]`}>
                <PartDrawing id="other" />
                <span className={`${NAME} [overflow-wrap:anywhere]`}>
                  {o.text}
                  <span className="mt-0.5 block text-[14px] font-normal text-ink-soft">{copy.onRequest}</span>
                </span>
                <Check on />
              </button>
            ))}
            {choice.own.length < CONF_OWN_MAX && <OtherTile copy={copy} group={copy.groups[group]} onAdd={(text) => addOwn(group, text)} />}
          </div>
          {group === 'sales' && (
            <div className="mt-5 grid gap-3">
              {!inErp && choice.parts.includes('dealers') && (
                <div className={row}>
                  <Stepper copy={copy} label={copy.dealersLabel} value={choice.dealers} min={1} max={CONF_MAX.dealers} onChange={(dealers) => set({ dealers })} />
                  <span className="flex items-center gap-2">{copy.dealersLabel} <InfoTip label={`${copy.dealersLabel}: ${copy.info}`} text={copy.dealersInfo} /></span>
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
