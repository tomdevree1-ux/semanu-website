/**
 * Back and forward of a price builder, always next to each other: in a narrow
 * column the back button keeps only its arrow. `onLight` is for the light panel
 * with the questions: bottom right, below the last answer.
 */
export function StepButtons({ back, backLabel, next, nextLabel, onLight = false }: { back?: () => void; backLabel: string; next: () => void; nextLabel: string; onLight?: boolean }) {
  const size = onLight ? 'min-h-[54px] !text-[17px] !px-5 @[420px]:!px-7' : '';
  return (
    <div className={`@container ${onLight ? 'mt-8' : 'mt-5'}`}>
      <div className={`flex items-stretch gap-2 ${onLight ? 'justify-end' : ''}`}>
        {back && (
          <button type="button" onClick={back} aria-label={backLabel} className={`btn ${onLight ? 'btn-ghost-ink' : 'btn-ghost !px-3'} ${size} shrink-0 whitespace-nowrap`}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-4 w-4">
              <path d="M10 3L5 8l5 5" />
            </svg>
            <span className="hidden @[310px]:inline">{backLabel}</span>
          </button>
        )}
        <button type="button" onClick={next} className={`btn btn-spark ${size || '!px-3.5'} min-w-0 whitespace-nowrap`}>
          {nextLabel} <span aria-hidden className="btn-arrow" />
        </button>
      </div>
    </div>
  );
}
