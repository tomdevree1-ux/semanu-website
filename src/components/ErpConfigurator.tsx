'use client';

import { useEffect, useRef, useState } from 'react';
import { TrashIcon } from '@/components/ErpSystem';
import { ConfiguratorWizard } from '@/components/ConfiguratorWizard';
import { CONF_START, confLines, type ConfChoice } from '@/content/configuratorBuilder';
import type { ConfCopy } from '@/content/configuratorCopy';
import type { ErpBuilderCopy } from '@/content/erpBuilder';
import { useCalcLog } from '@/components/useCalcMeasure';

/**
 * The configurator module in the ERP builder: opens the wizard of the configurator
 * page in a window and shows the outcome on the card. Closing keeps the old choices.
 */
export function ErpConfigurator({ copy, confCopy, value, price, onDone }: {
  copy: ErpBuilderCopy;
  confCopy: ConfCopy;
  value: ConfChoice;
  /** Finished amount of the configurator by itself. */
  price?: string;
  onDone: (c: ConfChoice) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [opened, setOpened] = useState(0);
  const [tried, setTried] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const unlock = () => void document.documentElement.style.removeProperty('overflow');
  useEffect(() => unlock, []);

  const log = useCalcLog();
  const finished = useRef(false);
  const empty = !draft.parts.length && !draft.own.length;

  function open() {
    setDraft(value);
    setTried(false);
    setOpened((n) => n + 1); // the wizard starts at its first step again
    dialog.current?.showModal();
    finished.current = false;
    log('step', { step: 'configurator_product' });
    dialog.current?.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
  }

  function finish() {
    if (empty) {
      setTried(true);
      log('blocked', { step: 'configurator_parts', code: 'configurator', module: '3D-configurator' });
      return;
    }
    finished.current = true;
    onDone(draft);
    dialog.current?.close();
  }

  return (
    <div className="mt-5">
      {value.size && (
        <div data-erp-conf className="relative mb-4 rounded-[16px] bg-hero-wash p-[clamp(16px,1.5vw,22px)] pr-14">
          <button type="button" aria-label={copy.confRemove} title={copy.confRemove} onClick={() => onDone(CONF_START)} className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-white hover:text-danger">
            <TrashIcon className="h-[22px] w-[22px]" />
          </button>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[16px] text-navy">
            {confLines(value, confCopy).map(({ text }) => (
              <li key={text} className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4 shrink-0 text-mint-deep"><path d="M3 8.5l3.5 3.5L13 4.5" /></svg>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[16px] text-ink-soft">
            <span className="font-display text-[20px] font-semibold tracking-[-0.02em] text-navy">{price ?? '...'}</span> {copy.priceOnce}
          </p>
        </div>
      )}
      <button type="button" onClick={open} className={`btn ${value.size ? 'btn-ghost-ink' : 'btn-onink'}`}>
        {value.size ? copy.confChange : copy.confOpen} <span aria-hidden className="btn-arrow" />
      </button>
      <dialog
        ref={dialog}
        aria-label={confCopy.title}
        onClose={() => {
          unlock();
          log(finished.current ? 'step' : 'back', { step: 'parts' });
        }}
        className="m-auto max-h-[calc(100dvh-20px)] w-[min(1240px,calc(100vw-20px))] max-w-none overflow-y-auto overscroll-contain rounded-[24px] bg-navy p-0 text-left backdrop:bg-navy/60"
      >
        <ConfiguratorWizard
          key={opened}
          copy={confCopy}
          choice={draft}
          set={(change) => setDraft((cur) => ({ ...cur, ...change }))}
          inErp
          finishLabel={copy.confDone}
          onFinish={finish}
          problem={tried && empty ? copy.needPartHere : undefined}
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-[clamp(24px,2.6vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-white">{confCopy.title}</h3>
            <button type="button" aria-label={copy.confClose} onClick={() => dialog.current?.close()} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-soft text-white transition-colors hover:bg-mint hover:text-navy">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="h-4 w-4"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
            </button>
          </div>
        </ConfiguratorWizard>
      </dialog>
    </div>
  );
}
