import type { CustomErpCopy } from '@/content/customErp';

const WIDTH = '4300';
const HEIGHT = '1800';

/** The size as it is copied from document to document. */
function Size({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap rounded-[5px] bg-mint/60 px-1 font-semibold text-navy">{children}</span>;
}

/**
 * The problem in one picture: a customer's gate travels through five loose
 * documents, is typed over every time and arrives in the workshop with two
 * digits swapped. Every document looks like what it is. On a phone and a tablet the
 * documents are square tiles in a row to swipe through, on a computer they stand side by side.
 */
export function RetypeTrace({ copy }: { copy: CustomErpCopy['trace'] }) {
  const [before, after] = copy.mail.split('{size}');
  const paper = 'flex aspect-square flex-col overflow-hidden lg:aspect-auto lg:h-full rounded-[14px] bg-white p-4 text-[16px] leading-snug text-ink-soft shadow-[0_10px_30px_-16px_rgba(22,35,61,0.35)] lg:min-h-[208px]';
  const cell = 'border border-[#d5dbe6] px-2 py-1.5';
  const docs = [
    {
      name: copy.docs.mail,
      body: (
        <div className={`${paper} rounded-bl-[3px]`}>
          <p className="leading-relaxed">{before}<Size>{WIDTH} x {HEIGHT}</Size>{after}</p>
        </div>
      ),
    },
    {
      name: copy.docs.quote,
      body: (
        <div className={`${paper} !rounded-[3px]`}>
          <p className="font-display text-[19px] font-semibold text-navy">{copy.product}</p>
          <p className="mt-2"><Size>{WIDTH} x {HEIGHT} mm</Size></p>
          <p className="mt-1.5">RAL 7016</p>
          <span aria-hidden className="mt-auto space-y-2 pt-4">
            <span className="block h-1.5 w-full rounded-full bg-[#e6eaf1]" />
            <span className="block h-1.5 w-4/5 rounded-full bg-[#e6eaf1]" />
            <span className="block h-1.5 w-1/2 rounded-full bg-[#e6eaf1]" />
          </span>
        </div>
      ),
    },
    {
      name: copy.docs.list,
      body: (
        <div className={`${paper} !rounded-[3px] !p-0`}>
          <div className="grid grid-cols-[28px_1fr_1fr] text-[15px]">
            {['', 'A', 'B', '1', copy.width, <Size key="w">{WIDTH}</Size>, '2', copy.height, <Size key="h">{HEIGHT}</Size>, '3', 'RAL', '7016', '4', '', '', '5', '', ''].map((v, i) => (
              <span key={i} className={`${cell} min-h-[34px] ${i < 3 || i % 3 === 0 ? 'bg-[#eef1f6] px-0 text-center text-[13px]' : ''}`}>{v}</span>
            ))}
          </div>
        </div>
      ),
    },
    {
      name: copy.docs.board,
      body: (
        <div className={`${paper} border-[5px] border-[#c9d1de] italic`}>
          <div className="-rotate-2 text-[19px] font-medium text-[#2b4a8b]">
            <p className="underline decoration-2 underline-offset-4">{copy.day}</p>
            <p className="mt-3">{copy.product}</p>
            <p className="mt-1"><Size>{WIDTH}</Size> <span className="whitespace-nowrap">RAL 7016</span></p>
          </div>
        </div>
      ),
    },
    {
      name: copy.docs.order,
      body: (
        <div className={`${paper} !rounded-[3px] outline outline-2 outline-danger`}>
          <p className="font-display text-[19px] font-semibold text-navy">{copy.product}</p>
          <p className="mt-2">
            <span className="whitespace-nowrap rounded-[5px] bg-[#fbe6e4] px-1 font-semibold text-danger">{copy.wrong} x {HEIGHT} mm</span>
          </p>
          <p className="mt-1.5">RAL 7016</p>
          <p className="mt-auto pt-4 font-semibold leading-snug text-danger">{copy.wrongNote}</p>
        </div>
      ),
    },
  ];
  return (
    <ol
      tabIndex={0}
      className="mt-[clamp(20px,3vw,48px)] flex snap-x snap-mandatory gap-x-7 overflow-x-auto overscroll-x-contain pb-7 pt-2 outline-offset-4 [scrollbar-width:none] max-lg:mx-[calc(-1*clamp(20px,4vw,56px))] max-lg:scroll-px-[clamp(20px,4vw,56px)] max-lg:px-[clamp(20px,4vw,56px)] lg:grid lg:grid-cols-5 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
    >
      {docs.map((d, i) => (
        <li key={d.name} className="relative flex w-[min(68vw,280px)] shrink-0 snap-start flex-col lg:w-auto">
          <h3 className="mb-3 font-sans text-[16px] font-semibold tracking-normal text-navy">{d.name}</h3>
          {d.body}
          {i > 0 && (
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="absolute -left-[22px] top-[calc(50%+10px)] h-4 w-4 text-mint-deep">
              <path d="M6 3l5 5-5 5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
