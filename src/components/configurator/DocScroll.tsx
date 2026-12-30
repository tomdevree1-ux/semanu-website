'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { ExportDoc } from '@/content/configurators/types';

type Labels = { previous: string; next: string; enlarge: string; close: string };
const LABELS: Record<string, Labels> = {
  nl: { previous: 'Vorig document', next: 'Volgend document', enlarge: 'Vergroten', close: 'Sluiten' },
  en: { previous: 'Previous document', next: 'Next document', enlarge: 'Enlarge', close: 'Close' },
  de: { previous: 'Vorheriges Dokument', next: 'Nächstes Dokument', enlarge: 'Vergrößern', close: 'Schließen' },
  fr: { previous: 'Document précédent', next: 'Document suivant', enlarge: 'Agrandir', close: 'Fermer' },
  es: { previous: 'Documento anterior', next: 'Documento siguiente', enlarge: 'Ampliar', close: 'Cerrar' },
};
const ROUND = 'flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-navy transition-colors hover:border-navy disabled:opacity-35 disabled:hover:border-[var(--line)]';
const Chevron = ({ back }: { back?: boolean }) => (
  <svg aria-hidden viewBox="0 0 14 20" className={`h-4 w-3 ${back ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 2.5L11 10L3 17.5" /></svg>
);

/** The documents a configurator exports, side by side: swipe, scroll or use the arrows. A click shows the whole page. */
export function DocScroll({ docs, locale, sizes }: { docs: ExportDoc[]; locale: string; sizes: string }) {
  const t = LABELS[locale] ?? LABELS.en;
  const row = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<ExportDoc | null>(null);

  const go = (i: number) => {
    const el = row.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: calm ? 'auto' : 'smooth' });
  };
  const onScroll = () => {
    const el = row.current;
    if (el) setAt(Math.min(docs.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  };
  const enlarge = (d: ExportDoc) => {
    setOpen(d);
    dialog.current?.showModal();
  };

  return (
    <div className="min-w-0">
      <ul ref={row} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto rounded-[16px] border border-[var(--line)] bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {docs.map((d) => (
          <li key={d.src} className="w-full shrink-0 snap-start snap-always">
            <button type="button" onClick={() => enlarge(d)} aria-label={`${t.enlarge}: ${d.name}`} className="relative block aspect-[3/2] w-full cursor-zoom-in">
              <Image src={d.src} alt={d.alt} fill sizes={sizes} className="object-contain" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-[clamp(16px,1.15vw,18px)] font-semibold text-navy">
          {docs[at].name} <span className="font-normal text-ink-soft">{at + 1}/{docs.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label={t.previous} disabled={at === 0} onClick={() => go(at - 1)} className={ROUND}><Chevron back /></button>
          <button type="button" aria-label={t.next} disabled={at === docs.length - 1} onClick={() => go(at + 1)} className={ROUND}><Chevron /></button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={open?.name}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="m-auto max-h-[94svh] w-[min(1200px,94vw)] overflow-auto rounded-[20px] bg-white p-0 backdrop:bg-navy/70"
      >
        {open && (
          <>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-white px-5 py-3">
              <p className="text-[18px] font-semibold text-navy">{open.name}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-[var(--line)] px-4 py-2 text-[16px] font-medium text-navy hover:border-navy">{t.close}</button>
            </div>
            {/* The page as it is exported, at its own proportions. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.full ?? open.src} alt={open.alt} className="block h-auto w-full" />
          </>
        )}
      </dialog>
    </div>
  );
}
