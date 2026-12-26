import type { ConfPart } from '@/content/configuratorBuilder';

// Small line drawings of what a configurator can produce: the result itself, so
// a visitor recognises it before reading the name. Navy lines, mint for the point.

const M = 'var(--color-mint)';
const PAGE = <path d="M15 4h19l8 8v28H15z M34 4v8h8" fill="#fff" />;

const DRAWINGS: Record<ConfPart | 'other', React.ReactNode> = {
  quote: <>{PAGE}<path d="M20 18h16M20 23h16M20 28h9" /><rect x="29" y="31" width="9" height="5" rx="1" fill={M} /></>,
  bom: <>{PAGE}<path d="M27 18h10M27 25h10M27 32h10" /><g fill={M}><rect x="19" y="16" width="4" height="4" /><rect x="19" y="23" width="4" height="4" /><rect x="19" y="30" width="4" height="4" /></g></>,
  cutlist: <><rect x="5" y="7" width="46" height="7" fill="#fff" /><rect x="5" y="19" width="46" height="7" fill="#fff" /><rect x="5" y="31" width="46" height="7" fill="#fff" /><path d="M5 7h26v7H5zM5 19h17v7H5zM5 31h36v7H5z" fill={M} /><path d="M31 4v13M22 16v13M41 28v13" strokeDasharray="2.5 2.5" /></>,
  drawing: <><rect x="16" y="6" width="34" height="22" fill="#fff" /><path d="M33 6v22M16 17h17" /><path d="M16 36h34M19 33l-3 3 3 3M47 33l3 3-3 3M8 6v22M5 9l3-3 3 3M5 25l3 3 3-3" stroke="var(--color-mint-deep)" /></>,
  cad: <><path d="M28 5l16 8v17l-16 9-16-9V13z" fill="#fff" /><path d="M28 5l16 8-16 8-16-8z" fill={M} /><path d="M12 13l16 8 16-8M28 21v18" /><g fill="var(--color-navy)"><circle cx="28" cy="5" r="1.6" /><circle cx="44" cy="13" r="1.6" /><circle cx="44" cy="30" r="1.6" /><circle cx="28" cy="39" r="1.6" /><circle cx="12" cy="30" r="1.6" /><circle cx="12" cy="13" r="1.6" /></g></>,
  foundation: <><path d="M4 18h48" /><path d="M10 11h36v7H10z" fill="#fff" /><path d="M13 18h7v17h-7zM36 18h7v17h-7z" fill={M} /><path d="M9 35h15v5H9zM32 35h15v5H32z" fill={M} /><path d="M25 24l3 3M27 30l3 3" /></>,
  siteplan: <><path d="M7 9l36-4 7 30-39 5z" fill="#fff" strokeDasharray="3.5 2.5" /><path d="M20 15l15-1.5 2 12L22 27z" fill={M} /><path d="M29 27l1.5 10" /><circle cx="15" cy="31" r="2.6" /></>,
  plumbing: <><path d="M5 12h27a7 7 0 0 1 7 7v5" strokeWidth={7} stroke="var(--color-navy)" /><path d="M5 12h27a7 7 0 0 1 7 7v5" strokeWidth={3.6} stroke="#fff" /><path d="M34 26h10" /><path d="M39 30c3 4 4.500 5.500 4.500 7.500a4.500 4.500 0 0 1-9 0c0-2 1.500-3.500 4.500-7.500z" fill={M} /><path d="M18 8V4M13 4h10" /></>,
  electrical: <><path d="M6 6h44v32H6z" fill="#fff" /><path d="M6 22h12M50 22H38M28 6v5M28 38v-5" /><path d="M31 10l-10 14h7l-3 11 11-15h-7z" fill={M} /></>,
  admin: <><rect x="5" y="6" width="46" height="32" rx="3" fill="#fff" /><path d="M5 13h46M17 13v25" /><rect x="22" y="18" width="24" height="5" rx="1" fill={M} /><path d="M22 28h24M22 33h15M9 19h4M9 25h4M9 31h4" /></>,
  dealers: <><path d="M28 16v8M12 30v-6h32v6M28 24v6" /><rect x="21" y="5" width="14" height="11" rx="2" fill={M} /><g fill="#fff"><rect x="6" y="30" width="12" height="9" rx="2" /><rect x="22" y="30" width="12" height="9" rx="2" /><rect x="38" y="30" width="12" height="9" rx="2" /></g></>,
  ar: <><rect x="16" y="3" width="24" height="38" rx="4" fill="#fff" /><path d="M28 12l8 4.500v9L28 30l-8-4.500v-9z" fill="#fff" /><path d="M28 12l8 4.500L28 21l-8-4.500z" fill={M} /><path d="M28 21v9M25.500 36.500h5M7 13V7h5M49 13V7h-5M7 31v6h5M49 31v6h-5" /></>,
  shop: <><path d="M5 8h6l5 20h25l5-15H13" fill="none" /><path d="M13.500 13H46l-5 15H16z" fill={M} /><circle cx="20" cy="35" r="3" fill="#fff" /><circle cx="37" cy="35" r="3" fill="#fff" /></>,
  other: <><path d="M10 8h36v28H10z" fill="#fff" strokeDasharray="3.5 3" /><path d="M20 30l1.500-6L34 11.500l4.500 4.500L26 28.500z" fill={M} /></>,
};

export function PartDrawing({ id }: { id: ConfPart | 'other' }) {
  return (
    <svg viewBox="0 0 56 44" fill="none" stroke="var(--color-navy)" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-[37px] w-12 shrink-0">
      {DRAWINGS[id]}
    </svg>
  );
}
