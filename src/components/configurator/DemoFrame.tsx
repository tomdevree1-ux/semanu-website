'use client';

import { useEffect, useRef } from 'react';
import { useDemoInView } from './useDemoInView';

/**
 * Embedded demo page of our own site. When it did not load (the server restarts
 * for a second at every release) it tries again, so the frame never stays empty.
 */
export function DemoFrame({ src, title, marker, className }: { src: string; title: string; /** Element that proves the demo is there. */ marker: string; className: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useDemoInView(ref);
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let tries = 0;
    let timer = 0;
    const loaded = () => {
      try {
        return !!frame.contentDocument?.querySelector(marker);
      } catch {
        return false; // the browser's own error page
      }
    };
    const blank = () => {
      try {
        return frame.contentWindow?.location.href === 'about:blank';
      } catch {
        return false;
      }
    };
    const check = () => {
      if (loaded() || blank() || tries >= 5) return;
      tries += 1;
      timer = window.setTimeout(() => {
        frame.src = src;
      }, 1500 * tries);
    };
    frame.addEventListener('load', check);
    // The first load can be over before this runs.
    if (frame.contentDocument?.readyState !== 'loading') check();
    return () => {
      window.clearTimeout(timer);
      frame.removeEventListener('load', check);
    };
  }, [src, marker]);
  return <iframe ref={ref} src={src} title={title} loading="lazy" className={className} />;
}
