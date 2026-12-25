import { ErpIcon } from '@/components/ErpSystem';

// Puzzle of modules for "What is modular business software?". The picture has
// blank pieces; the names and icons are real text on top, so they stay sharp
// and follow the language. Same names and icons as the ERP builder.

type Names = { hub: string; modules: [string, string, string, string, string, string] };

const NAMES: Record<string, Names> = {
  nl: { hub: 'AI-laag', modules: ['CRM', 'Configurator', 'Offerte', 'Planning', 'Productie', 'Facturatie'] },
  en: { hub: 'AI layer', modules: ['CRM', 'Configurator', 'Quotes', 'Planning', 'Production', 'Invoicing'] },
  de: { hub: 'AI-Schicht', modules: ['CRM', 'Konfigurator', 'Angebote', 'Planung', 'Produktion', 'Rechnungen'] },
  fr: { hub: 'Couche AI', modules: ['CRM', 'Configurateur', 'Devis', 'Planning', 'Production', 'Facturation'] },
  es: { hub: 'Capa AI', modules: ['CRM', 'Configurador', 'Ofertas', 'Planificación', 'Producción', 'Facturación'] },
};

/** Icon, centre and top of each label, in pixels of the picture: the middle of the free
 *  part of each piece, clear of the tabs and sockets. */
const LABELS = [
  { id: 'crm', x: 294, y: 232 },
  { id: 'configurator', x: 806, y: 232 },
  { id: 'quotes', x: 1254, y: 232 },
  { id: 'planning', x: 294, y: 750 },
  { id: 'production', x: 1198, y: 750 },
  { id: 'invoicing', x: 746, y: 1296 },
];
const ICON = 68;

export function ModulesFigure({ locale, label }: { locale: string; label: string }) {
  const t = NAMES[locale] ?? NAMES.en;
  return (
    <svg viewBox="0 0 1492 1580" role="img" aria-label={`${label}: ${t.modules.join(', ')}`} className="h-auto w-full max-w-[600px] font-display">
      <image href="/modules-puzzle.webp" width={1492} height={1580} />
      <g fontSize={50} fontWeight={600} letterSpacing="-.02em" textAnchor="middle" fill="var(--color-navy)">
        {LABELS.map(({ id, x, y }, i) => (
          <g key={id}>
            <svg x={x - ICON / 2} y={y} width={ICON} height={ICON} className="text-navy">
              <ErpIcon id={id} />
            </svg>
            {/* Longer French and Spanish names need a smaller size between the two sockets. */}
            <text x={x} y={y + ICON + 50} fontSize={id === 'configurator' && /eur$|dor$/.test(t.modules[i]) ? 45 : undefined}>
              {t.modules[i]}
            </text>
          </g>
        ))}
        <path d="M403 208L777 512L403 816L314 707L554 512L314 317Z" transform="translate(684 598) scale(.115)" />
        <text x={746} y={776}>
          {t.hub}
        </text>
      </g>
    </svg>
  );
}
