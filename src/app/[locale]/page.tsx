import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo/metadata';
import { Link } from '@/i18n/navigation';
import { SiteShell } from '@/components/SiteShell';
import { BrandText } from '@/components/BrandText';
import { ServicesPuzzle } from '@/components/ServicesPuzzle';
import { HomeCases } from '@/components/HomeCases';
import { HomeFacts } from '@/components/HomeFacts';
import { TryMeSection } from '@/components/configurator/TryMeSection';
import { JsonLd } from '@/components/JsonLd';
import { serviceLinks, type ServicesLocale } from '@/content/services';
import { CASE_STUDIES } from '@/content/caseStudies';
import { env } from '@/lib/env';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    // Brand first (Tom, December 2026): titles carry no site suffix anymore.
    de: 'SEMANU: 3D-Konfiguratoren und Unternehmenssoftware für KMU',
    fr: 'SEMANU : configurateurs 3D et logiciels d’entreprise pour PME',
    en: 'SEMANU: 3D configurators and business software for SMEs',
    es: 'SEMANU: configuradores 3D y software empresarial para pymes',
    nl: 'SEMANU: 3D-configuratoren en bedrijfssoftware voor kmo’s',
  };
  const descriptions: Record<string, string> = {
    de: 'semanu ist der digitale Partner für KMU in Europa: 3D-Konfiguratoren und Unternehmenssoftware nach Maß mit KI als Motor. Schneller und günstiger digitalisieren.',
    fr: 'semanu est le partenaire digital des PME en Europe : configurateurs 3D et logiciels d’entreprise sur mesure avec l’IA comme moteur. Plus vite, à moindre coût.',
    en: 'semanu is the digital partner for SMEs in Europe: 3D configurators and custom business software with AI as the engine. Digitalise faster and more affordably.',
    es: 'semanu es el socio digital para pymes en Europa: configuradores 3D y software empresarial a medida con la IA como motor. Digitalizar más rápido y más económico.',
    nl: '3D-configuratoren en bedrijfssoftware op maat voor kmo’s, gebouwd met AI als motor. U wordt eigenaar en semanu blijft uw servicepartner als u dat wilt.',
  };
  const title = titles[locale] ?? titles.nl;
  return pageMetadata({ title, description: descriptions[locale] ?? descriptions.nl, path: '', locale });
}

// Every case we have, in the order of `cases` in each language (Tom, 30 December 2026: all of them take turns).
// A case that is still a draft stays away on the live site.
const CASE_MEDIA = [
  { img: '/portfolio/poortland-mockup.jpg', href: '/references/poortland' },
  { img: '/portfolio/geert-en-henk-laptop-close.jpg', href: '/references/geert-en-henk' },
  { img: '/portfolio/kastenconfigurator-kiosk.jpg', href: '/references' },
];

type HomeContent = {
  hero: { h1: string; sub: string; cta: string };
  kloof: { title: string; text: string };
  servicesHead: { title: string };
  trio: { title: string; text: string }[];
  factsHead: { title: string; link: string };
  facts: { value: number | null; prefix?: string; label: string; desc: string }[];
  aiFirst: { body: string; cta: string };
  refHead: { title: string; link: string };
  refIntro: string;
  cases: { client: string; text: string; alt: string }[];
  final: { title: string; cta: string };
};

