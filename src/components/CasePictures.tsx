'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/** How long a picture stays, fade included. No buttons: it simply runs (Tom, 30 December 2026). */
const STAY = 3200;

/** Pictures taken from one viewpoint that fade into each other. Stands still off screen and without motion. */
export function CasePictures({ images, alt, sizes }: { images: string[]; alt: string; sizes: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [running, setRunning] = useState(false);
  // The other pictures load once the first one is there, so they never slow the page down.
  const [more, setMore] = useState(false);

  useEffect(() => {
    if (!box.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setMore(true);
    const seen = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0.3 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const next = setTimeout(() => setAt((at + 1) % images.length), STAY);
    return () => clearTimeout(next);
  }, [running, at, images.length]);

  return (
    <div ref={box} className="relative aspect-[3/2] overflow-hidden rounded-[24px] shadow-[var(--shadow-device)]">
      {images.map((src, i) =>
        i === 0 || more ? (
          // The first stays underneath, so nothing shines through during a fade.
          <Image key={src} src={src} alt={i === 0 ? alt : ''} data-current={i === at} fill priority={i === 0} loading={i === 0 ? undefined : 'eager'} sizes={sizes} className={`object-cover transition-opacity duration-[900ms] ease-in-out ${i === 0 || i === at ? 'opacity-100' : 'opacity-0'}`} />
        ) : null,
      )}
    </div>
  );
}
