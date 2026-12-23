// Copy for the custom ERP landing page (/services/custom-erp). The page owns the
// query "have a custom ERP built"; /services/business-software owns "custom
// business software" and the ERP blogs own "what does an ERP cost" and "how do
// you integrate an ERP". Authored NL first: a locale is only published once its
// copy is in CUSTOM_ERP. House style: no dashes, no comma before a coordinating
// conjunction, no middle dot as separator.

import { env } from '@/lib/env';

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
  pains: string[];
  modulesTitle: string;
  modulesText: string;
  modules: Card[];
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
  faqTitle: string;
  faq: { q: string; a: string }[];
  finalTitle: string;
  finalText: string;
  finalCta: string;
  finalSecondary: string;
};

export const CUSTOM_ERP: Partial<Record<string, CustomErpCopy>> = {
  nl: {
    metaTitle: 'ERP op maat laten bouwen met AI',
    metaDescription:
      'Een ERP op maat voor kmo’s die maatwerk verkopen: offerte, stuklijst, planning en factuur in één systeem. U wordt eigenaar, vanaf €40.000.',
    serviceName: 'ERP op maat',
    h1: 'ERP op maat laten bouwen met AI',
    heroSub:
      'Van offerte en stuklijst tot planning en factuur. Eén systeem dat uw manier van werken volgt en waarvan u eigenaar wordt.',
    heroCta: 'Bespreek uw ERP',
    heroImageAlt: 'Voorbeeld van een dashboard in bedrijfssoftware op maat',
    painTitle: 'Herkent u dit?',
    pains: [
      'De offerte staat in Word, de prijzen in Excel en de planning op een whiteboard.',
      'Uw werkvoorbereider tikt elke bestelling opnieuw in.',
      'Het ERP-pakket kan veel maar niet dat ene wat uw bedrijf anders maakt.',
      'Elke nieuwe medewerker betekent weer een extra licentie.',
    ],
    modulesTitle: 'Wat we voor u bouwen',
    modulesText:
      'U begint met het deel waar vandaag de meeste tijd verloren gaat. De rest volgt wanneer u er klaar voor bent.',
    modules: [
      { title: 'Offerte en configurator', text: 'Uw klant of verkoper stelt het product samen en de prijs klopt meteen.' },
      { title: 'Stuklijst en werkvoorbereiding', text: 'De goedgekeurde offerte wordt een stuklijst, een zaaglijst en een technische tekening.' },
      { title: 'Planning en productie', text: 'Iedereen ziet wat er vandaag op de vloer ligt en wat er morgen komt.' },
      { title: 'Aankoop en voorraad', text: 'U bestelt wat de stuklijst vraagt.' },
      { title: 'Facturatie', text: 'De factuur vertrekt vanuit hetzelfde dossier, gekoppeld met uw boekhouding.' },
    ],
    compareTitle: 'Bestaand ERP-pakket of een ERP op maat?',
    compareText: 'Niet elk bedrijf heeft maatwerk nodig. Zo kiest u.',
    compareHead: { topic: 'Vergelijking', existing: 'Bestaand pakket', custom: 'ERP op maat' },
    compareRows: [
      { topic: 'Past het best bij', existing: 'Bedrijven die werken zoals de meeste andere in hun sector', custom: 'Bedrijven die maatwerk verkopen of een eigen manier van werken hebben' },
      { topic: 'Werkwijze', existing: 'U past zich aan het pakket aan', custom: 'Het systeem past zich aan u aan' },
      { topic: 'Kosten', existing: 'Meestal een licentie per gebruiker, zolang u het gebruikt', custom: 'Eenmalige bouw of een vast aantal uren per maand, geen licentie per gebruiker' },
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
      { title: 'Volledig project', price: 'Vanaf €40.000', text: 'U weet wat u nodig hebt en wilt het in één traject. U krijgt een compleet ERP, module per module opgeleverd.' },
      { title: 'Vaste uren per maand', price: 'Vanaf €1.000 per maand', text: 'U wilt stap voor stap digitaliseren. Elke maand komen er verbeteringen bij, in de volgorde die u kiest.' },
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
    faqTitle: 'Veelgestelde vragen over een ERP op maat',
    faq: [
      { q: 'Wat kost een ERP op maat?', a: 'Een volledig ERP op maat begint bij €40.000. Wilt u kleiner starten, dan koopt u een vast aantal uren per maand, vanaf €1.000. Alle bedragen zijn exclusief btw.' },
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
