'use client';

import { createContext, useContext, useEffect, useRef, type RefObject } from 'react';
import { itemChanges, type CalcEvent, type CalcItem, type CalcItems, type CalcRow, type CalcTool } from '@/lib/calc-measure';
import { ACTIONS, optedOut, postVisit, VISIT_URL } from '@/lib/visit-client';
import { IDLE_AFTER } from '@/lib/visit-measure';

export type CalcLog = (type: CalcEvent, more?: { step?: string; code?: string } & Partial<CalcItem>) => void;
const LogContext = createContext<CalcLog>(() => {});
export const CalcLogProvider = LogContext.Provider;
/** For the parts inside a calculator: the wizard in the ERP and the quote form. */
export const useCalcLog = () => useContext(LogContext);

/** Rows wait this long for company; a step, the form or leaving the page sends them at once. */
const WAIT_MS = 3000;
const LATER: CalcEvent[] = ['add', 'remove', 'change', 'price'];
/** More than anybody clicks; the database has the same limit. */
const MAX_ROWS = 400;

/**
 * Measures one calculation: when it came into view, the steps, the choices, the price range and the
 * form. The builder passes what it shows; every difference becomes a row.
 */
export function useCalcMeasure({ tool, root, step, items, band }: {
  tool: CalcTool;
  root: RefObject<HTMLElement | null>;
  /** Fixed name of the step on screen. */
  step: string;
  items: CalcItems;
  /** Range of the price on screen, nothing while there is none. */
  band?: string;
}): CalcLog {
  const state = useRef({ id: '', n: 0, rows: [] as CalcRow[], began: 0, sec: 0, quiet: 0, step, items: {} as CalcItems, band: '', timer: 0 });

  const flush = useRef(() => {
    const s = state.current;
    window.clearTimeout(s.timer);
    s.timer = 0;
    if (!s.id || !s.rows.length) return;
    postVisit({ calc: { id: s.id, tool, path: location.pathname, now: Date.now() - s.began }, events: s.rows });
    s.rows = [];
  });

  const log = useRef<CalcLog>((type, more = {}) => {
    const s = state.current;
    if (!s.id || s.n >= MAX_ROWS) return;
    if (more.step) s.step = more.step;
    s.n += 1;
    s.rows.push({ n: s.n, type, ms: Date.now() - s.began, sec: s.sec, ...more, step: s.step });
    if (!LATER.includes(type)) flush.current();
    else if (!s.timer) s.timer = window.setTimeout(flush.current, WAIT_MS);
  });

  useEffect(() => {
    const el = root.current;
    if (!el || !VISIT_URL || optedOut() || !crypto.randomUUID || !('IntersectionObserver' in window)) return;
    const s = state.current;
    const send = flush.current;
    const seen = new IntersectionObserver((entries) => {
      if (s.id || !entries.some((e) => e.isIntersecting)) return;
      s.id = crypto.randomUUID();
      s.began = Date.now();
      log.current('seen');
      seen.disconnect();
    }, { rootMargin: '-25% 0px -25% 0px' });
    seen.observe(el);
    // Seconds with the page in view and somebody at it, as in VisitBeacon.
    const clock = window.setInterval(() => {
      if (!s.id || document.visibilityState !== 'visible' || s.quiet >= IDLE_AFTER) return;
      s.sec += 1;
      s.quiet += 1;
    }, 1000);
    const onAction = () => { s.quiet = 0; };
    const onHidden = () => { if (document.visibilityState === 'hidden') send(); };
    ACTIONS.forEach((k) => document.addEventListener(k, onAction, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', onHidden);
    window.addEventListener('pagehide', send);
    return () => {
      seen.disconnect();
      window.clearInterval(clock);
      ACTIONS.forEach((k) => document.removeEventListener(k, onAction, { capture: true }));
      document.removeEventListener('visibilitychange', onHidden);
      window.removeEventListener('pagehide', send);
      send();
    };
  }, [root]);

  // Without modules the ERP goes back to its first step by itself.
  useEffect(() => { state.current.step = step; }, [step]);

  const key = JSON.stringify(items);
  useEffect(() => {
    const s = state.current;
    const now = JSON.parse(key) as CalcItems;
    itemChanges(s.items, now).forEach(({ type, code, item }) => log.current(type, { code, ...item }));
    s.items = now;
  }, [key]);

  useEffect(() => {
    const s = state.current;
    if (!band || band === s.band) return;
    s.band = band;
    log.current('price', { choice: band });
  }, [band]);

  return log.current;
}
