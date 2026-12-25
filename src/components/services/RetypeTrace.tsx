import type { CustomErpCopy } from '@/content/customErp';

const WIDTH = '4300';
const HEIGHT = '1800';

/** The size as it is copied from document to document. */
function Size({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap rounded-[5px] bg-mint/60 px-1 font-semibold text-navy">{children}</span>;
}

/** The gate in its opening, to scale (1 unit is 10 mm). Too short: the gap in red. */
function Gate({ width, label }: { width: number; label: string }) {
  const open = Number(WIDTH) / 10;
  const gate = width / 10;
  const top = 74;
  const high = Number(HEIGHT) / 10;
  const ground = top + high + 10;
  const x0 = 50;
  const fits = gate >= open;
  const from = fits ? x0 : x0 + gate;
  const color = fits ? 'var(--color-mint-deep)' : 'var(--color-danger)';
  const mid = (from + x0 + open) / 2;
  const bars = Math.floor((gate - 16) / 17);
  const step = (gate - 16) / bars;
  return (
    <svg viewBox={`0 0 ${open + 100} ${ground + 14}`} role="img" aria-label={label} className="w-full">
      {!fits && <rect x={from} y={top} width={open - gate} height={ground - top} fill="var(--color-danger)" opacity={0.13} />}
      {/* Pillars and ground */}
      {[4, x0 + open].map((x) => (
        <g key={x} fill="#c9d1de">
          <rect x={x} y={top - 6} width={46} height={ground - top + 6} rx={3} />
          <rect x={x - 4} y={top - 14} width={54} height={11} rx={3} fill="#aeb8ca" />
        </g>
      ))}
      <rect x={0} y={ground} width={open + 100} height={6} rx={3} fill="#aeb8ca" />
      {/* Gate */}
      <g stroke="var(--color-navy)" fill="none">
        <rect x={x0 + 4} y={top + 4} width={gate - 8} height={high - 8} strokeWidth={8} rx={2} />
        {Array.from({ length: bars - 1 }, (_, i) => (
          <line key={i} x1={x0 + 8 + step * (i + 1)} x2={x0 + 8 + step * (i + 1)} y1={top + 6} y2={top + high - 6} strokeWidth={5} />
        ))}
      </g>
      {[x0 + 44, x0 + gate - 44].map((x) => <circle key={x} cx={x} cy={ground - 5} r={6} fill="var(--color-navy)" />)}
      {/* Dimension */}
      <g stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${from + 3} 46H${x0 + open - 3}M${from + 12} 38l-9 8 9 8M${x0 + open - 12} 38l9 8-9 8`} />
      </g>
      <text x={mid} y={25} textAnchor="middle" fill={color} fontSize={25} fontWeight={600} className="font-sans">{label}</text>
    </svg>
  );
}

/**
 * The problem in one picture: a customer's gate travels through five loose
 * documents, is typed over every time and arrives in the workshop with two
 * digits swapped. Every document looks like what it is; below them the gate itself.
 */
export function RetypeTrace({ copy }: { copy: CustomErpCopy['trace'] }) {
  const [before, after] = copy.mail.split('{size}');
  const paper = 'flex h-full min-h-[112px] flex-col rounded-[14px] bg-white p-4 text-[16px] leading-snug text-ink-soft shadow-[0_10px_30px_-16px_rgba(22,35,61,0.35)] lg:min-h-[208px]';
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
        </div>
      ),
    },
  ];
  return (
    <>
      <ol className="mt-[clamp(28px,3vw,48px)] grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
        {docs.map((d, i) => (
          <li key={d.name} className="relative flex flex-col">
            <h3 className="mb-3 font-sans text-[16px] font-semibold tracking-normal text-navy">{d.name}</h3>
            {d.body}
            {i > 0 && (
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="absolute -left-[22px] top-[calc(50%+10px)] hidden h-4 w-4 text-mint-deep lg:block">
                <path d="M6 3l5 5-5 5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-[clamp(32px,3.4vw,52px)] grid gap-6 lg:grid-cols-2">
        <figure className="flex flex-col rounded-[24px] bg-white p-[clamp(20px,2.4vw,36px)]">
          <Gate width={Number(copy.wrong)} label={copy.gap} />
          <figcaption className="mt-5 font-display text-[clamp(20px,1.7vw,26px)] font-semibold tracking-[-0.02em] text-danger">{copy.before}</figcaption>
        </figure>
        <figure className="flex flex-col rounded-[24px] bg-hero-wash p-[clamp(20px,2.4vw,36px)]">
          <Gate width={Number(WIDTH)} label={`${WIDTH} mm`} />
          <figcaption className="mt-5">
            <span className="block font-display text-[clamp(20px,1.7vw,26px)] font-semibold tracking-[-0.02em] text-mint-deep">{copy.after}</span>
            <span className="mt-2 block text-[17px] leading-relaxed text-ink-soft">{copy.afterText}</span>
          </figcaption>
        </figure>
      </div>
    </>
  );
}
