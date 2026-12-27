import { ErpIcon } from '@/components/ErpSystem';

// Puzzle of modules for "What is modular business software?", drawn in SVG so
// every icon and name sits exactly in the middle of its piece and follows the
// language. The tabs are small enough to keep the middle free. Same names and
// icons as the ERP builder.

type Names = { hub: string; modules: [string, string, string, string, string, string] };

const NAMES: Record<string, Names> = {
  nl: { hub: 'AI-laag', modules: ['CRM', 'Configurator', 'Offerte', 'Planning', 'Productie', 'Facturatie'] },
  en: { hub: 'AI layer', modules: ['CRM', 'Configurator', 'Quotes', 'Planning', 'Production', 'Invoicing'] },
  de: { hub: 'AI-Schicht', modules: ['CRM', 'Konfigurator', 'Angebote', 'Planung', 'Produktion', 'Rechnungen'] },
  fr: { hub: 'Couche AI', modules: ['CRM', 'Configurateur', 'Devis', 'Planning', 'Production', 'Facturation'] },
  es: { hub: 'Capa AI', modules: ['CRM', 'Configurador', 'Presupuestos', 'Planificación', 'Producción', 'Facturación'] },
};

const SIZE = 452;
const HALF = SIZE / 2;
const SEAM = 2.5;

/** Sides in the order top, right, bottom, left: 1 is a tab, -1 a socket, 0 straight. */
type Sides = [number, number, number, number];
const PIECES: { id: string; x: number; y: number; sides: Sides; tone?: 'hub' | 'loose' }[] = [
  { id: 'crm', x: 68, y: 66, sides: [0, 1, 1, 0] },
  { id: 'configurator', x: 520, y: 66, sides: [0, 1, -1, -1] },
  { id: 'quotes', x: 972, y: 66, sides: [0, 0, 1, -1] },
  { id: 'planning', x: 68, y: 518, sides: [-1, -1, 1, 0] },
  { id: 'production', x: 972, y: 518, sides: [-1, 0, 1, -1] },
  { id: 'invoicing', x: 520, y: 1062, sides: [1, -1, 0, 1], tone: 'loose' },
  { id: 'hub', x: 520, y: 518, sides: [1, 1, -1, 1], tone: 'hub' },
];

/** Outline of a piece around its own centre, a hair smaller than its cell so the seam shows. */
function outline(sides: Sides) {
  const e = HALF - SEAM;
  let d = '';
  sides.forEach((tab, i) => {
    // Along the top edge from left to right; v points out of the piece. Turned per side.
    const at = (u: number, v: number) => {
      const [x, y] = [u, -e - v];
      const [px, py] = [[x, y], [-y, x], [-x, -y], [y, -x]][i];
      return `${Math.round(px * 10) / 10} ${Math.round(py * 10) / 10}`;
    };
    // A socket is the neighbour's tab plus the seam on both sides.
    const r = tab < 0 ? 26 + SEAM : 26;
    const depth = tab < 0 ? 34 - 2 * SEAM : 34;
    const k = r * 0.7071;
    const s = tab < 0 ? -1 : 1;
    d += `${i ? 'L' : 'M'}${at(-e, 0)}`;
    if (tab) {
      d += `L${at(-k - 12, 0)}C${at(-k + 6, 0)} ${at(-k + 8, s * (depth - k - 8))} ${at(-k, s * (depth - k))}`;
      d += `A${r} ${r} 0 1 ${tab < 0 ? 0 : 1} ${at(k, s * (depth - k))}`;
      d += `C${at(k - 8, s * (depth - k - 8))} ${at(k - 6, 0)} ${at(k + 12, 0)}`;
    }
  });
  return `${d}Z`;
}

const ICON = 74;
const FILL = { base: 'url(#mp-base)', hub: 'url(#mp-hub)', loose: 'url(#mp-loose)' };

export function ModulesFigure({ locale, label }: { locale: string; label: string }) {
  const t = NAMES[locale] ?? NAMES.en;
  return (
    <svg viewBox="0 0 1492 1580" role="img" aria-label={`${label}: ${t.modules.join(', ')}`} className="h-auto w-full max-w-[600px] font-display">
      <defs>
        <linearGradient id="mp-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef0f3" />
        </linearGradient>
        <linearGradient id="mp-hub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5edca" />
          <stop offset="1" stopColor="#86dcb1" />
        </linearGradient>
        <linearGradient id="mp-loose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f8f4" />
          <stop offset="1" stopColor="#dfeee6" />
        </linearGradient>
        <filter id="mp-shadow" x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="14" dy="18" stdDeviation="16" floodColor="#060c1a" floodOpacity=".6" />
        </filter>
        {PIECES.map(({ id, sides }) => (
          <clipPath key={id} id={`mp-clip-${id}`}>
            <path d={outline(sides)} />
          </clipPath>
        ))}
      </defs>
      {[false, true].map((loose) => (
        // bg-white has no effect on an SVG group except the navy cursor of light surfaces.
        <g key={String(loose)} filter="url(#mp-shadow)" className="bg-white">
          {PIECES.filter((p) => (p.tone === 'loose') === loose).map(({ id, x, y, sides, tone }) => {
            const d = outline(sides);
            return (
              <g key={id} transform={`translate(${x + HALF} ${y + HALF})`}>
                <path d={d} fill={FILL[tone ?? 'base']} />
                {/* Soft bevel: light from the top left, shade along the bottom right */}
                <g clipPath={`url(#mp-clip-${id})`} fill="none" strokeWidth={7}>
                  <path d={d} transform="translate(-2.5 -2.5)" stroke="#16233d" strokeOpacity={0.13} />
                  <path d={d} transform="translate(3 3)" stroke="#ffffff" strokeOpacity={0.75} />
                </g>
                {tone === 'loose' && <path d={d} fill="none" stroke="var(--color-mint-deep)" strokeWidth={6} />}
              </g>
            );
          })}
        </g>
      ))}
      <g fontSize={50} fontWeight={600} letterSpacing="-.02em" textAnchor="middle" fill="var(--color-navy)" className="pointer-events-none text-navy">
        {PIECES.map(({ id, x, y }, i) => {
          const name = id === 'hub' ? t.hub : t.modules[i];
          // Icon and name together sit around the centre of the piece.
          return (
            <g key={id} transform={`translate(${x + HALF} ${y + HALF})`}>
              {id === 'hub' ? (
                <path d="M403 208L777 512L403 816L314 707L554 512L314 317Z" transform="translate(-65 -122) scale(.119)" />
              ) : (
                <svg x={-ICON / 2} y={-62} width={ICON} height={ICON}>
                  <ErpIcon id={id} />
                </svg>
              )}
              {/* The longest French and Spanish name needs a smaller size between two sockets. */}
              <text y={62} fontSize={name.length > 12 && id === 'configurator' ? 46 : undefined}>
                {name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