const en: HomeContent = {
  hero: {
    h1: '3D configurators and business software for SMEs',
    sub: 'Turning ambition into digital advantage: built to measure, with AI as the engine.',
    cta: 'Start the conversation',
  },
  kloof: {
    title: 'Falling behind digitally',
    text: 'Many manufacturers work with separate systems. Data is copied by hand between CRM, ERP and spreadsheets, quotes take too long and mistakes slip in. Standard software rarely solves this, because it does not adapt to your process. That way your software slows down your growth.',
  },
  servicesHead: { title: 'From idea to working software.' },
  trio: [
    { title: 'One plan', text: 'Strong results start with a clear plan that connects your processes and goals.' },
    { title: 'One team', text: 'Design and engineering in one team with AI as an amplifier instead of silos.' },
    { title: 'One partner', text: 'From the first sketch to software that runs every day, without handovers or gaps in the flow. Focused on the long term.' },
  ],
  factsHead: { title: 'Why businesses choose semanu', link: 'About us' },
  facts: [
    { value: 1, label: 'point of contact', desc: 'You always talk to the same person.' },
    { value: 10, prefix: '+', label: 'years experience', desc: 'Digital projects for SMEs.' },
    { value: 175, label: 'configurators built', desc: 'Prototypes and client versions in 3D.' },
    { value: null, prefix: 'AI', label: 'driven', desc: 'AI as the engine but only where it is demonstrably useful.' },
  ],
  aiFirst: {
    body: 'AI comes first in every step we take, as an amplifier and not a replacement. Our experts combine AI with human expertise to make software development, business processes and digital workflows faster and smarter. Control stays with our people: through continuous feedback they review and improve what AI produces. The result is better software, more efficient processes and faster digital solutions for your business.',
    cta: 'Start the conversation',
  },
  refHead: { title: 'From expertise to measurable results.', link: 'All client stories' },
  refIntro:
    'See how semanu helps SMEs digitalise with 3D configurators and custom business software with concrete results from practice.',
  cases: [
    {
      client: 'Poortland ERP',
      text: 'From first customer contact to installation: quoting, production and planning connected in one digital flow.',
      alt: 'Poortland on tablet and phone: the website and the lead overview in their custom platform',
    },
    {
      client: 'Geert en Henk 3D Configurator',
      text: 'Customers put together their outdoor stable in 3D and see the price at once, transport and assembly included.',
      alt: 'Laptop on a wooden workbench in a horse stable, showing the 3D configurator of Geert en Henk',
    },
    {
      client: 'SEMANU 3D Configurator Kiosk',
      text: 'Customers configure their products themselves on an immersive interactive kiosk, live in 3D and with the right price straight away.',
      alt: 'Interactive kiosk with a 3D wardrobe configurator in a showroom',
    },
  ],
  final: { title: 'Ready to grow digitally without the technical hassle?', cta: 'Start the conversation' },
};

