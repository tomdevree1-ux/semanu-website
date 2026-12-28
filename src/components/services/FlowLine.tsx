'use client';

import { useStepRun } from './useStepRun';

/**
 * Short steps on one line, for a dark background: a dot runs along the line from left to right
 * and lights each number as it arrives. From top to bottom on small screens.
 */
export function FlowLine({ steps }: { steps: string[] }) {
  const { list, at, pointAt, release } = useStepRun(steps.length);
  return (
    <div className="mt-[clamp(28px,3vw,48px)] rounded-[16px] bg-white/[0.07] px-5 py-[clamp(24px,2.6vw,40px)]">
      <ol ref={list} onPointerLeave={release} className="relative flex flex-col gap-5 lg:flex-row lg:gap-0">
        <li aria-hidden role="presentation" className="pointer-events-none absolute inset-x-0 top-0 hidden h-12 lg:block">
          <span
            className="absolute top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-mint shadow-[0_0_0_6px_rgb(147_230_190/0.3)] transition-[left] duration-500 ease-in-out motion-reduce:transition-none"
            style={{ left: `${((at + 0.5) * 100) / steps.length}%` }}
          />
        </li>
        {steps.map((step, i) => {
          const lit = i <= at;
          return (
            <li key={step} onPointerMove={(e) => e.pointerType === 'mouse' && pointAt(i)} className="relative flex flex-1 items-center gap-4 lg:flex-col lg:text-center">
              {i > 0 && (
                <span aria-hidden className="absolute -top-5 left-[23px] h-5 w-0.5 bg-mint/25 lg:left-[calc(-50%+24px)] lg:right-[calc(50%+24px)] lg:top-[23px] lg:h-0.5 lg:w-auto">
                  <span
                    className={`absolute inset-0 origin-top bg-mint transition-transform duration-500 ease-in-out motion-reduce:transition-none lg:origin-left ${lit ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'}`}
                  />
                </span>
              )}
              <span
                aria-hidden
                className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 text-[18px] font-semibold transition-[background-color,border-color,color,box-shadow] duration-300 motion-reduce:transition-none ${
                  lit ? 'border-mint bg-mint text-navy delay-[350ms]' : 'border-mint/45 bg-navy text-paper/80'
                } ${i === at ? 'shadow-[0_0_0_7px_rgb(147_230_190/0.28)]' : ''}`}
              >
                {i + 1}
              </span>
              <span className="text-[17px] font-semibold leading-snug">{step}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
