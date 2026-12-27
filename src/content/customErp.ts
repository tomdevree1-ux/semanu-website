// Copy for the custom ERP landing page (/services/custom-erp). The page owns the
// query "have a custom ERP built"; /services/business-software owns "custom
// business software" and the ERP blogs own "what does an ERP cost" and "how do
// you integrate an ERP". Authored NL first: a locale is only published once its
// copy is in CUSTOM_ERP. House style: no dashes, no comma before a coordinating
// conjunction, no middle dot as separator.

import { env } from '@/lib/env';
import type { ErpBuilderCopy } from './erpBuilder';
import { ERP_BUILDER_NL } from './erpBuilder';
import { CUSTOM_ERP_TRANSLATIONS } from './customErpCopy';

/**
 * Approved by Tom on 27 December 2026. While false the page exists on
 * staging only: on production it answers 404 and stays out of the sitemap.
 */
export const CUSTOM_ERP_APPROVED: boolean = true;

export const CUSTOM_ERP_PATH = '/services/custom-erp';

type Card = { title: string; text: string };

export type CustomErpCopy = {
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  h1: string;
  heroSub: string;
  heroCta: string;
  heroImageAlt: string;
  painTitle: string;
  painText: string;
  /** One order as it travels through five loose documents. */
  trace: { mail: string; docs: Record<'mail' | 'quote' | 'list' | 'board' | 'order', string>; product: string; day: string; width: string; height: string; wrong: string; wrongNote: string };
  /** Under the title of the builder. */
  builderText: string;
  builder: ErpBuilderCopy;
  compareTitle: string;
  compareText: string;
  compareHead: { topic: string; existing: string; custom: string };
  compareRows: { topic: string; existing: string; custom: string }[];
  investTitle: string;
  investText: string;
  aiTitle: string;
  aiText: string;
  stepsTitle: string;
  steps: Card[];
  caseTitle: string;
  caseText: string;
  caseLink: string;
  caseImageAlt: string;
  /** Link block on the business software page. */
  teaserTitle: string;
  teaserText: string;
  teaserCta: string;
  /** Second button in the hero of the business software page. */
  calculatorCta: string;
  priceQuestion: string;
  priceLink: string;
  /** Link on the business software page to the full comparison on this page. */
  compareLink: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  finalTitle: string;
  finalText: string;
  finalCta: string;
  finalSecondary: string;
};

