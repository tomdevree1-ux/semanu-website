/** V-shaped arrow of an answer that folds out; turns upside down when open. */
export function Chevron({ open, className = 'h-4 w-4' }: { open: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`${className} shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
    >
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}
