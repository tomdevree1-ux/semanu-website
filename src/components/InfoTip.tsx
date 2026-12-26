'use client';

import { useEffect, useId, useRef, useState } from 'react';

const WIDTH = 280;
const EDGE = 12;

/**
 * An i behind a word with the explanation in a bubble: on hover, on keyboard focus and
 * on a tap. The bubble is a popover, so no frame around it can cut it off. The text is
 * always in the HTML.
 */
export function InfoTip({ label, text }: { label: string; text: string }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);
  const [open, setOpen] = useState(false);
  const show = (on: boolean, wait = 0) => {
    window.clearTimeout(timer.current);
    if (wait) timer.current = window.setTimeout(() => setOpen(on), wait);
    else setOpen(on);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const el = bubble.current;
    const from = button.current;
    if (!open || !el?.showPopover || !from) return;
    el.showPopover();
    const r = from.getBoundingClientRect();
    const width = Math.min(WIDTH, window.innerWidth - EDGE * 2);
    el.style.width = `${width}px`;
    el.style.left = `${Math.max(EDGE, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - EDGE))}px`;
    const below = r.bottom + 8;
    el.style.top = `${below + el.offsetHeight + EDGE > window.innerHeight ? r.top - 8 - el.offsetHeight : below}px`;
    const close = () => setOpen(false);
    const outside = (e: PointerEvent) => { if (!from.contains(e.target as Node) && !el.contains(e.target as Node)) close(); };
    // Escape closes the bubble only, not the window around it.
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key, true);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      el.hidePopover();
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key, true);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  return (
    <span
      className="relative z-10 inline-flex"
      onPointerEnter={(e) => e.pointerType === 'mouse' && show(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && show(false, 150)}
    >
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-describedby={id}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && show(true)}
        onBlur={() => show(false)}
        onClick={(e) => show((e.nativeEvent as PointerEvent).pointerType === 'touch' ? !open : true)}
        className="relative flex h-6 w-6 items-center justify-center rounded-full text-mint-deep transition-colors before:absolute before:-inset-2.5 hover:text-navy"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden className="h-5 w-5"><circle cx="10" cy="10" r="8" /><path d="M10 9.25v4.5M10 6.25v.01" /></svg>
      </button>
      <span ref={bubble} id={id} role="tooltip" popover="manual" className="fixed inset-auto m-0 rounded-[14px] border border-[var(--line-strong)] bg-white px-4 py-3 text-left font-sans text-[16px] font-normal leading-relaxed tracking-normal text-navy shadow-[0_10px_30px_rgba(22,35,61,0.16)]">{text}</span>
    </span>
  );
}
