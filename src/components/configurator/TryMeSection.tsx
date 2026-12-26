import { BrandText } from '@/components/BrandText';
import { TryMeEmbed } from './TryMeEmbed';
import { TRY_ME, type ConfLocale } from '@/content/demo';

/** The live configurator with its title, the same on the homepage and the configurator page. */
export function TryMeSection({ locale, id }: { locale: string; id?: string }) {
  const t = TRY_ME[locale as ConfLocale] ?? TRY_ME.en;
  return (
    <section id={id} className="scroll-mt-24 bg-band-tint py-[clamp(72px,11vh,140px)] text-ink">
      <div className="container-site">
        <h2 className="h2 text-balance text-ink"><BrandText>{t.title}</BrandText></h2>
        <p className="lead mt-5 text-ink-soft">{t.text}</p>
        <div className="mt-10">
          <TryMeEmbed locale={locale} />
        </div>
      </div>
    </section>
  );
}
