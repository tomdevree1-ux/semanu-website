'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { SlideButtons } from '@/components/SlideButtons';
import { useAutoSlide } from '@/components/useAutoSlide';
import type { ExportDoc } from '@/content/configurators/types';

type Labels = { previous: string; next: string; enlarge: string; close: string; pause: string; play: string };
const LABELS: Record<string, Labels> = {
  nl: { previous: 'Vorig document', next: 'Volgend document', enlarge: 'Vergroten', close: 'Sluiten', pause: 'Pauzeer', play: 'Speel af' },
  en: { previous: 'Previous document', next: 'Next document', enlarge: 'Enlarge', close: 'Close', pause: 'Pause', play: 'Play' },
  de: { previous: 'Vorheriges Dokument', next: 'Nächstes Dokument', enlarge: 'Vergrößern', close: 'Schließen', pause: 'Anhalten', play: 'Abspielen' },
  fr: { previous: 'Document précédent', next: 'Document suivant', enlarge: 'Agrandir', close: 'Fermer', pause: 'Pause', play: 'Lecture' },
  es: { previous: 'Documento anterior', next: 'Documento siguiente', enlarge: 'Ampliar', close: 'Cerrar', pause: 'Pausar', play: 'Reproducir' },
};

/**
 * The documents a configurator exports, side by side. They slide on by themselves while in view, until the visitor
 * swipes, scrolls or uses a button; a mouse on them holds them for as long as it is there. A click shows the whole page.
 */
export function DocScroll({ docs, locale, sizes }: { docs: ExportDoc[]; locale: string; sizes: string }) {
  const t = LABELS[locale] ?? LABELS.en;
  const { box, row, at, paused, setPaused, step, rowProps } = useAutoSlide<HTMLUListElement>(docs.length);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<ExportDoc | null>(null);

  const enlarge = (d: ExportDoc) => {
    setPaused(true);
    setOpen(d);
    dialog.current?.showModal();
  };

  return (
    <div ref={box} className="min-w-0">
      <ul ref={row} {...rowProps} className="flex snap-x snap-mandatory overflow-x-auto rounded-[16px] border border-[var(--line)] bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {docs.map((d) => (
          <li key={d.src} className="w-full shrink-0 snap-start snap-always">
            <button type="button" onClick={() => enlarge(d)} aria-label={`${t.enlarge}: ${d.name}`} className="relative block aspect-[3/2] w-full cursor-zoom-in">
              {d.wholePage && d.full ? (
                <span className="absolute inset-0 flex items-center justify-center bg-paper">
                  <Image src={d.full} alt={d.alt} width={1500} height={2121} sizes={sizes} className="h-[94%] w-auto max-w-none shrink-0 rounded-[4px] bg-white shadow-[0_10px_30px_rgb(22_35_61/0.14)]" />
                </span>
              ) : (
                <Image src={d.src} alt={d.alt} fill sizes={sizes} className="object-contain" />
              )}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-[clamp(16px,1.15vw,18px)] font-semibold text-navy">
          {docs[at].name} <span className="font-normal text-ink-soft">{at + 1}/{docs.length}</span>
        </p>
        <SlideButtons labels={t} first={at === 0} last={at === docs.length - 1} paused={paused} onPause={() => setPaused(!paused)} onBack={() => step(at - 1)} onNext={() => step(at + 1)} />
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
