'use client';

import { useEffect, useState } from 'react';

export type PageNavItem = { id: string; label: string };

/**
 * Where you are on a long page, in the free margin on the left. Wide screens show the
 * names; from 1200 px there is only room for the marks and the names come on hover or
 * keyboard focus. Smaller screens go without. It appears after the first screen and
 * leaves again at the footer.
 */
export function PageNav({ title, items, long = false }: { title: string; items: PageNavItem[]; /** Chapter titles: they may take two lines and the list scrolls when it is taller than the screen. */ long?: boolean }) {
  const [active, setActive] = useState('');
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const { id } of items) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        // By place on the page: the last section that has passed the line.
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
      const footer = document.querySelector('footer')?.getBoundingClientRect().top ?? Infinity;
      setShown(window.scrollY > window.innerHeight * 0.4 && footer > window.innerHeight * 0.6);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  return (
    <nav
      aria-label={title}
      className={`group/nav fixed left-2.5 top-1/2 z-40 hidden -translate-y-1/2 rounded-[16px] border border-[var(--line)] bg-white p-1 transition-[opacity,visibility] duration-200 min-[1200px]:block min-[1760px]:left-5 min-[1760px]:p-2 ${shown ? 'visible opacity-100' : 'invisible opacity-0'}`}
    >
      <ul className={`flex flex-col ${long ? 'max-h-[calc(100vh-200px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' : ''}`}>
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? 'location' : undefined}
                title={long ? label : undefined}
                className={`flex ${long ? 'min-h-9 min-[1760px]:py-1.5' : 'h-9'} items-center rounded-[10px] px-2 text-[15px] transition-colors hover:bg-mint-wash ${on ? 'font-semibold text-navy min-[1760px]:bg-hero-wash' : 'font-medium text-ink-soft hover:text-navy'}`}
              >
                <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${on ? 'bg-mint-deep' : 'bg-steel-mid'}`} />
                <span className={`max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,margin] duration-200 group-focus-within/nav:ml-2.5 group-focus-within/nav:max-w-[200px] group-focus-within/nav:opacity-100 group-hover/nav:ml-2.5 group-hover/nav:max-w-[200px] group-hover/nav:opacity-100 min-[1760px]:ml-2.5 min-[1760px]:max-w-[200px] min-[1760px]:pr-2 min-[1760px]:opacity-100 ${long ? 'text-ellipsis leading-snug group-hover/nav:!max-w-[320px] group-focus-within/nav:!max-w-[320px] min-[1760px]:!max-w-[150px] min-[1760px]:line-clamp-2 min-[1760px]:whitespace-normal' : ''}`}>
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
