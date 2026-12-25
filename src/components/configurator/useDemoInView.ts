'use client';

import { useEffect, type RefObject } from 'react';

const inView = new Set<Element>();

/**
 * Marks the page while an interactive demo is on screen (data-demo-in-view on
 * <html>), so floating buttons can step aside on a phone. The top 80px sit
 * behind the site header and do not count.
 */
export function useDemoInView(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mark = (visible: boolean) => {
      if (visible) inView.add(el);
      else inView.delete(el);
      document.documentElement.toggleAttribute('data-demo-in-view', inView.size > 0);
    };
    const observer = new IntersectionObserver((entries) => mark(entries[entries.length - 1].isIntersecting), { rootMargin: '-80px 0px 0px 0px' });
    observer.observe(el);
    return () => {
      observer.disconnect();
      mark(false);
    };
  }, [ref]);
}
