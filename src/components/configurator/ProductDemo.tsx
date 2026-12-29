'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { DemoFrame } from './DemoFrame';

type Props = {
  src: string;
  marker: string;
  /** Stills of the configurator with the same transparent edge as the frame. */
  posters: { wide: string; phone: string };
  title: string;
  button: string;
  openLink: string;
  product: string;
};

const FRAME = 'absolute inset-0 h-full w-full border-0';
const START = 'btn btn-spark !px-8 !py-5 text-[19px] shadow-[0_20px_60px_-10px_rgba(0,0,0,.6)] after:absolute after:inset-0';

// Grey, dimmed and slightly blurred: clearly a locked picture, not a frozen demo. A filter
// instead of a layer on top, so it follows the rounded transparent edge of the still.
const LOCKED = '[filter:grayscale(.85)_brightness(.5)_blur(3px)] transition-[filter] duration-300 group-hover:[filter:grayscale(.4)_brightness(.65)_blur(1.5px)] group-focus-within:[filter:grayscale(.4)_brightness(.65)_blur(1.5px)] motion-reduce:transition-none';

/**
 * Live configurator inside the dark card. The models and fabrics are several MB:
 * they load only after a click, which also keeps the canvas from catching the
 * scroll of somebody passing by. The link opens the same demo on its own page.
 * The height leaves room for the menu, the title and that link, so the whole card
 * fits on a laptop. A phone opens the demo in a new tab, with the full screen for it.
 */
export function ProductDemo({ src, marker, posters, title, button, openLink, product }: Props) {
  const [active, setActive] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const started = () => track('configurator_demo_started', { product });
  const start = () => {
    started();
    setActive(true);
    box.current?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const label = (
    <>
      <svg aria-hidden viewBox="0 0 14 16" className="h-4 w-3.5" fill="currentColor"><path d="M0 1.2v13.6a1 1 0 0 0 1.5.86l11.7-6.8a1 1 0 0 0 0-1.72L1.5.34A1 1 0 0 0 0 1.2z" /></svg>
      {button}
    </>
  );

  return (
    <>
      <div ref={box} className="relative h-[420px] overflow-hidden rounded-[20px] md:h-[600px] lg:h-[clamp(500px,calc(100svh-260px),860px)]">
        {active ? (
          <DemoFrame src={src} title={title} marker={marker} className={FRAME} />
        ) : (
          <div className="group absolute inset-0">
            <Image src={posters.phone} alt="" fill sizes="100vw" className={`${LOCKED} object-cover object-top md:hidden`} />
            <Image src={posters.wide} alt="" fill sizes="(min-width:1440px) 1296px, 100vw" className={`${LOCKED} hidden object-contain md:block`} />
            <div className="absolute inset-0 flex items-center justify-center">
              <a href={src} target="_blank" rel="noopener" onClick={started} className={`${START} md:!hidden`}>{label}</a>
              <button type="button" onClick={start} className={`${START} max-md:!hidden`}>{label}</button>
            </div>
          </div>
        )}
      </div>
      <p className="px-5 pt-3 max-md:hidden sm:px-[clamp(6px,1vw,16px)]">
        <a href={src} target="_blank" rel="noopener" className="text-[16px] font-semibold text-mint underline underline-offset-4">
          {openLink}
        </a>
      </p>
    </>
  );
}
