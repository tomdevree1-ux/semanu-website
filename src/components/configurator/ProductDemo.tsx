'use client';

import Image from 'next/image';
import { track } from '@/lib/analytics';

type Props = {
  src: string;
  /** Stills of the configurator with a transparent edge. */
  posters: { wide: string; phone: string };
  button: string;
  /** Tooltip that says a new tab opens. */
  openLink: string;
  product: string;
};

// Grey, dimmed and slightly blurred: clearly a locked picture, not a frozen demo. A filter
// instead of a layer on top, so it follows the rounded transparent edge of the still.
const LOCKED = '[filter:grayscale(.85)_brightness(.5)_blur(3px)] transition-[filter] duration-300 group-hover:[filter:grayscale(.4)_brightness(.65)_blur(1.5px)] group-focus-within:[filter:grayscale(.4)_brightness(.65)_blur(1.5px)] motion-reduce:transition-none';

/**
 * Still of the configurator inside the dark card. The demo always opens in its own tab
 * (Tom, 29 December 2026): it gets the full screen there and this page stays open and light.
 */
export function ProductDemo({ src, posters, button, openLink, product }: Props) {
  return (
    <div className="group relative h-[340px] overflow-hidden rounded-[20px] md:h-[480px] lg:h-[clamp(400px,calc((100svh-260px)*0.8),690px)]">
      <Image src={posters.phone} alt="" fill sizes="100vw" className={`${LOCKED} object-cover object-top md:hidden`} />
      <Image src={posters.wide} alt="" fill sizes="(min-width:1440px) 1040px, (min-width:1024px) 80vw, 100vw" className={`${LOCKED} hidden object-contain md:block`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <a
          href={src}
          target="_blank"
          rel="noopener"
          title={openLink}
          onClick={() => track('configurator_demo_started', { product })}
          className="btn btn-spark !px-8 !py-5 text-[19px] shadow-[0_20px_60px_-10px_rgba(0,0,0,.6)] active:!transform-none after:absolute after:inset-0"
        >
          <svg aria-hidden viewBox="0 0 14 16" className="h-4 w-3.5" fill="currentColor"><path d="M0 1.2v13.6a1 1 0 0 0 1.5.86l11.7-6.8a1 1 0 0 0 0-1.72L1.5.34A1 1 0 0 0 0 1.2z" /></svg>
          {button}
        </a>
      </div>
    </div>
  );
}
