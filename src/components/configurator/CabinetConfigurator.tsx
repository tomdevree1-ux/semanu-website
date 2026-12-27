'use client';

import { useEffect, useRef } from 'react';
import { browserRegion, regionalDeep } from '@/lib/regional';
import type { CabinetHandle } from './cabinet/engine';

/** Currency of the visitor's country for the demo prices; euro when the server does not answer in time. */
async function demoCurrency(): Promise<{ currency: string; fx: number; numbers: string | null; vat: number }> {
  try {
    const res = await fetch('/api/demo-currency', { signal: AbortSignal.timeout(4000) });
    if (res.ok) return await res.json();
  } catch {}
  return { currency: 'EUR', fx: 1, numbers: null, vat: 0.21 };
}

/**
 * The live 3D cabinet configurator, part of the site itself and in the language
 * of the page. Everything heavy (three.js, the engine, the wood photos) loads
 * when the block comes near the screen, and rendering stops when it leaves it.
 */
export function CabinetConfigurator({ locale }: { locale: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cabinet: CabinetHandle | null = null;
    let started = false;
    let gone = false;
    let visible = false;

    const start = async () => {
      started = true;
      const [THREE, { OrbitControls }, { mountCabinet }, { CABINET_STRINGS }, { CABINET_CSS }, money] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
        import('./cabinet/engine'),
        import('./cabinet/strings'),
        import('./cabinet/styles'),
        demoCurrency(),
      ]);
      if (gone) return;
      cabinet = mountCabinet(el.shadowRoot ?? el.attachShadow({ mode: 'open' }), {
        TX: regionalDeep(CABINET_STRINGS[locale] ?? CABINET_STRINGS.en, browserRegion(locale)),
        css: CABINET_CSS,
        contactHref: `/${locale}/contact`,
        money,
        THREE,
        OrbitControls,
      });
      cabinet.run(visible);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) void start();
      },
      { rootMargin: '600px' },
    );
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cabinet?.run(visible);
    });
    near.observe(el);
    inView.observe(el);

    return () => {
      gone = true;
      near.disconnect();
      inView.disconnect();
      cabinet?.destroy();
    };
  }, [locale]);

  return <div ref={host} className="h-full w-full" />;
}
