// Copy for the custom ERP landing page (/services/custom-erp). The page owns the
// query "have a custom ERP built"; /services/business-software owns "custom
// business software" and the ERP blogs own "what does an ERP cost" and "how do
// you integrate an ERP". Authored NL first: a locale is only published once its
// copy is in CUSTOM_ERP. House style: no dashes, no comma before a coordinating
// conjunction, no middle dot as separator.

import { env } from '@/lib/env';
import type { ErpBuilderCopy } from './erpBuilder';
import { ERP_BUILDER_NL } from './erpBuilder';

/**
 * Set to true once Tom has approved the copy. Until then the page exists on
 * staging only: on production it answers 404 and stays out of the sitemap.
 */
export const CUSTOM_ERP_APPROVED = false;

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
  trace: { mail: string; docs: Record<'mail' | 'quote' | 'list' | 'board' | 'order', string>; product: string; day: string; width: string; height: string; wrong: string; wrongNote: string; solution: string };
  /** Under the title of the builder. */
  builderText: string;
  builder: ErpBuilderCopy;
  compareTitle: string;
  compareText: string;
  compareHead: { topic: string; existing: string; custom: string };
  compareRows: { topic: string; existing: string; custom: string }[];
  compareNote: string;
  investTitle: string;
  investText: string;
  aiTitle: string;
  aiText: string;
  startTitle: string;
  startCards: { title: string; price: string; text: string }[];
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
      'Van offerte en stuklijst tot planning en factuur. Eén systeem dat uw manier van werken volgt en waarvan u eigenaar wordt. Geen onnodige functionaliteiten of vastzitten aan een leverancier. Een ERP-systeem op maat van uw bedrijf.',
    heroCta: 'Bereken uw prijs',
    heroImageAlt: 'Voorbeeld van een dashboard in bedrijfssoftware op maat',
    painTitle: 'Waar het nu vaak fout gaat',
    painText: '1 poort, 4 keer overgetypt. Eén verkeerd cijfer en ze past niet meer.',
    trace: {
      docs: { mail: 'Mail van de klant', quote: 'Offerte in Word', list: 'Stuklijst in Excel', board: 'Planning op het whiteboard', order: 'Werkbon in het atelier' },
      mail: 'Kunt u een prijs maken voor een schuifpoort van {size}, in RAL\u00a07016?',
      product: 'Schuifpoort',
      day: 'Donderdag',
      width: 'Breedte',
      height: 'Hoogte',
      wrong: '3400',
      wrongNote: 'De poort is 90 cm te kort.',
      solution: 'In uw eigen ERP geeft u de maat één keer in. De offerte, de stuklijst, de planning en de werkbon nemen ze vanzelf over.',
    },
    builderText:
      'Een ERP-pakket op maat hoeft niet duur te zijn. U koopt alleen de functionaliteiten die u echt gaat gebruiken en dit op maat van uw huidige bedrijfsprocessen. Nieuwsgierig wat een ERP-pakket op maat kost? Vul dan zeker onze calculator hieronder in!',
    builder: ERP_BUILDER_NL,
    compareTitle: 'Bestaand ERP-pakket of een ERP op maat?',
    compareText: 'Niet elk bedrijf heeft maatwerk nodig. Zo kiest u.',
    compareHead: { topic: 'Vergelijking', existing: 'Bestaand pakket', custom: 'ERP op maat' },
    compareRows: [
      { topic: 'Past het best bij', existing: 'Bedrijven die werken zoals de meeste andere in hun sector', custom: 'Bedrijven die maatwerk verkopen of een eigen manier van werken hebben' },
      { topic: 'Werkwijze', existing: 'U past zich aan het pakket aan', custom: 'Het systeem past zich aan u aan' },
      { topic: 'Kosten', existing: 'Meestal een licentie per gebruiker, zolang u het gebruikt', custom: 'Eenmalige kost per module, geen licentie per gebruiker' },
      { topic: 'Eigendom', existing: 'Blijft bij de leverancier', custom: 'U wordt eigenaar en krijgt de volledige broncode' },
      { topic: 'Stoppen of overstappen', existing: 'U vertrekt zonder het systeem', custom: 'U werkt verder met uw eigen software, ook met een andere partner' },
    ],
    compareNote:
      'Werkt uw huidige pakket goed voor de boekhouding of het magazijn? Dan laten we dat staan en bouwen we alleen het deel dat ontbreekt.',
    investTitle: 'Een investering die meegroeit',
    investText:
      'Een abonnement is elk jaar opnieuw een kost. Een ERP op maat is een investering die meegroeit met uw bedrijf. Uw boekhouder bekijkt of u ze kunt activeren en afschrijven.',
    aiTitle: 'Waarom het met AI haalbaar is',
    aiText:
      'Een eigen ERP was lang iets voor grote bedrijven. Wij gebruiken AI bij het hele ontwikkelwerk, waardoor er minder uren in de bouw kruipen. Een ontwikkelaar kijkt alles na voor het bij u in gebruik gaat. AI kan ook in het systeem zelf werk overnemen, zoals een aanvraag lezen of een conceptofferte klaarzetten.',
    startTitle: 'Twee manieren om te starten',
    startCards: [
      { title: 'Eerste module', price: 'Eenmalige prijs', text: 'U begint waar vandaag de meeste tijd verloren gaat, zoals de offertes of de planning. Uitbreiden doet u wanneer u er klaar voor bent.' },
      { title: 'Volledig ERP', price: 'Offerte op maat', text: 'U weet wat u nodig hebt en wilt het in één traject. U kent de prijs vooraf en krijgt het systeem module per module opgeleverd.' },
    ],
    stepsTitle: 'Zo gaan we te werk',
    steps: [
      { title: 'Kennismaking', text: 'U toont hoe een bestelling vandaag door uw bedrijf loopt.' },
      { title: 'Analyse', text: 'Samen leggen we vast wat eerst komt en wat het kost.' },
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
    teaserCta: 'Bereken uw prijs',
    calculatorCta: 'Bereken uw prijs',
    priceQuestion: 'Nieuwsgierig wat een ERP op maat voor uw bedrijf kost?',
    priceLink: 'Bereken het hier',
    faqTitle: 'Veelgestelde vragen over een ERP op maat',
    faq: [
      { q: 'Wat kost een ERP op maat?', a: 'Dat hangt af van de modules die u kiest. Bereken de prijs op deze pagina en u ziet meteen een richtprijs. Daarna krijgt u een offerte op maat, zodat u de prijs kent voor we beginnen.' },
      { q: 'Kan het samenwerken met mijn boekhoudpakket?', a: 'Ja, als het pakket een koppeling toelaat. Dat gaan we na voor u iets tekent.' },
      { q: 'Wat als we met SEMANU stoppen?', a: 'U bent eigenaar van uw software en hebt de volledige broncode. Een andere ontwikkelaar kan verder waar wij stoppen.' },
      { q: 'Moeten we alles in één keer vervangen?', a: 'Nee. De meeste bedrijven beginnen beter met één onderdeel, zoals de offertes of de planning.' },
    ],
    finalTitle: 'Toon ons één bestelling, van aanvraag tot factuur.',
    finalText: 'Dan zeggen wij u eerlijk of maatwerk de moeite loont.',
    finalCta: 'Plan een gesprek',
    finalSecondary: 'Bekijk onze bedrijfssoftware',
  },
};

/** Locales the page is available in right now; empty on production until approved. */
export function customErpLocales(): string[] {
  return CUSTOM_ERP_APPROVED || !env.isProduction ? Object.keys(CUSTOM_ERP) : [];
}

export function getCustomErp(locale: string): CustomErpCopy | null {
  return customErpLocales().includes(locale) ? (CUSTOM_ERP[locale] ?? null) : null;
}
