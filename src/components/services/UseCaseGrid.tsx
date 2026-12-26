import { BrandText } from '@/components/BrandText';
import { TrackedLink } from '@/components/TrackedLink';
import type { ProductTile } from '@/content/configurators';

/** Numbered rows without cards. An item with its own page links to it. */
export function UseCaseGrid({ title, items }: { title: string; items: ProductTile[] }) {
  return (
    <section className="bg-paper py-[clamp(36px,4.6vw,68px)] text-ink">
      <div className="container-site">
        <h2 className="font-display font-semibold leading-[1.12] tracking-[-0.03em] text-navy text-[clamp(30px,3.6vw,54px)] max-w-[20ch]">
          <BrandText>{title}</BrandText>
        </h2>
        <div className="mt-[clamp(44px,5vw,72px)] grid gap-x-16 gap-y-[clamp(40px,4vw,56px)] md:grid-cols-3">
          {items.map((c, i) => (
            <div key={c.title} className="group relative border-t border-[var(--line)] pt-6">
              <span className="text-sm text-mint-deep">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 font-display leading-tight text-[clamp(20px,1.6vw,24px)] font-semibold tracking-[-0.02em] text-navy">
                {c.href ? (
                  <TrackedLink
                    href={c.href}
                    event="service_cta_clicked"
                    eventParams={{ service: `configurator_${c.href.split('/').pop()}`, from: 'product_grid' }}
                    className="text-mint-deep underline decoration-mint-deep/40 underline-offset-4 after:absolute after:inset-0 group-hover:decoration-mint-deep"
                  >
                    {c.title}
                  </TrackedLink>
                ) : (
                  <BrandText>{c.title}</BrandText>
                )}
              </h3>
              <p className="mt-3 max-w-[40ch] text-[15.5px] leading-relaxed text-ink-soft">
                <BrandText>{c.text}</BrandText>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
