// Continuous band with the names of known platforms, soft fade at both edges.
// The list is rendered twice; the track moves by half its width and loops.

const FADE = 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)';
const GAP = 'gap-[clamp(32px,4vw,64px)] pr-[clamp(32px,4vw,64px)]';
const TONE = {
  dark: 'text-white/45 hover:text-white/80',
  light: 'text-navy/60 hover:text-navy',
};

// Same pace for every band: the loop time follows the length of the list
// (average glyph 0.52em, gap about 2.46em; twelve names take 38 seconds).
export function bandSeconds(names: string[]): number {
  const em = names.reduce((sum, name) => sum + name.length * 0.52 + 2.46, 0);
  return Math.round(em * 0.46 * 10) / 10;
}

export function LogoBand({ logos, tone, className = '' }: { logos: { name: string; src?: string }[]; tone: keyof typeof TONE; className?: string }) {
  return (
    <div className={`semanu-marquee relative overflow-hidden ${className}`} style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
      <ul
        className={`semanu-marquee-track flex w-max items-center motion-reduce:w-auto motion-reduce:flex-wrap ${GAP}`}
        style={{ animationDuration: `${bandSeconds(logos.map((l) => l.name))}s` }}
      >
        {[...logos, ...logos].map((logo, i) => (
          <li
            key={`${logo.name}-${i}`}
            aria-hidden={i >= logos.length || undefined}
            className={`shrink-0 whitespace-nowrap font-display text-[clamp(18px,1.7vw,26px)] font-semibold tracking-[-0.02em] transition-colors duration-200 ${TONE[tone]} ${i >= logos.length ? 'motion-reduce:hidden' : ''}`}
          >
            {logo.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo.src} alt={logo.name} className="h-[clamp(20px,1.7vw,30px)] w-auto opacity-70" />
            ) : (
              logo.name
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
