'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent, type WheelEvent } from 'react';

/** How long a slide stays before the next one moves in: calm, never a fairground. */
const STAY = 5000;

/**
 * A row of slides that moves on by itself while in view and starts over at the end. It stops for good once
 * the visitor swipes, scrolls sideways or uses a button; a mouse on it holds it for as long as it is there.
 */
export function useAutoSlide<Row extends HTMLElement>(count: number) {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<Row>(null);
  const [at, setAt] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  const go = useCallback((i: number) => {
    const el = row.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: calm ? 'auto' : 'smooth' });
  }, []);

  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const [a, b] = [el.children[0], el.children[1]] as HTMLElement[];
    const width = b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
    setAt(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / width))));
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    if (paused || held || !inView || count < 2) return;
    const next = setTimeout(() => go(atEnd ? 0 : at + 1), STAY);
    return () => clearTimeout(next);
  }, [paused, held, inView, at, atEnd, count, go]);

  return {
    box, row, at, atEnd, paused, setPaused,
    step: (i: number) => { setPaused(true); go(i); },
    rowProps: {
      onScroll,
      onWheel: (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setPaused(true); },
      onTouchStart: () => setPaused(true),
      onPointerEnter: (e: PointerEvent) => { if (e.pointerType === 'mouse') setHeld(true); },
      onPointerLeave: () => setHeld(false),
    },
  };
}
