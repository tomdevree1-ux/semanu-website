'use client';

import { useTranslations } from 'next-intl';
import { track } from '@/lib/analytics';
import { BOOKING_URL } from '@/lib/booking';

/** Contact page: the booking calendar in a new tab, so nothing of Calendly loads on the site. */
export function BookingCard() {
  const t = useTranslations('contact');
  return (
    <div className="mt-8 rounded-[28px] bg-white p-6 text-ink shadow-[var(--shadow-form)] sm:p-8">
      <h3 className="h3">{t('bookTitle')}</h3>
      <p className="mt-2 leading-relaxed text-ink-soft">{t('bookText')}</p>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5" onClick={() => track('booking_opened', { page: 'contact' })}>
        <svg aria-hidden width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3.5" width="14" height="12.5" rx="2.5" />
          <path d="M2 7.5h14M6 1.8v3.4M12 1.8v3.4" />
        </svg>
        {t('bookButton')} <span aria-hidden className="btn-arrow" />
      </a>
    </div>
  );
}
