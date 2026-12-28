'use client';

import { useEffect, useRef, useState } from 'react';

/** Time the dot takes from one step to the next, and how long it rests on the last one. */
const PACE = 1100;
const REST = 2400;

/**
 * Which step of a line is reached. Runs while the list is in view and starts over after a rest.
 * Without motion (or script) it stays at the last step, so everything simply is lit.
 */
export function useStepRun(count: number) {
  const last = count - 1;
  const [at, setAt] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAt((cur) => (cur === last ? 0 : cur));
        setPlaying(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [last]);

  useEffect(() => {
    if (!playing || held) return;
    const next = setTimeout(() => setAt(at >= last ? 0 : at + 1), at >= last ? REST : PACE);
    return () => clearTimeout(next);
  }, [playing, held, at, last]);

  // A mouse that just lies on the line never stops the dot for good.
  useEffect(() => {
    if (!held) return;
    const release = setTimeout(() => setHeld(0), REST);
    return () => clearTimeout(release);
  }, [held]);

  function pointAt(i: number) {
    if (held && i === at) return;
    setHeld(Date.now());
    setAt(i);
  }

  return { list, at, pointAt, release: () => setHeld(0) };
}
