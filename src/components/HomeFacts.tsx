type Fact = { value: number | null; unit?: string; prefix?: string; label: string; desc: string };

/**
 * Facts and figures block for the homepage: a big value on the left, a short
 * description on the right, a hairline between rows. Values are shown as they
 * are (no count-up animation) and in one colour, per the Hallmark polish of
 * December 2026: no accented word or symbol inside a heading.
 */
export function HomeFacts({ facts }: { facts: Fact[] }) {
  return (
    <div className="mt-8">
      {facts.map((f) => (
        <div
          key={f.label}
          className="grid grid-cols-1 items-baseline gap-2 border-t border-white/15 py-7 first:border-t-0 last:border-b sm:grid-cols-[1fr_auto] sm:gap-8"
        >
          <div className="font-sans text-[clamp(34px,4.6vw,62px)] font-bold leading-none tracking-[-0.03em] text-white">
            {f.prefix ?? ''}
            {f.value !== null ? f.value : ''}
            {f.unit ?? ''} {f.label}
          </div>
          <p className="max-w-[40ch] text-[clamp(17px,1.6vw,20px)] text-paper/70 sm:text-right">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
