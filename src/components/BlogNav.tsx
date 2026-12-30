'use client';

import { useActiveSection, type PageNavItem } from './PageNav';

/**
 * The chapters of a blog in a column of their own, left of the article (Tom, 30 December 2026):
 * below the photo with the full names, so it never opens over the text. Same look as PageNav and
 * the same moment: it appears once the visitor scrolls.
 */
export function BlogNav({ title, items }: { title: string; items: PageNavItem[] }) {
  const { active, shown } = useActiveSection(items);

  return (
    <nav
      aria-label={title}
      className={`sticky top-28 max-h-[calc(100vh-140px)] overflow-y-auto rounded-[16px] border border-[var(--line)] bg-white p-2 [scrollbar-width:thin] transition-[opacity,visibility] duration-200 ${shown ? 'visible opacity-100' : 'invisible opacity-0'}`}
    >
      <ul className="flex flex-col">
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? 'location' : undefined}
                className={`flex min-h-9 items-start gap-2.5 rounded-[10px] px-2 py-[7px] text-[15px] leading-snug transition-colors hover:bg-mint-wash ${on ? 'bg-hero-wash font-semibold text-navy' : 'font-medium text-ink-soft hover:text-navy'}`}
              >
                <span aria-hidden className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${on ? 'bg-mint-deep' : 'bg-steel-mid'}`} />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
