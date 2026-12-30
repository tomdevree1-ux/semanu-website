'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ACTIONS, optedOut, postVisit as post, VISIT_URL } from '@/lib/visit-client';
import { GOAL_EVENT, IDLE_AFTER, linkMark, scrollDepth } from '@/lib/visit-measure';

// Cookieless visitor count for the SEMANU OPS dashboard (Statistiek, Websitebezoek).
// A message on arrival and one on leaving (reading time, scroll depth, source; December 2026) to the
// record-visit edge function, which hashes IP + browser with a daily salt and stores no raw IP and
// no cookie. See visit-client.ts for the address and who is skipped.
/** What the browser says about itself: a time zone for the country, and signs of a program. */
function browserFacts() {
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch {
    /* unknown */
  }
  return { zone, wd: navigator.webdriver === true, langs: navigator.languages?.length ?? 0 };
}

export function VisitBeacon() {
  const pathname = usePathname();
  useEffect(() => {
    if (!VISIT_URL || !pathname || optedOut() || !crypto.randomUUID) return;
    // A page of our own says nothing about where somebody came from, but a demo on the same domain
    // does: the server tells them apart.
    const view = { id: crypto.randomUUID(), path: pathname, referer: document.referrer, from: linkMark(location.search), ...browserFacts() };
    let sec = 0;
    let quiet = 0;
    let scr = 0;
    let act = false;
    let goal = '';
    let last = '';

    const measure = () => {
      scr = Math.max(scr, scrollDepth(window.scrollY, window.innerHeight, document.documentElement.scrollHeight));
    };
    const send = () => {
      const now = JSON.stringify([sec, scr, act, goal]);
      if (now === last) return;
      post({ ...view, sec, scr, act, goal, again: last !== '' });
      last = now;
    };
    const onAction = (e: Event) => {
      if (!e.isTrusted) return;
      act = true;
      quiet = 0;
    };
    const onScroll = () => { quiet = 0; measure(); };
    const onHidden = () => { if (document.visibilityState === 'hidden') send(); };
    const onGoal = (e: Event) => { goal = String((e as CustomEvent).detail); send(); };

    send();
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible' || quiet >= IDLE_AFTER) return;
      sec += 1;
      quiet += 1;
      if (sec === 1) measure();
      // Phones do not always say goodbye: keep the main points early on.
      if (sec === 6 || sec === 30) send();
    }, 1000);
    ACTIONS.forEach((k) => document.addEventListener(k, onAction, { capture: true, passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onHidden);
    window.addEventListener('pagehide', send);
    window.addEventListener(GOAL_EVENT, onGoal);
    return () => {
      window.clearInterval(timer);
      ACTIONS.forEach((k) => document.removeEventListener(k, onAction, { capture: true }));
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onHidden);
      window.removeEventListener('pagehide', send);
      window.removeEventListener(GOAL_EVENT, onGoal);
      send();
    };
  }, [pathname]);
  return null;
}
