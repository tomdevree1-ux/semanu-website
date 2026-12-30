import Image from 'next/image';
import type { Feature } from '@/content/configurators/types';
import { DocScroll } from './DocScroll';

// Look of the landing pages, shared by the product pages and the client cases.

export const SECTION = 'bg-paper py-[clamp(36px,4.6vw,68px)] text-ink';
export const H2 = 'max-w-[24ch] text-balance font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)]';
export const CARD_H2 = 'font-display font-semibold leading-[1.1] tracking-[-0.03em] text-navy text-[clamp(26px,2.6vw,40px)]';
export const LEAD = 'mt-5 max-w-[60ch] text-[clamp(17px,1.3vw,20px)] leading-[1.65] text-ink-soft';
export const PAD = 'p-[clamp(24px,2.4vw,36px)]';
export const CARD = `rounded-[24px] border border-[var(--line)] bg-white ${PAD}`;
export const CARD_TITLE = 'font-display text-[clamp(22px,1.9vw,30px)] font-semibold leading-tight tracking-[-0.02em] text-navy';
export const CARD_TEXT = 'mt-3 text-[clamp(16px,1.15vw,18px)] leading-relaxed text-ink-soft';
export const GRID = 'mt-[clamp(28px,3vw,48px)] grid gap-5';
export const DARK_GRADIENT =
  'radial-gradient(120% 140% at 88% 8%, rgba(147,230,190,0.20), rgba(147,230,190,0) 55%), radial-gradient(90% 120% at 0% 100%, rgba(147,230,190,0.10), rgba(147,230,190,0) 50%)';

export function FeatureCard({ feature, locale = 'en' }: { feature: Feature; locale?: string }) {
  const text = (
    <>
      <h3 className={CARD_TITLE}>{feature.title}</h3>
      <p className={CARD_TEXT}>{feature.text}</p>
    </>
  );
  if (feature.docs) {
    return (
      <div className={`${CARD} grid items-center gap-x-10 gap-y-6 md:grid-cols-[2fr_3fr] lg:col-span-2`}>
        <div>{text}</div>
        <DocScroll docs={feature.docs} locale={locale} sizes="(min-width:1024px) 38vw, 92vw" />
      </div>
    );
  }
  if (!feature.image) return <div className={`rounded-[24px] bg-mint/20 ${PAD}`}>{text}</div>;
  return (
    <div className="grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-white md:grid-cols-2 lg:col-span-2">
      <div className={PAD}>{text}</div>
      {feature.image.framed ? (
        <div className="flex items-center bg-navy p-[clamp(16px,1.6vw,24px)] md:min-h-[300px]" style={{ backgroundImage: DARK_GRADIENT }}>
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[12px]">
            <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      ) : (
        <div className={`relative aspect-[3/2] md:aspect-auto ${feature.image.device ? 'md:min-h-[clamp(240px,21.5vw,312px)]' : 'md:min-h-[300px]'}`}>
          <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
    </div>
  );
}
