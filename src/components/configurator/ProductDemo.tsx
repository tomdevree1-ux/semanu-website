'use client';

import Image from 'next/image';
import { useState } from 'react';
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

// The configurators are laid out for a screen of 375 px and more; inside the card
// a phone has less, so there the frame is drawn larger and scaled down to fit.
const FRAME = 'absolute left-0 top-0 h-full w-full border-0 max-sm:h-[116.28%] max-sm:w-[116.28%] max-sm:origin-top-left max-sm:scale-[.86]';

/**
 * Live configurator inside the dark card. The models and fabrics are several MB:
 * they load only after a click, which also keeps the canvas from catching the
 * scroll of somebody passing by. The link opens the same demo on its own page.
 */
export function ProductDemo({ src, marker, posters, title, button, openLink, product }: Props) {
  const [active, setActive] = useState(false);

  const start = () => {
    track('configurator_demo_started', { product });
    setActive(true);
  };

  return (
    <>
      <div className="relative h-[600px] overflow-hidden rounded-[20px] lg:h-[clamp(620px,calc(100svh-120px),940px)]">
        {active ? (
          <DemoFrame src={src} title={title} marker={marker} className={FRAME} />
        ) : (
          <>
            <Image src={posters.phone} alt="" fill sizes="100vw" className="object-contain sm:hidden" />
            <Image src={posters.wide} alt="" fill sizes="(min-width:1440px) 1296px, 100vw" className="hidden object-contain sm:block" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button type="button" onClick={start} className="btn btn-primary text-[17px] shadow-[0_20px_50px_-12px_rgba(22,35,61,.55)] after:absolute after:inset-0">
                {button} <span aria-hidden className="btn-arrow" />
              </button>
            </div>
          </>
        )}
      </div>
      <p className="px-5 pt-3 sm:px-[clamp(6px,1vw,16px)]">
        <a href={src} target="_blank" rel="noopener" className="text-[16px] font-semibold text-mint underline underline-offset-4">
          {openLink}
        </a>
      </p>
    </>
  );
}
