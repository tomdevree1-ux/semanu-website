import { BrandText } from '@/components/BrandText';

type Principle = { title: string; text: string };

/**
 * "How we work" as a bento grid (Tom, 23 Dec 2026): ownership is the large navy tile,
 * honesty about AI carries the mint accent. The order below refers to the message list.
 */
const LEAD = 5; // no lock-in
const ACCENT = 4; // honest about AI
const REST = [0, 1, ACCENT, 2, 3];

export function PrinciplesBento({ title, items }: { title: string; items: Principle[] }) {
  const lead = items[LEAD];
  return (
    <div>
      <h2 className="h2">{title}</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li className="relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-navy p-7 text-white sm:col-span-2 lg:row-span-2 lg:p-10">
          <svg
            aria-hidden
            viewBox="0 0 14 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute -right-4 top-1/2 h-[130%] -translate-y-1/2 text-white/[0.06]"
          >
            <path d="M2.2 2.2L11.8 10L2.2 17.8" />
          </svg>
          <p className="relative text-3xl font-semibold tracking-tight text-mint lg:text-5xl">{lead.title}</p>
          <p className="relative mt-3 max-w-md leading-relaxed text-white/85 lg:mt-4 lg:text-lg">
            <BrandText>{lead.text}</BrandText>
          </p>
        </li>
        {REST.map((i) => (
          <li
            key={items[i].title}
            className={`rounded-2xl p-6 lg:p-7 ${
              i === ACCENT ? 'bg-mint/30 sm:col-span-2 lg:col-span-1' : 'border border-[var(--line)] bg-white'
            }`}
          >
            <p className="text-lg font-semibold text-ink">{items[i].title}</p>
            <p className="mt-2 leading-relaxed text-ink-soft"><BrandText>{items[i].text}</BrandText></p>
          </li>
        ))}
      </ul>
    </div>
  );
}
