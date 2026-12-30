// Measuring one page view for Statistiek in SEMANU OPS (30 December 2026): visible reading time,
// scroll depth and whether somebody really did something. No cookie and nothing stored on the
// device: the numbers live in memory and go to the edge function record-visit.

/** Reading without moving counts for a while; an open tab nobody looks at does not. */
export const IDLE_AFTER = 60;

/** How far the bottom of the screen got, in percent of the page. */
export function scrollDepth(scrollY: number, viewport: number, page: number): number {
  if (page <= viewport) return 100;
  return Math.max(0, Math.min(100, Math.round(((scrollY + viewport) / page) * 100)));
}

/** The mark in our own links: ?from=mail, ?from=signature, ?from=mail.<demo>, or the usual campaign parameters. */
export function linkMark(search: string): string {
  const q = new URLSearchParams(search);
  if (q.get('gclid')) return 'ads';
  if (/^e?-?mail$/i.test(q.get('utm_medium') ?? '')) return 'mail';
  return (q.get('from') ?? q.get('utm_source') ?? '').slice(0, 70);
}

/** Requests that count as a result, by the name analytics.ts gives them. */
export const GOALS: Record<string, string> = {
  contact_request_submitted: 'contact',
  configurator_quote_requested: 'configurator_quote',
  erp_quote_requested: 'erp_quote',
  booking_completed: 'booking',
};
export const GOAL_EVENT = 'semanu-goal';