export const CUSTOM_ERP: Partial<Record<string, CustomErpCopy>> = {
  nl: {
    metaTitle: 'ERP op maat laten maken - bereken uw richtprijs',
    metaDescription:
      'Kies uw modules en zie meteen wat uw ERP op maat kost. U wordt eigenaar van de software. Voor maakbedrijven die maatwerk verkopen.',
    serviceName: 'ERP op maat',
    h1: 'ERP op maat laten bouwen met AI',
    heroSub:
      'Van offerte en stuklijst tot planning en factuur. Geen onnodige functionaliteiten of vastzitten aan een leverancier. Een ERP-systeem op maat van uw bedrijf, waarvan u eigenaar wordt.',
    heroCta: 'Bereken uw prijs',
    heroImageAlt: 'Voorbeeld van een dashboard in bedrijfssoftware op maat',
    painTitle: 'Waar het nu vaak fout gaat',
    painText: 'Eén ingave, vier keer overgetypt. In uw eigen ERP geeft u de maat één keer in.\nDe offerte, de stuklijst, de planning en de werkbon nemen ze vanzelf over.',
    trace: {
      docs: { mail: 'Mail van de klant', quote: 'Offerte in Word', list: 'Stuklijst in Excel', board: 'Planning op het whiteboard', order: 'Werkbon in het atelier' },
      mail: 'Kunt u een prijs maken voor een schuifpoort van {size}, in RAL\u00a07016?',
      product: 'Schuifpoort',
      day: 'Donderdag',
      width: 'Breedte',
      height: 'Hoogte',
      wrong: '3400',
      wrongNote: 'De poort is 90 cm te kort.',
    },
    builderText:
      'Een ERP-pakket op maat hoeft niet duur te zijn. U koopt alleen de functionaliteiten die u echt gaat gebruiken en dit op maat van uw huidige bedrijfsprocessen. Kies hieronder uw modules en bereken wat uw ERP op maat kost.',
    builder: ERP_BUILDER_NL,
    compareTitle: 'Bestaand ERP-pakket of een ERP op maat?',
    compareText: 'Niet elk bedrijf heeft maatwerk nodig, zo kiest u wat het best aansluit bij uw bedrijf.',
    compareHead: { topic: 'Vergelijking', existing: 'Bestaand pakket', custom: 'ERP op maat bij SEMANU' },
    compareRows: [
      { topic: 'Een offerte voor maatwerk', existing: 'Vaak rekent u toch in Excel, want uw prijsregels passen niet in het pakket', custom: 'Uw prijsregels zitten in het systeem. Offerte en stuklijst volgen vanzelf' },
      { topic: 'Dagelijks gebruik', existing: 'Uw team klikt langs velden en functies die u nooit gebruikt', custom: 'Alleen de schermen die uw team nodig heeft' },
      { topic: 'Een nieuwe collega', existing: 'Meestal een extra licentie, elke maand opnieuw', custom: 'Geen licentie per gebruiker. Hosting en onderhoud via SEMANU zijn optioneel' },
      { topic: 'Iets aanpassen', existing: 'U betaalt voor de aanpassing en vaak opnieuw bij een grote update', custom: 'U betaalt voor de aanpassing maar de code is van u' },
      { topic: 'Kies dit als', existing: 'U werkt zoals de meeste bedrijven in uw sector', custom: 'Bijna elke bestelling anders is en uw team om het pakket heen werkt' },
    ],
    investTitle: 'Een investering die meegroeit',
    investText:
      'Een abonnement is elk jaar opnieuw een kost. Een ERP op maat is een investering die meegroeit met uw bedrijf. Zo zit uw bedrijfskennis niet alleen in de hoofden van mensen maar centraal op één platform.',
    aiTitle: 'Waarom het met AI haalbaar is',
    aiText:
      'Een eigen ERP was lang iets voor grote bedrijven. Wij gebruiken AI bij het hele ontwikkelwerk, waardoor er minder uren in de bouw kruipen. Een ontwikkelaar kijkt alles na voor het bij u in gebruik gaat. AI kan ook in het systeem zelf werk overnemen, zoals een aanvraag lezen of een conceptofferte klaarzetten.',
    stepsTitle: 'Zo gaan we te werk',
    steps: [
      { title: 'Kennismaking', text: 'U toont hoe een bestelling vandaag door uw bedrijf loopt.' },
      { title: 'Business analyse', text: 'Samen leggen we vast wat u nodig hebt en wat eerst komt. Gemiddeld 2 tot 6 werkdagen, inbegrepen in de prijs.' },
      { title: 'Bouw', text: 'U test elk onderdeel in uw eigen testomgeving.' },
      { title: 'Ingebruikname', text: 'We zetten uw gegevens over en begeleiden uw team.' },
      { title: 'Daarna', text: 'We blijven uw softwarepartner, zolang u dat wilt.' },
    ],
    caseTitle: 'Uit de praktijk: Poortland',
    caseText:
      'Voor Poortland, bouwer van poorten en overkappingen in Mechelen, brengen we offerte, productie en planning samen in één digitale flow.',
    caseLink: 'Lees de case',
    caseImageAlt: 'Poortland op tablet en smartphone: het leadoverzicht in hun platform op maat en de website',
    teaserTitle: 'Hebt u een volledig systeem nodig?',
    teaserText: 'Van offerte tot factuur in één ERP op maat. Kies uw modules en zie meteen een richtprijs.',
    teaserCta: 'Bereken de prijs van uw ERP op maat',
    calculatorCta: 'Bereken de prijs van uw ERP',
    priceQuestion: 'Nieuwsgierig wat een ERP op maat voor uw bedrijf kost?',
    priceLink: 'Bereken de prijs van uw ERP op maat',
    compareLink: 'Vergelijk een bestaand ERP-pakket met een ERP op maat',
    faqTitle: 'Veelgestelde vragen over een ERP op maat',
    faq: [
      { q: 'Wat kost een ERP op maat?', a: 'Dat hangt af van de modules en onderdelen die u kiest. Bereken de prijs op deze pagina en u ziet meteen een richtprijs: een eenmalig bedrag en een maandbedrag als SEMANU de hosting en het onderhoud doet. Typt u zelf een optie in, dan bekijken we die eerst en zit ze nog niet in de richtprijs. De business analyse zit in de prijs en is onze eerste stap. Daarna krijgt u een definitieve offerte, zodat u de prijs kent voor we beginnen te bouwen.' },
      { q: 'Waarom beginnen jullie met een business analyse?', a: 'Zo weten we allebei precies wat er gebouwd wordt. We brengen uw manier van werken, uw huidige software en uw uitzonderingen in kaart en leggen vast wat eerst komt. Een analyse duurt gemiddeld 2 tot 6 werkdagen en is inbegrepen in de prijs.' },
      { q: 'Kunnen jullie de gegevens uit ons huidige systeem overzetten?', a: 'Ja, maar die migratie zit niet in de richtprijs. Het werk hangt af van uw huidige systeem, de hoeveelheid gegevens en hoe goed ze bijgehouden zijn. We bekijken dat tijdens de business analyse en geven u er daarna een vaste prijs voor.' },
      { q: 'Kan het samenwerken met mijn boekhoudpakket?', a: 'Ja, als het pakket een koppeling toelaat. Dat gaan we na voor u iets tekent.' },
      { q: 'Hoe lang duurt het voor we ermee kunnen werken?', a: 'Dat hangt af van de modules die u kiest. Eén module is sneller klaar dan een volledig ERP. We leveren module per module op, dus u hoeft niet te wachten tot alles af is. Na de analyse krijgt u een realistische planning.' },
      { q: 'Waar staan onze gegevens?', a: 'Dat kiest u zelf. Host SEMANU uw ERP, dan staan uw gegevens in de EU, op servers van Hetzner in Duitsland of Finland. U kunt het systeem ook in uw eigen omgeving hosten. Uw gegevens blijven in beide gevallen van u.' },
      { q: 'Wat als we met SEMANU stoppen?', a: 'U bent eigenaar van uw software en hebt de volledige broncode. Een andere ontwikkelaar kan verder waar wij stoppen.' },
      { q: 'Moeten we alles in één keer vervangen?', a: 'Nee. Kies in de calculator alleen de modules waarmee u wilt starten, bijvoorbeeld de offertes of de planning. Uitbreiden doet u wanneer u er klaar voor bent. Werkt een deel van uw huidige software goed, dan laten we dat staan.' },
    ],
    finalTitle: 'Toon ons één bestelling, van aanvraag tot factuur.',
    finalText: 'Dan zeggen wij u eerlijk of maatwerk de moeite loont.',
    finalCta: 'Plan een gesprek',
    finalSecondary: 'Bekijk onze bedrijfssoftware',
  },
  ...CUSTOM_ERP_TRANSLATIONS,
};

/** Locales the page is available in right now; empty on production until approved. */
export function customErpLocales(): string[] {
  return CUSTOM_ERP_APPROVED || !env.isProduction ? Object.keys(CUSTOM_ERP) : [];
}

export function getCustomErp(locale: string): CustomErpCopy | null {
  return customErpLocales().includes(locale) ? (CUSTOM_ERP[locale] ?? null) : null;
}