const de: HomeContent = {
  hero: {
    h1: '3D-\u2060Konfiguratoren und Unternehmenssoftware für KMU',
    sub: 'Von Ambition zu digitalem Vorsprung: maßgeschneidert, mit KI als Motor.',
    cta: 'Gespräch starten',
  },
  kloof: {
    title: 'Digital im Rückstand',
    text: 'Viele Fertigungsbetriebe arbeiten mit getrennten Systemen. Daten werden von Hand zwischen CRM, ERP und Tabellen kopiert, Angebote dauern zu lange und es schleichen sich Fehler ein. Standardsoftware löst das selten, denn sie passt sich Ihrem Prozess nicht an. So bremst Ihre Software das Wachstum Ihres Unternehmens.',
  },
  servicesHead: { title: 'Von der Idee zur funktionierenden Software.' },
  trio: [
    { title: 'Ein Plan', text: 'Starke Ergebnisse beginnen mit einem klaren Plan, der Ihre Prozesse und Ziele verbindet.' },
    { title: 'Ein Team', text: 'Design und Entwicklung in einem Team mit KI als Verstärker statt Silos.' },
    { title: 'Ein Partner', text: 'Von der ersten Skizze bis zur Software im täglichen Einsatz, ohne Übergaben oder Lücken im Ablauf. Auf lange Sicht ausgerichtet.' },
  ],
  factsHead: { title: 'Warum Unternehmen semanu wählen.', link: 'Über uns' },
  facts: [
    { value: 1, label: 'Ansprechpartner', desc: 'Sie sprechen immer mit derselben Person.' },
    { value: 10, prefix: '+', label: 'Jahre Erfahrung', desc: 'Digitale Projekte für KMU.' },
    { value: 175, label: 'Konfiguratoren gebaut', desc: 'Prototypen und Kundenversionen in 3D.' },
    { value: null, prefix: 'KI', label: 'im Einsatz', desc: 'KI als Motor aber nur dort, wo es nachweisbar nützlich ist.' },
  ],
  aiFirst: {
    body: 'KI steht bei jedem Schritt an erster Stelle, als Verstärker und nicht als Ersatz. Unsere Experten kombinieren KI mit menschlicher Expertise, um Softwareentwicklung, Geschäftsprozesse und digitale Workflows schneller und intelligenter zu machen. Die Kontrolle bleibt bei unseren Menschen: über kontinuierliches Feedback prüfen und verbessern sie die Ergebnisse der KI. So entstehen bessere Software, effizientere Prozesse und schnellere digitale Lösungen für Ihr Unternehmen.',
    cta: 'Gespräch starten',
  },
  refHead: { title: 'Von Expertise zu messbaren Ergebnissen.', link: 'Alle Referenzen' },
  refIntro:
    'Entdecken Sie, wie semanu KMU beim Digitalisieren hilft mit 3D-Konfiguratoren und Unternehmenssoftware nach Maß mit konkreten Ergebnissen aus der Praxis.',
  cases: [
    {
      client: 'Poortland ERP',
      text: 'Vom ersten Kundenkontakt bis zur Montage: Angebot, Produktion und Planung verbunden in einem digitalen Ablauf.',
      alt: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform',
    },
    {
      client: 'Geert en Henk 3D Configurator',
      text: 'Kunden stellen ihren Pferdestall in 3D zusammen und sehen sofort den Preis samt Transport und Montage.',
      alt: 'Laptop auf einer Werkbank aus Holz in einem Pferdestall mit dem 3D-Konfigurator von Geert en Henk',
    },
    {
      client: 'SEMANU 3D Configurator Kiosk',
      text: 'Kunden stellen ihre Produkte selbst an einem immersiven interaktiven Kiosk zusammen, live in 3D und sofort mit dem richtigen Preis.',
      alt: 'Interaktiver Kiosk mit einem 3D-Schrankkonfigurator in einem Showroom',
    },
  ],
  final: { title: 'Bereit, digital zu wachsen ohne technischen Aufwand?', cta: 'Gespräch starten' },
};

