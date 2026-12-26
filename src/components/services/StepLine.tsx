'use client';

import { useEffect, useRef, useState } from 'react';

type Step = { title: string; text: string };

/** Time the dot takes from one step to the next, and how long it rests on the last one. */
const PACE = 1100;
const REST = 2400;

/**
 * Steps on one continuous line. Once in view, a dot travels along it and each
 * number lights up as the dot arrives; after the last step the line goes on
 * dashed and the dot starts over, for as long as the steps are in view.
 * Moving the mouse over a step sends the dot there; it moves on after a rest.
 * Vertical on small screens.
 * Without motion (or script) every step simply is lit.
 */
export function StepLine({ steps }: { steps: Step[] }) {
  const last = steps.length - 1;
  const [at, setAt] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAt((cur) => (cur === last ? 0 : cur));
        setPlaying(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [last]);

  useEffect(() => {
    if (!playing || held) return;
    const next = setTimeout(() => setAt(at >= last ? 0 : at + 1), at >= last ? REST : PACE);
    return () => clearTimeout(next);
  }, [playing, held, at, last]);

  // A mouse that just lies on the line never stops the dot for good.
  useEffect(() => {
    if (!held) return;
    const release = setTimeout(() => setHeld(0), REST);
    return () => clearTimeout(release);
  }, [held]);

  function pointAt(i: number) {
    if (held && i === at) return;
    setHeld(Date.now());
    setAt(i);
  }

  const share = 100 / steps.length;
  return (
    <ol ref={list} onPointerLeave={() => setHeld(0)} className="relative mt-[clamp(28px,3vw,48px)] lg:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {/* The line, from the first number to the last, and the dot on it. */}
      <li aria-hidden role="presentation" className="pointer-events-none absolute inset-x-0 top-0 hidden h-12 lg:block">
        <span className="absolute left-6 top-[23px] h-[3px] rounded-full bg-[var(--line-strong)]" style={{ width: `${share * last}%` }} />
        <span className="absolute left-6 top-[23px] h-[3px] rounded-full bg-mint-deep transition-[width] duration-500 ease-in-out motion-reduce:transition-none" style={{ width: `${share * at}%` }} />
        <span className="absolute right-0 top-[23px] border-t-[3px] border-dashed border-[var(--line-strong)]" style={{ left: `calc(${share * last}% + 60px)` }} />
        <span className="absolute top-[15px] h-5 w-5 rounded-full bg-mint shadow-[0_0_0_6px_rgb(147_230_190/0.35)] transition-[left] duration-500 ease-in-out motion-reduce:transition-none" style={{ left: `calc(${share * at}% + 14px)` }} />
      </li>
      {steps.map((s, i) => {
        const lit = i <= at;
        return (
          <li key={s.title} onPointerMove={(e) => e.pointerType === 'mouse' && pointAt(i)} className="relative flex gap-5 pb-9 last:pb-0 lg:block lg:pb-0 lg:pr-6">
            {i < last && (
              <span aria-hidden className="absolute bottom-0 left-[22.5px] top-12 w-[3px] bg-[var(--line-strong)] lg:hidden">
                <span className={`absolute inset-0 origin-top bg-mint-deep transition-transform duration-500 ease-in-out motion-reduce:transition-none ${i < at ? 'scale-y-100' : 'scale-y-0'}`} />
              </span>
            )}
            <span
              aria-hidden
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-[19px] font-semibold transition-[background-color,border-color,color,box-shadow] duration-300 motion-reduce:transition-none ${
                lit ? 'border-mint-deep bg-mint-deep text-white delay-[350ms]' : 'border-[var(--line-strong)] bg-white text-ink-soft'
              } ${i === at ? 'shadow-[0_0_0_7px_rgb(147_230_190/0.45)]' : ''}`}
            >
              {i + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="font-display text-[clamp(20px,1.7vw,26px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{s.title}</h3>
              <p className="mt-2 text-[clamp(16px,1.15vw,17px)] leading-relaxed text-ink-soft">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
