'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { track } from '@/lib/analytics';
import { BOOKING_PROVIDER, bookingEmbedUrl } from '@/lib/booking';

/**
 * Booking calendar under the founder card. The calendar is a third party that sets
 * cookies, so nothing is loaded from it until the visitor asks for it (GDPR).
 */
export function BookingPanel() {
  const t = useTranslations('about.booking');
  const [src, setSrc] = useState('');

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        track('booking_completed');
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
          className="mt-5 h-[700px] w-full rounded-xl border border-[var(--line)] bg-white"
        />
      ) : (
        <>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => {
              setSrc(bookingEmbedUrl(window.location.hostname));
              track('booking_opened', { page: 'about' });
            }}
          >
            {t('button')} <span aria-hidden className="btn-arrow" />
          </button>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {t('notice', { provider: BOOKING_PROVIDER })}{' '}
            <Link href="/privacy" className="text-mint-deep underline underline-offset-4">
              {t('privacy')}
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