const fr: HomeContent = {
  hero: {
    h1: 'Configurateurs 3D et logiciels d’entreprise pour PME',
    sub: 'De l’ambition à l’avance digitale : sur mesure, avec l’IA comme moteur.',
    cta: 'Démarrer la conversation',
  },
  kloof: {
    title: 'En retard sur le digital',
    text: "Beaucoup d'entreprises de fabrication travaillent avec des systèmes séparés. Les données sont copiées à la main entre le CRM, l'ERP et les tableurs, les devis prennent trop de temps et des erreurs s'y glissent. Un logiciel standard règle rarement le problème, car il ne s'adapte pas à votre processus. Votre logiciel freine ainsi la croissance de votre entreprise.",
  },
  servicesHead: { title: 'De l’idée au logiciel opérationnel.' },
  trio: [
    { title: 'Un plan', text: 'Les bons résultats commencent par un plan clair qui relie vos processus et vos objectifs.' },
    { title: 'Une équipe', text: 'Design et développement dans une seule équipe avec l’IA comme amplificateur plutôt que des silos.' },
    { title: 'Un partenaire', text: 'De la première esquisse au logiciel utilisé chaque jour, sans transferts ni ruptures dans le flux. Orienté long terme.' },
  ],
  factsHead: { title: 'Pourquoi les entreprises choisissent semanu', link: 'À propos' },
  facts: [
    { value: 1, label: 'interlocuteur', desc: 'Vous parlez toujours à la même personne.' },
    { value: 10, prefix: '+', label: 'ans d’expérience', desc: 'Projets digitaux pour les PME.' },
    { value: 175, label: 'configurateurs réalisés', desc: 'Prototypes et versions clients en 3D.' },
    { value: null, prefix: 'IA', label: 'intégrée', desc: 'L’IA comme moteur mais seulement là où elle est réellement utile.' },
  ],
  aiFirst: {
    body: 'L’IA passe en premier à chaque étape, comme amplificateur et non comme remplacement. Nos experts combinent l’IA avec l’expertise humaine pour rendre le développement logiciel, les processus métier et les workflows digitaux plus rapides et plus intelligents. Le contrôle reste chez nos équipes : grâce à un feedback continu, elles évaluent et améliorent les résultats de l’IA. Ainsi nous obtenons de meilleurs logiciels, des processus plus efficaces et des solutions digitales plus rapides pour votre entreprise.',
    cta: 'Démarrer la conversation',
  },
  refHead: { title: 'De l’expertise à des résultats mesurables.', link: 'Toutes les références' },
  refIntro:
    'Découvrez comment semanu aide les PME à se digitaliser avec des configurateurs 3D et des logiciels d’entreprise sur mesure avec des résultats concrets issus du terrain.',
  cases: [
    {
      client: 'Poortland ERP',
      text: 'Du premier contact client à la pose : devis, production et planification reliés dans un seul flux digital.',
      alt: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure',
    },
    {
      client: 'Geert en Henk 3D Configurator',
      text: 'Les clients composent leur écurie en 3D et voient aussitôt le prix, transport et montage compris.',
      alt: 'Ordinateur portable sur un établi en bois dans une écurie, avec le configurateur 3D de Geert en Henk',
    },
    {
      client: 'SEMANU 3D Configurator Kiosk',
      text: 'Les clients configurent leurs produits sur une borne interactive immersive, en direct en 3D et avec le bon prix tout de suite.',
      alt: 'Borne interactive avec un configurateur 3D d’armoires dans un showroom',
    },
  ],
  final: { title: 'Prêt à grandir digitalement sans tracas technique ?', cta: 'Démarrer la conversation' },
};

const es: HomeContent = {
  hero: {
    h1: 'Configuradores 3D y software empresarial para pymes',
    sub: 'De la ambición a la ventaja digital: a medida, con la IA como motor.',
    cta: 'Iniciar la conversación',
  },
  kloof: {
    title: 'Rezago digital',
    text: 'Muchas empresas de fabricación trabajan con sistemas separados. Los datos se copian a mano entre el CRM, el ERP y las hojas de cálculo, los presupuestos tardan demasiado y se cuelan errores. Un paquete estándar rara vez lo resuelve, porque no se adapta a su proceso. Así, su software frena el crecimiento de su empresa.',
  },
  servicesHead: { title: 'De la idea al software en funcionamiento.' },
  trio: [
    { title: 'Un plan', text: 'Los buenos resultados empiezan con un plan claro que conecta sus procesos y objetivos.' },
    { title: 'Un equipo', text: 'Diseño y desarrollo en un solo equipo con la IA como amplificador en lugar de silos.' },
    { title: 'Un socio', text: 'Del primer boceto al software que funciona cada día, sin traspasos ni huecos en el flujo. Orientado al largo plazo.' },
  ],
  factsHead: { title: 'Por qué las empresas eligen semanu', link: 'Sobre nosotros' },
  facts: [
    { value: 1, label: 'interlocutor', desc: 'Siempre habla con la misma persona.' },
    { value: 10, prefix: '+', label: 'años de experiencia', desc: 'Proyectos digitales para pymes.' },
    { value: 175, label: 'configuradores creados', desc: 'Prototipos y versiones para clientes en 3D.' },
    { value: null, prefix: 'IA', label: 'integrada', desc: 'La IA como motor pero solo donde resulta demostrablemente útil.' },
  ],
  aiFirst: {
    body: 'La IA va primero en cada paso, como amplificador y no como sustituto. Nuestros expertos combinan la IA con la experiencia humana para hacer el desarrollo de software, los procesos de negocio y los flujos digitales más rápidos e inteligentes. El control sigue en manos de nuestro equipo: mediante feedback continuo revisan y mejoran los resultados de la IA. Así logramos mejor software, procesos más eficientes y soluciones digitales más rápidas para su empresa.',
    cta: 'Iniciar la conversación',
  },
  refHead: { title: 'De la experiencia a resultados medibles.', link: 'Todas las referencias' },
  refIntro:
    'Descubra cómo semanu ayuda a las pymes a digitalizarse con configuradores 3D y software empresarial a medida con resultados concretos de la práctica.',
  cases: [
    {
      client: 'Poortland ERP',
      text: 'Del primer contacto con el cliente a la instalación: presupuesto, producción y planificación conectados en un único flujo digital.',
      alt: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida',
    },
    {
      client: 'Geert en Henk 3D Configurator',
      text: 'Los clientes componen su cuadra en 3D y ven al momento el precio con transporte y montaje.',
      alt: 'Portátil sobre un banco de madera en una cuadra, con el configurador 3D de Geert en Henk',
    },
    {
      client: 'SEMANU 3D Configurator Kiosk',
      text: 'Los clientes configuran sus productos en un quiosco interactivo inmersivo, en directo en 3D y con el precio correcto al instante.',
      alt: 'Quiosco interactivo con un configurador 3D de armarios en un showroom',
    },
  ],
  final: { title: '¿Listo para crecer digitalmente sin complicaciones técnicas?', cta: 'Iniciar la conversación' },
};

