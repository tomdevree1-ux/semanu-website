import { BrandText } from '@/components/BrandText';
import { DEMO_ROW, demoCards } from '@/content/demo';
import { DemoRow } from './DemoRow';

/** Row of demo configurators with its title, the same on the homepage and the configurator page. */
export function TryMeSection({ locale, id, besideMenu = false }: { locale: string; id?: string; /** The page has a side menu (PageNav). */ besideMenu?: boolean }) {
  const t = DEMO_ROW[locale] ?? DEMO_ROW.en;
  return (
    <section id={id} className="scroll-mt-24 overflow-x-clip bg-band-tint py-[clamp(72px,11vh,140px)] text-ink">
      <DemoRow cards={demoCards(locale)} t={t} besideMenu={besideMenu}>
        <h2 className="h2 text-balance text-ink"><BrandText>{t.title}</BrandText></h2>
        <p className="lead mt-5 text-ink-soft">{t.text}</p>
      </DemoRow>
    </section>
  );
}
