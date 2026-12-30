type Labels = { previous: string; next: string; pause: string; play: string };

const ROUND = 'flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-navy transition-colors hover:border-navy disabled:opacity-35 disabled:hover:border-[var(--line)]';
const Chevron = ({ back }: { back?: boolean }) => (
  <svg aria-hidden viewBox="0 0 14 20" className={`h-4 w-3 ${back ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 2.5L11 10L3 17.5" /></svg>
);

/** Pause, back and forward under a row that slides by itself (useAutoSlide). */
export function SlideButtons({ labels: t, first, last, paused, onPause, onBack, onNext }: { labels: Labels; first: boolean; last: boolean; paused: boolean; onPause: () => void; onBack: () => void; onNext: () => void }) {
  return (
    <div className="flex gap-2">
      <button type="button" aria-label={paused ? t.play : t.pause} onClick={onPause} className="grid h-11 w-11 place-items-center text-ink-soft hover:text-navy">
        <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">{paused ? <path d="M2.5 1l8 5-8 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}</svg>
      </button>
      <button type="button" aria-label={t.previous} disabled={first} onClick={onBack} className={ROUND}><Chevron back /></button>
      <button type="button" aria-label={t.next} disabled={last} onClick={onNext} className={ROUND}><Chevron /></button>
    </div>
  );
}
