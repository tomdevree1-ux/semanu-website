import { getProductPage, isProductLive, productPath } from './configurators';
import { CABINETS } from './configurators/cabinets';
import { SHUTTERS } from './configurators/shutters';
import { SOFA } from './configurators/sofa';
import type { ProductPage } from './configurators/types';
import { env } from '@/lib/env';

// The row of demo configurators on the homepage and the configurator page (DemoRow).
// Every demo opens in its own tab (Tom, 29 December 2026).

type Text = Record<'nl' | 'en' | 'de' | 'fr' | 'es', string>;
type Demo = {
  id: string;
  /** Where the demo runs; `[locale]` is the language of the page. */
  src: string;
  image: string;
  name: Text;
  text: Text;
  /** Landing page of this product. With `hidden`, the demo itself waits for that page as well. */
  page?: ProductPage;
  hidden?: boolean;
};

export const DEMO_ROW: Record<string, { title: string; text: string; button: string; tab: string; more: string; prev: string; next: string; pause: string; play: string }> = {
  nl: {
    title: 'Probeer onze 3D\u2011configurators zelf',
    text: 'Kies een product en stel het samen: alles past zich meteen aan. Elke demo opent in een nieuw tabblad en verstuurt niets.',
    button: 'Probeer het zelf', tab: 'opent in een nieuw tabblad', more: 'Meer uitleg', prev: 'Vorige demo', next: 'Volgende demo', pause: 'Beweging stoppen', play: 'Beweging starten',
  },
  en: {
    title: 'Try our 3D configurators yourself',
    text: 'Pick a product and put it together: everything updates as you go. Every demo opens in a new tab and sends nothing.',
    button: 'Try it yourself', tab: 'opens in a new tab', more: 'Learn more', prev: 'Previous demo', next: 'Next demo', pause: 'Stop the movement', play: 'Start the movement',
  },
  de: {
    title: 'Testen Sie unsere 3D\u2011Konfiguratoren selbst',
    text: 'Wählen Sie ein Produkt und stellen Sie es zusammen: alles passt sich sofort an. Jede Demo öffnet sich in einem neuen Tab und versendet nichts.',
    button: 'Selbst ausprobieren', tab: 'öffnet sich in einem neuen Tab', more: 'Mehr erfahren', prev: 'Vorherige Demo', next: 'Nächste Demo', pause: 'Bewegung anhalten', play: 'Bewegung starten',
  },
  fr: {
    title: 'Essayez vous-même nos configurateurs 3D',
    text: 'Choisissez un produit et composez-le : tout s’adapte aussitôt. Chaque démo s’ouvre dans un nouvel onglet et n’envoie rien.',
    button: 'Essayez-le', tab: 's’ouvre dans un nouvel onglet', more: 'En savoir plus', prev: 'Démo précédente', next: 'Démo suivante', pause: 'Arrêter le défilement', play: 'Lancer le défilement',
  },
  es: {
    title: 'Pruebe usted mismo nuestros configuradores 3D',
    text: 'Elija un producto y configúrelo: todo se adapta al instante. Cada demo se abre en una pestaña nueva y no envía nada.',
    button: 'Pruébelo', tab: 'se abre en una pestaña nueva', more: 'Más información', prev: 'Demo anterior', next: 'Demo siguiente', pause: 'Detener el movimiento', play: 'Iniciar el movimiento',
  },
};

const DEMOS: Demo[] = [
  {
    id: 'cabinets',
    src: CABINETS.demo!.src,
    image: '/configurators/tiles/cabinets.jpg',
    name: { nl: 'Maatkasten', en: 'Fitted wardrobes', de: 'Schränke nach Maß', fr: 'Armoires sur mesure', es: 'Armarios a medida' },
    text: {
      nl: 'Ook onder een schuin dak, met indeling per module.',
      en: 'Under a sloped ceiling too, with an interior per module.',
      de: 'Auch unter der Dachschräge, mit Einteilung pro Modul.',
      fr: 'Même sous une pente de toit, avec un aménagement par module.',
      es: 'También bajo un techo inclinado, con interior por módulo.',
    },
    page: CABINETS,
  },
  {
    id: 'sofa',
    src: SOFA.demo!.src,
    image: '/configurators/tiles/sofa.jpg',
    name: { nl: 'Sofa’s', en: 'Sofas', de: 'Sofas', fr: 'Canapés', es: 'Sofás' },
    text: {
      nl: 'Vijf opstellingen en vijf stoffen, met richtprijs.',
      en: 'Five layouts and five fabrics, with an indicative price.',
      de: 'Fünf Formen und fünf Stoffe, mit Richtpreis.',
      fr: 'Cinq compositions et cinq tissus, avec un prix indicatif.',
      es: 'Cinco composiciones y cinco telas, con precio orientativo.',
    },
    page: SOFA,
  },
  {
    id: 'shutters',
    src: SHUTTERS.demo!.src,
    image: '/configurators/tiles/shutters.jpg',
    name: { nl: 'Rolluiken en screens', en: 'Roller shutters and screens', de: 'Rollläden und Screens', fr: 'Volets roulants et screens', es: 'Persianas y screens' },
    text: {
      nl: 'Van dagmaat tot stuklijst, met doorsnede van de muur.',
      en: 'From opening to parts list, with a section of the wall.',
      de: 'Vom Öffnungsmaß zur Stückliste, mit Schnitt durch die Wand.',
      fr: 'De la baie à la nomenclature, avec une coupe du mur.',
      es: 'Del hueco a la lista de piezas, con una sección del muro.',
    },
    page: SHUTTERS,
    hidden: true,
  },
  {
    id: 'table',
    src: '/configurator-tafel/index.html',
    image: '/configurators/tiles/table.jpg',
    name: { nl: 'Tafels', en: 'Tables', de: 'Tische', fr: 'Tables', es: 'Mesas' },
    text: {
      nl: 'Vorm, tafelblad en kleur van het onderstel.',
      en: 'Shape, table top and colour of the base.',
      de: 'Form, Tischplatte und Farbe des Gestells.',
      fr: 'Forme, plateau et couleur du piètement.',
      es: 'Forma, tablero y color de la base.',
    },
  },
];

/** Address of a demo in the language of the page, always spelled out: without it a demo follows the browser. */
export const demoHref = (src: string, locale: string) => (src.includes('[locale]') ? src.replace('[locale]', locale) : `${src}?locale=${locale}`);

export type DemoCard = { id: string; href: string; image: string; name: string; text: string; more?: string };

/** The demos a visitor may see now, with a link to the landing page where that one exists. */
export function demoCards(locale: string): DemoCard[] {
  const l = (locale in DEMO_ROW ? locale : 'en') as keyof Text;
  return DEMOS.filter((d) => !d.hidden || !env.isProduction || (d.page && isProductLive(d.page))).map((d) => ({
    id: d.id,
    href: demoHref(d.src, l),
    image: d.image,
    name: d.name[l],
    text: d.text[l],
    more: d.page && getProductPage(d.page.slug, l) ? productPath(d.page.slug) : undefined,
  }));
}

/** Tab title of the cabinet demo page (/demo/cabinets). */
export const DEMO_TITLE: Record<string, string> = {
  nl: 'Demo: stel een kast op maat samen in 3D',
  en: 'Demo: design a made to measure cabinet in 3D',
  de: 'Demo: Schrank nach Maß in 3D gestalten',
  fr: 'Démo : composer une armoire sur mesure en 3D',
  es: 'Demo: diseñe un armario a medida en 3D',
};
