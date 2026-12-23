/**
 * Online booking page shown on the about page. Works with Calendly and with a Google
 * Calendar appointment schedule: to switch, replace BOOKING_URL with the link Google
 * gives under "Website embed > Inline booking page" (the src of its iframe) and update
 * the provider list in content/legal/privacy.*.md. The CSP already allows both.
 */
export const BOOKING_URL = 'https://calendly.com/semanu/30min';

const isCalendly = BOOKING_URL.startsWith('https://calendly.com/');

export const BOOKING_PROVIDER = isCalendly ? 'Calendly' : 'Google';

/** URL for the iframe, in the house colours where the provider supports it. */
export function bookingEmbedUrl(host: string): string {
  if (!isCalendly) return BOOKING_URL;
  const q = new URLSearchParams({
    embed_type: 'Inline',
    embed_domain: host,
    hide_event_type_details: '1',
    primary_color: '0a7359',
    text_color: '16233d',
  });
  return `${BOOKING_URL}?${q}`;
}
