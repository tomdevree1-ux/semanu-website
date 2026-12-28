'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';

export type QuoteSummary = {
  title: string;
  lines: string[];
  priceLabel: string;
  /** Finished amount; nothing while it is on its way. */
  price?: string;
  priceNote: string;
  /** What comes on top or is not in it: hosting per month, 3D models on request, ... */
  extra?: { text: string; mint?: boolean }[];
};

/** How long the confirmation stays. */
const SENT_MS = 3000;

const check = <path d="M3 8.5l3.5 3.5L13 4.5" />;

/**
 * The quote request of both price builders, in a window of its own (Tom, 28 December 2026):
 * the form next to what the visitor chose. Closing keeps everything that was typed. Once
 * sent, it shrinks to a confirmation that closes by itself; a pointer on it stops the clock.
 */
export function QuoteDialog({ open, onClose, title, summary, sent, okTitle, okText, children }: {
  open: boolean;
  onClose: () => void;
  title: string;
  summary: QuoteSummary;
  sent: boolean;
  okTitle: string;
  okText: string;
  /** The form. */
  children: React.ReactNode;
}) {
  const t = useTranslations('about.booking');
  const dialog = useRef<HTMLDialogElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const clock = useRef<Animation | null>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const root = document.documentElement;
    if (open && !el.open) {
      el.showModal();
      el.scrollTo(0, 0);
      root.style.overflow = 'hidden';
      // On a touch screen this would throw the keyboard over the window.
      if (window.matchMedia('(hover: hover)').matches) el.querySelector<HTMLInputElement>('input[name="firstname"]')?.focus({ preventScroll: true });
    } else if (!open && el.open) el.close();
    return () => void root.style.removeProperty('overflow');
  }, [open]);

  useEffect(() => {
    if (!sent) return;
    dialog.current?.scrollTo(0, 0);
    done.current?.focus({ preventScroll: true });
    // With reduced motion there is no bar to see running out: the visitor closes it.
    if (!bar.current?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = bar.current.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: SENT_MS, fill: 'forwards' });
    run.onfinish = () => close.current();
    clock.current = run;
    return () => run.cancel();
  }, [sent]);

  const closeButton = (look: string) => (
    <button type="button" aria-label={t('close')} onClick={onClose} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${look}`}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="h-4 w-4"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
    </button>
  );

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      data-quote-dialog
      onPointerEnter={() => clock.current?.pause()}
      onPointerLeave={() => clock.current?.playState === 'paused' && clock.current.play()}
      className={`m-auto max-h-[calc(100dvh-20px)] max-w-none overflow-y-auto overscroll-contain rounded-[24px] text-left ${sent ? 'w-[min(520px,calc(100vw-20px))] bg-white p-0' : 'w-[min(1120px,calc(100vw-20px))] bg-navy p-[clamp(12px,1.75vw,24px)]'} transition-[opacity,translate] duration-300 ease-out backdrop:bg-navy/70 backdrop:backdrop-blur-sm motion-reduce:transition-none starting:open:translate-y-4 starting:open:opacity-0`}
    >
      {sent ? (
        <div className="relative px-[clamp(20px,5vw,40px)] pb-[clamp(30px,5vw,42px)] pt-[clamp(34px,5vw,44px)] text-center">
          <div className="absolute right-3 top-3">{closeButton('bg-paper text-navy hover:bg-mint')}</div>
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint text-navy">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-8 w-8">{check}</svg>
          </span>
          <div role="status">
            <h3 ref={done} tabIndex={-1} className="mt-5 text-balance font-display text-[clamp(24px,2.2vw,30px)] font-semibold leading-tight tracking-[-0.02em] text-navy outline-none">{okTitle}</h3>
            <p className="mt-3 text-pretty text-[17px] leading-relaxed text-ink-soft">{okText}</p>
          </div>
          <span ref={bar} aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 origin-left bg-mint motion-reduce:hidden" />
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-4 px-2 pt-1">
            <h3 className="font-display text-[clamp(24px,2.6vw,38px)] font-semibold leading-tight tracking-[-0.03em] text-white">{title}</h3>
            {closeButton('bg-navy-soft text-white hover:bg-mint hover:text-navy')}
          </div>
          <div className="mt-[clamp(14px,1.6vw,22px)] grid gap-3 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-5">
            <div className="min-w-0 rounded-[20px] bg-white p-[clamp(18px,2.2vw,32px)] max-lg:order-2">{children}</div>
            <div className="min-w-0 rounded-[20px] bg-navy-soft p-[clamp(16px,1.7vw,24px)] text-white lg:sticky lg:top-0 lg:self-start">
              <h4 className="font-display text-[clamp(20px,1.6vw,24px)] font-semibold leading-tight tracking-[-0.02em] text-white max-lg:hidden">{summary.title}</h4>
              <ul className="mt-4 space-y-2 text-[16px] text-paper/90 max-lg:hidden lg:max-h-[max(160px,calc(100dvh-420px))] lg:overflow-y-auto lg:overscroll-contain">
                {summary.lines.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-mint">{check}</svg>
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{line}</span>
                  </li>
                ))}
              </ul>
              <div className="lg:mt-6" aria-live="polite">
                <p className="text-[16px] text-paper/85">{summary.priceLabel}</p>
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span className="font-display text-[clamp(26px,2.1vw,33px)] font-semibold leading-tight tracking-[-0.02em] text-white">{summary.price ?? '...'}</span>
                  <span className="text-[16px] text-paper/85">{summary.priceNote}</span>
                </p>
                {summary.extra?.map((e) => <p key={e.text} className={`mt-1 text-[16px] ${e.mint ? 'text-mint' : 'text-paper/85'}`}>{e.text}</p>)}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
