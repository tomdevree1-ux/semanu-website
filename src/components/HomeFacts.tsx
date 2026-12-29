type Fact = { value: number | null; unit?: string; prefix?: string; label: string; desc: string };

/**
 * Facts and figures table on the homepage, on the page background: a big value on the left, a short
 * description on the right, a hairline between rows. Values are shown as they
 * are (no count-up animation) and in one colour, per the Hallmark polish of
 * December 2026: no accented word or symbol inside a heading. A row stays clearly
 * smaller than the title above it and has the same weight (Tom, 29 December 2026).
 */
export function HomeFacts({ facts }: { facts: Fact[] }) {
  return (
    <div className="mt-8">
      {facts.map((f) => (
        <div
          key={f.label}
          className="grid grid-cols-1 items-baseline gap-2 border-t border-[var(--line)] py-6 first:border-t-0 last:border-b sm:grid-cols-[1fr_auto] sm:gap-8"
        >
          <div className="font-display text-[clamp(22px,2.4vw,34px)] font-semibold leading-tight tracking-[-0.025em] text-navy">
            {f.prefix ?? ''}
            {f.value !== null ? f.value : ''}
            {f.unit ?? ''} {f.label}
          </div>
          <p className="max-w-[44ch] text-pretty text-[clamp(16px,1.4vw,19px)] text-ink-soft sm:text-right">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
