// What the two statistics of our own share in the browser: page views (VisitBeacon) and the use of
// the price calculators (calc-measure). No cookie; both go to the edge function record-visit.
// next.config.mjs picks the address: live to production, acc to the staging database.
export const VISIT_URL = process.env.VISIT_ENDPOINT ?? '';
const NOTRACK_KEY = 'semanu-notrack';
export const ACTIONS = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

/** The owner (?notrack=1, same flag as Analytics) and visitors with Global Privacy Control. */
export function optedOut(): boolean {
  try {
    const mark = new URLSearchParams(location.search).get('notrack');
    if (mark === '1' || (mark !== '0' && localStorage.getItem(NOTRACK_KEY) === '1')) return true;
  } catch {
    /* storage blocked: count normally */
  }
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function postVisit(message: object) {
  const body = JSON.stringify(message);
  try {
    if (!navigator.sendBeacon?.(VISIT_URL, new Blob([body], { type: 'text/plain' }))) {
      void fetch(VISIT_URL, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } });
    }
  } catch {
    /* statistics must never break the page */
  }
}
