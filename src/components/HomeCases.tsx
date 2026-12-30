'use client';

import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { SlideButtons } from './SlideButtons';
import { useAutoSlide } from './useAutoSlide';

export type HomeCase = { client: string; text: string; alt: string; img: string; href: string };
const LABELS: Record<string, { previous: string; next: string; pause: string; play: string }> = {
  nl: { previous: 'Vorige referentie', next: 'Volgende referentie', pause: 'Pauzeer', play: 'Speel af' },
  en: { previous: 'Previous case', next: 'Next case', pause: 'Pause', play: 'Play' },
  de: { previous: 'Vorherige Referenz', next: 'Nächste Referenz', pause: 'Anhalten', play: 'Abspielen' },
  fr: { previous: 'Référence précédente', next: 'Référence suivante', pause: 'Pause', play: 'Lecture' },
  es: { previous: 'Referencia anterior', next: 'Referencia siguiente', pause: 'Pausar', play: 'Reproducir' },
};

function Card({ c }: { c: HomeCase }) {
  return (
    <Link href={c.href} aria-label={c.client} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-paper-2">
        <Image src={c.img} alt={c.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover object-center" />
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 border-t border-[var(--line)] pr-2 pt-5">
        <div className="min-w-0">
          <h3 className="font-mono text-[22px] font-extrabold leading-tight tracking-[-0.015em] text-navy sm:text-[26px]">{c.client}</h3>
          <p className="mt-2 max-w-[44ch] text-[clamp(17px,1.6vw,20px)] text-ink-soft">{c.text}</p>
        </div>
        <svg aria-hidden viewBox="0 0 14 20" className="mt-1.5 h-5 w-3.5 shrink-0 text-mint-deep transition-transform duration-200 ease-out group-hover:translate-x-1" fill="none">
          <path d="M2.2 2.2L11.8 10L2.2 17.8" stroke="currentColor" strokeWidth="4.4" strokeLinejoin="miter" strokeLinecap="butt" />
        </svg>
      </div>
    </Link>
  );
}

/** All cases on the homepage: two side by side, and with more than two the row slides on by itself. */
export function HomeCases({ cases, locale }: { cases: HomeCase[]; locale: string }) {
  const { box, row, at, atEnd, paused, setPaused, step, rowProps } = useAutoSlide<HTMLUListElement>(cases.length);
  if (cases.length < 3) {
    return (
      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {cases.map((c) => <Card key={c.client} c={c} />)}
      </div>
    );
  }
  return (
    <div ref={box} className="mt-14">
      <ul ref={row} {...rowProps} className="flex snap-x snap-mandatory gap-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cases.map((c) => (
          <li key={c.client} className="w-full shrink-0 snap-start md:w-[calc(50%-20px)]"><Card c={c} /></li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end">
        <SlideButtons labels={LABELS[locale] ?? LABELS.en} first={at === 0} last={atEnd} paused={paused} onPause={() => setPaused(!paused)} onBack={() => step(at - 1)} onNext={() => step(at + 1)} />
      </div>
    </div>
  );
}
