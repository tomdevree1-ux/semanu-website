/**
 * Online booking calendar on the about page and in the configurator price (Calendly). It sets third-party cookies, so it
 * only loads after a click on the booking button. Visitors who accepted all cookies in a
 * banner that names it skip Calendly's own cookie question; everyone else gets that question.
 */
export const BOOKING_URL = 'https://calendly.com/semanu/30min';

export const BOOKING_ORIGIN = 'https://calendly.com';

/**
 * Set by the cookie banner on "accept all". Separate from the consent cookie because
 * choices made before 23 December 2026 came from a banner that did not mention the calendar.
 */
export const BOOKING_CONSENT_KEY = 'semanu-agenda';

export function bookingEmbedUrl(host: string, consented: boolean): string {
  const q = new URLSearchParams({
    embed_type: 'Inline',
    embed_domain: host,
    hide_event_type_details: '1',
    primary_color: '0a7359',
    text_color: '16233d',
  });
  if (consented) q.set('hide_gdpr_banner', '1');
  return `${BOOKING_URL}?${q}`;
}
