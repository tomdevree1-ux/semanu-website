'use client';

import { useEffect, useRef } from 'react';
import type { CabinetHandle } from './cabinet/engine';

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
      const [THREE, { OrbitControls }, { mountCabinet }, { CABINET_STRINGS }, { CABINET_CSS }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
        import('./cabinet/engine'),
        import('./cabinet/strings'),
        import('./cabinet/styles'),
      ]);
      if (gone) return;
      cabinet = mountCabinet(el.shadowRoot ?? el.attachShadow({ mode: 'open' }), {
        TX: CABINET_STRINGS[locale] ?? CABINET_STRINGS.en,
        css: CABINET_CSS,
        contactHref: `/${locale}/contact`,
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