const nl: HomeContent = {
  hero: {
    h1: '3D-\u2060configuratoren en bedrijfssoftware voor kmo’s',
    sub: 'Op maat gebouwd met AI als motor en het mooiste van al: u wordt zelf eigenaar.',
    cta: 'Start het gesprek',
  },
  kloof: {
    title: 'Digitaal achterop',
    text: 'Veel maakbedrijven werken met losse systemen. Gegevens worden handmatig gekopieerd tussen CRM, ERP en spreadsheets, offertes maken duurt te lang en er sluipen fouten in. Een standaardpakket lost dat zelden op, want het beweegt niet mee met uw proces. Zo remt uw software de groei van uw bedrijf.',
  },
  servicesHead: { title: 'Van idee tot werkende software.' },
  trio: [
    { title: 'Eén plan', text: 'Sterke resultaten beginnen met een helder plan dat uw processen en doelen verbindt.' },
    { title: 'Eén team', text: 'Ontwerp en ontwikkeling in één team met AI als versterker in plaats van silo’s.' },
    { title: 'Eén partner', text: 'Van de eerste schets tot software die elke dag draait. De software is van u en wij blijven uw servicepartner zolang u dat wilt.' },
  ],
  factsHead: { title: 'Waarom bedrijven voor semanu kiezen.', link: 'Over ons' },
  facts: [
    { value: 1, label: 'aanspreekpunt', desc: 'U praat altijd met dezelfde persoon.' },
    { value: 10, prefix: '+', label: 'jaar ervaring', desc: 'Digitale projecten voor kmo’s.' },
    { value: 175, label: 'configurators gebouwd', desc: 'Prototypes en klantversies in 3D.' },
    { value: null, prefix: 'AI', label: 'driven', desc: 'AI als motor maar alleen daar waar het aantoonbaar nuttig is.' },
  ],
  aiFirst: {
    body: 'AI staat bij elke stap voorop, als versterker en niet als vervanger. Onze experts combineren AI met menselijke expertise om softwareontwikkeling, bedrijfsprocessen en digitale workflows sneller en slimmer te maken. De controle blijft bij onze mensen: via continue feedback beoordelen en verbeteren zij de output van AI. Zo realiseren we betere software, efficiëntere processen en snellere digitale oplossingen voor uw bedrijf.',
    cta: 'Start het gesprek',
  },
  refHead: { title: 'Van expertise naar meetbaar resultaat.', link: 'Alle referenties' },
  refIntro:
    'Ontdek hoe semanu kmo’s helpt digitaliseren met 3D-configuratoren en bedrijfssoftware op maat met concrete resultaten uit de praktijk.',
  cases: [
    {
      client: 'Poortland ERP',
      text: 'Van eerste klantcontact tot plaatsing: offerte, productie en planning verbonden in één digitale flow.',
      alt: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat',
    },
    {
      client: 'Geert en Henk 3D Configurator',
      text: 'Klanten stellen hun buitenstal samen in 3D en zien meteen de prijs, inclusief transport en montage.',
      alt: 'Laptop op een houten werkbank in een paardenstal, met de 3D-configurator van Geert en Henk op het scherm',
    },
    {
      client: 'SEMANU 3D Configurator Kiosk',
      text: 'Klanten stellen immersief hun producten zelf samen op een interactieve kiosk, live in 3D en met meteen de juiste prijs.',
      alt: 'Interactieve kiosk met een 3D-kastenconfigurator in een showroom',
    },
  ],
  final: { title: 'Klaar om digitaal te groeien zonder technische rompslomp?', cta: 'Start het gesprek' },
};

