'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { track } from '@/lib/analytics';
import { BOOKING_CONSENT_KEY, BOOKING_ORIGIN, bookingEmbedUrl } from '@/lib/booking';

const DEFAULT_HEIGHT = 604;

function hasConsent(): boolean {
  try {
    return localStorage.getItem(BOOKING_CONSENT_KEY) === '1';
  } catch {
    return false;
  }
}

/** Booking calendar under the founder card; see lib/booking.ts for the consent rule. */
export function BookingPanel() {
  const t = useTranslations('about.booking');
  const [src, setSrc] = useState('');
  const [height, setHeight] = useState(DEFAULT_HEIGHT);

  // Show the calendar straight away with consent, also when it is given on this page;
  // take it away again when consent is withdrawn.
  useEffect(() => {
    const host = window.location.hostname;
    if (hasConsent()) setSrc(bookingEmbedUrl(host, true));
    const onConsent = (e: Event) => {
      setSrc((e as CustomEvent).detail === 'all' ? bookingEmbedUrl(host, true) : '');
    };
    window.addEventListener('semanu-consent', onConsent);
    return () => window.removeEventListener('semanu-consent', onConsent);
  }, []);

  // Calendly reports the height of each step, so the frame never scrolls inside the page.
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

  return (
    <div className="p-6 text-ink sm:p-7">
      <h2 className="h3">{t('title')}</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">{t('text')}</p>
      {src ? (
        <iframe
          src={src}
          title={t('iframeTitle')}
          style={{ height }}
          className="mt-5 w-full rounded-xl border border-[var(--line)] bg-white"
        />
      ) : (
        <button
          type="button"
          className="btn btn-primary mt-5"
          onClick={() => {
            setSrc(bookingEmbedUrl(window.location.hostname, false));
            track('booking_opened', { page: 'about' });
          }}
        >
          {t('button')} <span aria-hidden className="btn-arrow" />
        </button>
      )}
    </div>
  );
}
