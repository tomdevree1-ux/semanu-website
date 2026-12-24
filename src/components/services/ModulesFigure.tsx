import { ErpIcon } from '@/components/ErpSystem';

// Six modules around one AI layer, for "What is modular business software?".
// Uses the icons and the names of the ERP builder, so both tell the same story.

type Names = { hub: string; modules: [string, string, string, string, string, string] };

const NAMES: Record<string, Names> = {
  nl: { hub: 'AI-laag', modules: ['CRM', 'Configurator', 'Offerte', 'Productie', 'Planning', 'Facturatie'] },
  en: { hub: 'AI layer', modules: ['CRM', 'Configurator', 'Quotes', 'Production', 'Planning', 'Invoicing'] },
  de: { hub: 'AI-Schicht', modules: ['CRM', 'Konfigurator', 'Angebote', 'Produktion', 'Planung', 'Rechnungen'] },
  fr: { hub: 'Couche AI', modules: ['CRM', 'Configurateur', 'Devis', 'Production', 'Planning', 'Facturation'] },
  es: { hub: 'Capa AI', modules: ['CRM', 'Configurador', 'Ofertas', 'Producción', 'Planificación', 'Facturación'] },
};

const ICONS = ['crm', 'configurator', 'quotes', 'production', 'planning', 'invoicing'];

const W = 560;
const TILE = { w: 200, h: 80 };
const HUB = { x: W / 2, y: 260, r: 56 };
const ROWS = [70, 260, 450];

/** The first three modules on the left, the others on the right. */
const spot = (i: number) => ({ left: i < 3, x: i < 3 ? 2 : W - 2 - TILE.w, y: ROWS[i % 3] });

const line = (i: number) => {
  const { left, x, y } = spot(i);
  const from = left ? x + TILE.w : x;
  const to = HUB.x + (left ? -HUB.r : HUB.r) * (y === HUB.y ? 1 : 0.62);
  const end = y === HUB.y ? HUB.y : HUB.y + Math.sign(y - HUB.y) * HUB.r * 0.78;
  const bend = y === HUB.y ? (from + to) / 2 : HUB.x + (left ? -36 : 36);
  return `M${from} ${y}C${bend} ${y} ${bend} ${y === HUB.y ? y : y + (end - y) * 0.35} ${to} ${end}`;
};

export function ModulesFigure({ locale, label }: { locale: string; label: string }) {
  const t = NAMES[locale] ?? NAMES.en;
  return (
    <svg viewBox={`0 0 ${W} 520`} role="img" aria-label={`${label}: ${t.modules.join(', ')}`} className="h-auto w-full max-w-[600px] font-display">
      {ICONS.map((id, i) => (
        <g key={id} fill="none" strokeLinecap="round">
          <path d={line(i)} stroke="rgba(147,230,190,.38)" strokeWidth={2.5} />
          <path
            d={line(i)}
            pathLength={100}
            stroke="var(--color-mint)"
            strokeWidth={5}
            strokeDasharray="7 113"
            style={{ animationDelay: `${i * -0.7}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
            className="motion-safe:animate-[module-pulse_4.2s_linear_infinite] motion-reduce:hidden"
          />
        </g>
      ))}

      <circle cx={HUB.x} cy={HUB.y} r={HUB.r + 10} fill="rgba(147,230,190,.14)" />
      <circle cx={HUB.x} cy={HUB.y} r={HUB.r} fill="var(--color-mint)" />
      <path d="M403 208L777 512L403 816L314 707L554 512L314 317Z" fill="var(--color-navy)" transform={`translate(${HUB.x - 24} ${HUB.y - 38}) scale(.043)`} />
      <text x={HUB.x} y={HUB.y + 29} textAnchor="middle" fontSize={18.5} fontWeight={600} letterSpacing="-.02em" fill="var(--color-navy)">
        {t.hub}
      </text>

      {ICONS.map((id, i) => {
        const { x, y } = spot(i);
        return (
          <g key={id} transform={`translate(${x} ${y - TILE.h / 2})`}>
            <rect width={TILE.w} height={TILE.h} rx={18} fill="#fff" />
            <svg x={14} y={25} width={30} height={30} className="text-mint-deep">
              <ErpIcon id={id} />
            </svg>
            <text x={54} y={47.5} fontSize={22} fontWeight={600} letterSpacing="-.02em" fill="var(--color-navy)">
              {t.modules[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