const HOME: Record<ServicesLocale, HomeContent> = { en, de, fr, es, nl };

/** A reusable iO-style section header: a large title, an optional ghost pill link
 *  on the right. */
function SectionHead({ title, link, href }: { title: string; link?: string; href?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <h2 className="h2 max-w-[18ch] text-ink"><BrandText>{title}</BrandText></h2>
      {link && href ? (
        <Link
          href={href}
          className="btn btn-ghost-ink"
        >
          {link} <span aria-hidden className="btn-arrow" />
        </Link>
      ) : null}
    </div>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = (['de', 'fr', 'en', 'es', 'nl'].includes(locale) ? locale : 'de') as ServicesLocale;
  // The two services: 3D configurators and business software.
  const services = serviceLinks(loc);
  const h = HOME[loc];
  const drafts = new Set(env.isProduction ? CASE_STUDIES.filter((c) => c.draft).map((c) => `/references/${c.slug}`) : []);
  const cases = h.cases.map((c, i) => ({ ...CASE_MEDIA[i], ...c })).filter((c) => !drafts.has(c.href));

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: h.hero.h1.replace(/\u2060/g, ''),
    description: h.hero.sub.replace('semanu', 'semanu'),
    url: `${env.siteUrl}/${locale}`,
    inLanguage: locale,
    isPartOf: { '@id': `${env.siteUrl}/#website` },
    about: { '@id': `${env.siteUrl}/#organization` },
    dateModified: new Date().toISOString().slice(0, 10),
  };

  return (
    <SiteShell>
      <JsonLd data={webPageLd} />

      {/* ── HERO: full-bleed photo (replaceable at /public/hero-home.jpg) ── */}
      <section className="relative -mt-[72px] flex min-h-[88dvh] items-end overflow-hidden text-ink">
        <div aria-hidden className="absolute inset-0">
          <Image src="/hero-home.jpg" alt="" fill priority sizes="100vw" className="hero-kenburns object-cover object-center" />
          {/* left scrim keeps the dark text legible over the light sky */}
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
          {/* bottom fade dissolves the photo into the section below */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
        </div>

        <div className="container-site relative pb-[clamp(56px,9vh,120px)] pt-[140px]">
          {/* Fluid hero type: keeps scaling up on large screens so the composition
              stays proportional instead of looking small in a centred column. */}
          {/* Blended size: small vw factor + fixed base so laptop stays ~78px
              (like the earlier version); capped at 96px so the H1 stays on two lines on wide screens. */}
          {/* Never break words in the H1 (Tom, December 2026): no automatic hyphenation,
              no break inside a word and a word joiner after "3D-". The 8vw cap keeps the
              longest word ("Unternehmenssoftware") on one line on a small phone. */}
          <h1 className="max-w-[20ch] min-w-0 font-display font-semibold leading-[1.04] tracking-[-0.03em] text-ink text-[min(clamp(38px,24px_+_3.4vw,96px),8vw)] hyphens-manual [overflow-wrap:normal] [text-wrap:balance]">
            {h.hero.h1}
          </h1>
          <p className="hero-inkin mt-[clamp(20px,2vw,34px)] max-w-[62ch] [text-wrap:balance] leading-[1.55] text-ink-soft text-[clamp(16px,1.35vw,24px)]">
            <BrandText>{h.hero.sub}</BrandText>
          </p>
          <div className="mt-[clamp(28px,3vw,44px)]">
            <Link href="/contact" className="btn btn-primary">
              {h.hero.cta} <span aria-hidden className="btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── DE KLOOF GROEIT (problem narrative) ──────────────── */}
      <section className="bg-paper pb-[clamp(64px,10vh,120px)] pt-[clamp(64px,10vh,120px)] text-ink">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-white lg:grid-cols-2">
            <div className="order-2 flex flex-col justify-center p-[clamp(28px,4vw,56px)] lg:order-1">
              <h2 className="h2 text-ink">{h.kloof.title}</h2>
              <p className="lead mt-6 text-ink-soft">{h.kloof.text}</p>
            </div>
            <div className="relative order-1 min-h-[280px] lg:order-2 lg:min-h-[480px]">
              <Image src="/kloof.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── REFERENTIES: uitgelichte cases (vroeg op de pagina als proof) ── */}
      <section className="bg-paper py-[clamp(64px,10vh,120px)] text-ink">
        <div className="container-site">
          <SectionHead title={h.refHead.title} link={h.refHead.link} href="/references" />
          <p className="mt-8 max-w-3xl text-[clamp(17px,1.6vw,20px)] text-ink-soft">
            <BrandText>{h.refIntro}</BrandText>
          </p>

          <HomeCases cases={cases} locale={locale} />
        </div>
      </section>

      {/* ── LIVE DEMO: show a working configurator instead of describing the approach ── */}
      <TryMeSection locale={locale} />

      {/* ── DIENSTEN ─────────────────────────────────────────── */}
      <section className="bg-paper py-[clamp(64px,10vh,120px)] text-ink">
        <div className="container-site">
          <SectionHead title={h.servicesHead.title} />
          <div className="mt-14">
            <ServicesPuzzle services={services} />
          </div>

          {/* AI-first feature banner */}
          <div
            className="relative mt-16 overflow-hidden rounded-[32px] bg-navy p-[clamp(32px,5vw,72px)] text-white sm:rounded-[40px]"
            style={{
              backgroundImage:
                'radial-gradient(120% 140% at 88% 8%, rgba(147,230,190,0.20), rgba(147,230,190,0) 55%), radial-gradient(90% 120% at 0% 100%, rgba(147,230,190,0.10), rgba(147,230,190,0) 50%)',
            }}
          >
            <div className="relative">
              <h2 className="h2">
                AI-first
              </h2>
              <p className="mt-5 text-[clamp(17px,1.6vw,20px)] leading-relaxed text-paper/80">{h.aiFirst.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FACTS & FIGURES: a table on the page background ──── */}
      <section className="bg-paper pb-[clamp(64px,10vh,120px)] text-ink">
        <div className="container-site">
          <SectionHead title={h.factsHead.title} link={h.factsHead.link} href="/about" />
          <HomeFacts facts={h.facts} />
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="bg-paper pb-[clamp(64px,10vh,120px)]">
        <div className="container-site">
          <div className="flex flex-col items-start gap-8 rounded-[32px] bg-navy p-[clamp(32px,5vw,72px)] text-paper sm:rounded-[40px] md:flex-row md:items-center md:justify-between">
            <h2 className="h2 max-w-[20ch] text-white"><BrandText>{h.final.title}</BrandText></h2>
            <Link href="/contact" className="btn btn-spark shrink-0">
              {h.final.cta} <span aria-hidden className="btn-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
