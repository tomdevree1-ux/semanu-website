'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { nextStart, pick } from './readNextPick';

export type ReadNextPost = { slug: string; title: string; description: string; cover: string; coverAlt: string };

/** All links are in the HTML; two cards show, and a refresh shows the next two. */
export function ReadNextCards({ page, posts, labelId }: { page: string; posts: ReadNextPost[]; labelId: string }) {
  const [start, setStart] = useState(0);
  useEffect(() => {
    if (pick(posts.length, 0).length === posts.length) return;
    try {
      const key = `semanu-read-next-${page}`;
      const last = sessionStorage.getItem(key);
      const now = last === null ? 0 : nextStart(posts.length, Number(last) || 0);
      sessionStorage.setItem(key, String(now));
      setStart(now);
    } catch {
      /* storage blocked: the first two stay */
    }
  }, [page, posts.length]);
  const shown = pick(posts.length, start);
  return (
    <ul aria-labelledby={labelId} className="mt-5 grid gap-5 md:grid-cols-2">
      {posts.map((p, i) => (
        <li key={p.slug} className={shown.includes(i) ? '' : 'hidden'}>
          <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-white transition-colors hover:border-mint-deep">
            {p.cover && (
              <span className="relative block aspect-[16/9] bg-paper-2">
                <Image src={p.cover} alt={p.coverAlt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </span>
            )}
            <span className="block p-[clamp(20px,2vw,32px)]">
              <span className="block text-[clamp(19px,1.5vw,23px)] font-semibold leading-snug tracking-[-0.015em] text-navy underline-offset-4 group-hover:underline">{p.title}</span>
              <span className="mt-2.5 block text-[16px] leading-relaxed text-ink-soft">{p.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
