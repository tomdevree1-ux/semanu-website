'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { track } from '@/lib/analytics';
import type { DEMO_ROW, DemoCard } from '@/content/demo';
import { useMarquee } from './useMarquee';

type Texts = (typeof DEMO_ROW)[string];

// The first card starts at the page margin; the band itself runs from edge to edge.
const EDGE = 'max(clamp(20px, 4vw, 56px), calc((100vw - var(--container-site)) / 2 + 56px))';
const CARD_VW = 74;
const CARD_MAX = 480;
const CARD = `min(${CARD_VW}vw, ${CARD_MAX}px)`;
const GAP = 16;
// Beside the page menu (PageNav: marks from 1200 px, names from 1760 px) the band starts to the
// right of it and dissolves there, so no card ever slides underneath the menu.
const BESIDE_MENU =
  'min-[1200px]:[--menu:48px] min-[1760px]:[--menu:200px] min-[1200px]:[mask-image:linear-gradient(to_right,transparent,#000_16px)] min-[1760px]:[mask-image:linear-gradient(to_right,transparent,#000_36px)]';

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg aria-hidden viewBox="0 0 14 20" className={`h-4 w-3 ${back ? 'rotate-180' : ''}`} fill="none">
    <path d="M2.2 2.2L11.8 10L2.2 17.8" stroke="currentColor" strokeWidth="3" />
  </svg>
);

/** `copy`: a repeat of a card, for the endless band. Clickable, but not there for keyboard and screen reader. */
function Card({ card: c, t, copy }: { card: DemoCard; t: Texts; copy: boolean }) {
  const tabIndex = copy ? -1 : undefined;
  return (
    <li aria-hidden={copy || undefined} style={{ width: CARD }} className="group relative flex shrink-0 flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-white">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={c.image} alt="" fill draggable={false} sizes="(min-width:650px) 480px, 74vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
      </div>
      <div className="flex grow flex-col p-[clamp(18px,1.6vw,24px)]">
        <h3 className="font-display text-[clamp(20px,1.5vw,23px)] font-semibold leading-tight tracking-[-0.02em] text-navy">{c.name}</h3>
        <p className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{c.text}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
          {/* The whole card starts the demo; the link to the landing page lies on top of it. */}
          <a
            href={c.href}
            target="_blank"
            rel="noopener"
            tabIndex={tabIndex}
            aria-label={`${t.button}: ${c.name} (${t.tab})`}
            onClick={() => track('configurator_demo_started', { product: c.id, from: 'demo_row' })}
            className="btn btn-primary active:!transform-none after:absolute after:inset-0"
          >
            <svg aria-hidden viewBox="0 0 14 16" className="h-3.5 w-3" fill="currentColor"><path d="M0 1.2v13.6a1 1 0 0 0 1.5.86l11.7-6.8a1 1 0 0 0 0-1.72L1.5.34A1 1 0 0 0 0 1.2z" /></svg>
            {t.button}
          </a>
          {c.more && (
            <TrackedLink href={c.more} tabIndex={tabIndex} event="service_cta_clicked" eventParams={{ service: `configurator_${c.id}`, from: 'demo_row' }} aria-label={`${t.more}: ${c.name}`} className="relative z-10 py-2 font-semibold text-mint-deep underline underline-offset-4">
              {t.more}
            </TrackedLink>
          )}
        </div>
      </div>
    </li>
  );
}

/** Endless band of cards, one per demo configurator, drifting from right to left (Tom, 29 December 2026). */
export function DemoRow({ cards, t, besideMenu, children }: { cards: DemoCard[]; t: Texts; besideMenu: boolean; children: ReactNode }) {
  const band = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);
  // One set in front, the real one, and enough behind it to fill the widest screen.
  const [sets, setSets] = useState(3);
  const step = useMarquee(band, cards.length, paused);

  useEffect(() => {
    const fill = () => {
      const set = cards.length * (Math.min((window.innerWidth * CARD_VW) / 100, CARD_MAX) + GAP);
      setSets(2 + Math.ceil(window.innerWidth / set));
    };
    fill();
    window.addEventListener('resize', fill);
    return () => window.removeEventListener('resize', fill);
  }, [cards.length]);

  const round = 'flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line-strong)] bg-white text-navy transition-colors hover:bg-navy hover:text-white';

  return (
    <>
      <div className="container-site flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>{children}</div>
        <div className="flex gap-3">
          <button type="button" className={`${round} motion-reduce:hidden`} onClick={() => setPaused((p) => !p)} aria-label={paused ? t.play : t.pause}>
            <svg aria-hidden viewBox="0 0 14 16" className="h-4 w-3.5" fill="currentColor">
              {paused ? <path d="M1 1.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 1 1.2z" /> : <path d="M2 1h3.4v14H2zM8.6 1H12v14H8.6z" />}
            </svg>
          </button>
          <button type="button" className={round} onClick={() => step(-1)} aria-label={t.prev}><Chevron back /></button>
          <button type="button" className={round} onClick={() => step(1)} aria-label={t.next}><Chevron /></button>
        </div>
      </div>
      <div
        className={`mt-10 cursor-grab touch-pan-y select-none overflow-hidden data-[dragging]:cursor-grabbing data-[dragging]:[&_a]:pointer-events-none ${besideMenu ? BESIDE_MENU : ''}`}
        style={{ marginLeft: 'var(--menu, 0px)' }}
      >
        <ul
          ref={band}
          className="flex w-max will-change-transform"
          style={{ gap: GAP, marginLeft: `calc(${EDGE} - var(--menu, 0px))`, transform: `translate3d(calc(${-cards.length} * (${CARD} + ${GAP}px)), 0, 0)` }}
        >
          {Array.from({ length: sets }, (_, s) => cards.map((c) => <Card key={`${s}-${c.id}`} card={c} t={t} copy={s !== 1} />))}
        </ul>
      </div>
    </>
  );
}
