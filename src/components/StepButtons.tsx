'use client';

import { useEffect, useRef } from 'react';

/**
 * Back and forward of a price builder, below the indicative price (Tom, 28 December 2026).
 * Always next to each other: in a narrow column the back button keeps only its arrow.
 * While they are in view the WhatsApp button steps aside, it would lie on top of them.
 */
export function StepButtons({ back, backLabel, next, nextLabel }: { back?: () => void; backLabel: string; next: () => void; nextLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const seen = new IntersectionObserver(([e]) => root.toggleAttribute('data-steps-in-view', e.isIntersecting));
    if (ref.current) seen.observe(ref.current);
    return () => {
      seen.disconnect();
      root.removeAttribute('data-steps-in-view');
    };
  }, []);
  return (
    <div ref={ref} className="@container mt-6">
      <div className="flex items-stretch gap-2">
        {back && (
          <button type="button" onClick={back} aria-label={backLabel} className="btn btn-ghost min-h-[52px] shrink-0 whitespace-nowrap !px-3.5">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4">
              <path d="M10 3L5 8l5 5" />
            </svg>
            <span className="hidden @[330px]:inline">{backLabel}</span>
          </button>
        )}
        <button type="button" onClick={next} className="btn btn-spark min-h-[52px] min-w-0 flex-1 justify-center whitespace-nowrap !px-3.5 !text-[17px]">
          {nextLabel} <span aria-hidden className="btn-arrow" />
        </button>
      </div>
    </div>
  );
}
