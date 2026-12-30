'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/** How long a picture stays, fade included: calm, but the next one comes before the visitor scrolls on. */
const STAY = 4500;
const LABELS: Record<string, { show: string; pause: string; play: string }> = {
  nl: { show: 'Toon voorbeeld', pause: 'Pauzeer', play: 'Speel af' },
  en: { show: 'Show example', pause: 'Pause', play: 'Play' },
  de: { show: 'Beispiel zeigen', pause: 'Anhalten', play: 'Abspielen' },
  fr: { show: 'Afficher l’exemple', pause: 'Pause', play: 'Lecture' },
  es: { show: 'Mostrar ejemplo', pause: 'Pausar', play: 'Reproducir' },
};

/** Pictures taken from one viewpoint that fade into each other. Stands still off screen and without motion. */
export function CasePictures({ images, alt, locale, sizes }: { images: string[]; alt: string; locale: string; sizes: string }) {
  const t = LABELS[locale] ?? LABELS.en;
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  // The other pictures load once the first one is there, so they never slow the page down.
  const [more, setMore] = useState(false);

  useEffect(() => {
    setMore(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const next = setTimeout(() => setAt((at + 1) % images.length), STAY);
    return () => clearTimeout(next);
  }, [paused, inView, at, images.length]);

  return (
    <div ref={box}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] shadow-[var(--shadow-device)]">
        {images.map((src, i) =>
          i === 0 || more ? (
            // The first stays underneath, so nothing shines through during a fade.
            <Image key={src} src={src} alt={i === 0 ? alt : ''} fill priority={i === 0} loading={i === 0 ? undefined : 'eager'} sizes={sizes} className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${i === 0 || i === at ? 'opacity-100' : 'opacity-0'}`} />
          ) : null,
        )}
      </div>
      <div className="mt-5 flex items-center justify-center gap-1">
        {images.map((src, i) => (
          <button key={src} type="button" aria-label={`${t.show} ${i + 1}`} aria-current={i === at} onClick={() => { setAt(i); setPaused(true); }} className="grid h-8 w-8 place-items-center">
            <span className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${i === at ? 'w-6 bg-mint-deep' : 'w-2.5 bg-[var(--line-strong)]'}`} />
          </button>
        ))}
        <button type="button" aria-label={paused ? t.play : t.pause} onClick={() => setPaused(!paused)} className="ml-1 grid h-8 w-8 place-items-center text-ink-soft hover:text-navy">
          <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">{paused ? <path d="M2.5 1l8 5-8 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}</svg>
        </button>
      </div>
    </div>
  );
}
