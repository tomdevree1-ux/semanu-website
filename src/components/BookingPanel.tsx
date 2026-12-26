'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { track } from '@/lib/analytics';
import { FOUNDER_EMAIL } from '@/lib/contact';
import { BOOKING_CONSENT_KEY, BOOKING_ORIGIN, bookingEmbedUrl } from '@/lib/booking';

const DEFAULT_HEIGHT = 604;

function hasConsent(): boolean {
  try {
    return localStorage.getItem(BOOKING_CONSENT_KEY) === '1';
  } catch {
    return false;
  }
}

/** The booking calendar in a dialog. Calendly only loads after a click. */
export function useBooking(page: string): { open: () => void; dialog: React.ReactNode } {
  const t = useTranslations('about.booking');
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState('');
  const [height, setHeight] = useState(DEFAULT_HEIGHT);

  // Calendly reports the height of each step; the dialog itself stops at the window height.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== BOOKING_ORIGIN) return;
      if (e.data?.event === 'calendly.event_scheduled') track('booking_completed');
      if (e.data?.event === 'calendly.page_height') {
        const h = parseInt(e.data.payload?.height, 10);
        if (h > 300) setHeight(Math.min(h + 2, 1400));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const open = () => {
    setSrc(bookingEmbedUrl(window.location.hostname, hasConsent()));
    ref.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    track('booking_opened', { page });
  };
  const onClose = () => {
    document.documentElement.style.overflow = '';
    setSrc('');
    setHeight(DEFAULT_HEIGHT);
  };

  const dialog = (
    /* A click on the backdrop lands on the dialog element itself. */
    <dialog
      ref={ref}
      aria-label={t('iframeTitle')}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] overflow-hidden rounded-2xl bg-white p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="flex items-center justify-between gap-4 bg-navy px-6 py-4 text-white">
        <p className="font-semibold">{t('button')}</p>
        <button
          type="button"
          aria-label={t('close')}
          onClick={() => ref.current?.close()}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-white/15"
        >
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
      </div>
      {src && (
        <iframe
          src={src}
          title={t('iframeTitle')}
          style={{ height }}
          className="block max-h-[calc(100dvh-2rem-68px)] w-full border-0 bg-white"
        />
      )}
    </dialog>
  );
  return { open, dialog };
}

/** Mail and booking buttons under the founder card. */
export function BookingPanel() {
  const t = useTranslations('about.booking');
  const { open, dialog } = useBooking('about');

  return (
    <div className="p-6 text-ink sm:p-7">
      <h2 className="h3">{t('title')}</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">{t('text')}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={open}>
          {t('button')} <span aria-hidden className="btn-arrow" />
        </button>
        <a
          href={`mailto:${FOUNDER_EMAIL}?subject=${encodeURIComponent(t('mailSubject'))}`}
          className="btn btn-ghost-ink"
          onClick={() => track('email_click', { page: 'about' })}
        >
          {t('mail')}
        </a>
      </div>

      {dialog}
    </div>
  );
}
