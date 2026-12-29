'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { track } from '@/lib/analytics';
import type { DEMO_ROW, DemoCard } from '@/content/demo';

// The row starts at the page margin and runs on to the edge of the screen, so the
// next card always peeks in and shows that there is more.
const EDGE = 'max(clamp(20px, 4vw, 56px), calc((100vw - var(--container-site)) / 2 + 56px))';

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg aria-hidden viewBox="0 0 14 20" className={`h-4 w-3 ${back ? 'rotate-180' : ''}`} fill="none">
    <path d="M2.2 2.2L11.8 10L2.2 17.8" stroke="currentColor" strokeWidth="3" />
  </svg>
);

/** Horizontally scrolling cards, one per demo configurator. Swipe, scroll, arrow buttons or the Tab key. */
export function DemoRow({ cards, t, children }: { cards: DemoCard[]; t: (typeof DEMO_ROW)[string]; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => setAt({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const size = new ResizeObserver(measure);
    size.observe(el);
    return () => {
      el.removeEventListener('scroll', measure);
      size.disconnect();
    };
  }, []);

  const go = (by: number) => {
    const el = row.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: by * (card.offsetWidth + 20), behavior: smooth ? 'smooth' : 'auto' });
  };
  const arrow = 'flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-navy transition-colors hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-35';

  return (
    <>
      <div className="container-site flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>{children}</div>
        {!(at.start && at.end) && (
          <div className="hidden gap-3 md:flex">
            <button type="button" className={arrow} onClick={() => go(-1)} disabled={at.start} aria-label={t.prev}><Chevron back /></button>
            <button type="button" className={arrow} onClick={() => go(1)} disabled={at.end} aria-label={t.next}><Chevron /></button>
          </div>
        )}
      </div>
      <ul
        ref={row}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
      >
        {cards.map((c) => (
          <li key={c.id} className="group relative flex w-[min(82vw,600px)] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-white">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={c.image} alt="" fill sizes="(min-width:740px) 600px, 82vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
            </div>
            <div className="flex grow flex-col p-[clamp(20px,2vw,30px)]">
              <h3 className="font-display text-[clamp(22px,1.9vw,28px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{c.name}</h3>
              <p className="mt-2 text-[clamp(16px,1.15vw,18px)] leading-relaxed text-ink-soft">{c.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                {/* The whole card starts the demo; the link to the landing page lies on top of it. */}
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t.button}: ${c.name} (${t.tab})`}
                  onClick={() => track('configurator_demo_started', { product: c.id, from: 'demo_row' })}
                  className="btn btn-primary after:absolute after:inset-0"
                >
                  <svg aria-hidden viewBox="0 0 14 16" className="h-3.5 w-3" fill="currentColor"><path d="M0 1.2v13.6a1 1 0 0 0 1.5.86l11.7-6.8a1 1 0 0 0 0-1.72L1.5.34A1 1 0 0 0 0 1.2z" /></svg>
                  {t.button}
                </a>
                {c.more && (
                  <TrackedLink href={c.more} event="service_cta_clicked" eventParams={{ service: `configurator_${c.id}`, from: 'demo_row' }} aria-label={`${t.more}: ${c.name}`} className="relative z-10 py-2 font-semibold text-mint-deep underline underline-offset-4">
                    {t.more}
                  </TrackedLink>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
