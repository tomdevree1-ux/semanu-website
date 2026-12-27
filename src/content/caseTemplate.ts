import type { CaseCopy, CaseStudy } from './caseStudies';

// The template for a new case, on staging only: /nl/references/template. Copy it into
// caseStudies.ts, replace every text and translate it. The headings name the client, because
// two pages with the same heading fail the SEO check of a deploy.

const NL: CaseCopy = {
  metaTitle: 'Case [klant]: van [begin] tot [einde]',
  metaDescription: 'Hoe [klant], maker van [product], met [wat we bouwden] van semanu [concreet resultaat]. Tussen 110 en 160 tekens, met het product en het resultaat erin.',
  h1: '[Klant] doet [wat nu lukt], van [begin] tot [einde]',
  intro: 'Twee zinnen. Wat maakt [klant] en voor wie? Wat bouwde semanu en wat verandert dat voor hen?',
  imageAlt: 'Beschrijf wat er op de foto staat, met de naam van de klant',
  facts: [{ label: 'Bedrijf', value: '[Klant], [stad]' }, { label: 'Producten', value: '[Wat ze maken]' }, { label: 'Gebouwd', value: '[Configurator, offerte, stuklijst]' }],
  problemTitle: 'Waar [klant] vastliep',
  problem: ['Eén herkenbare situatie van vóór het project. Hoe kwam een aanvraag binnen en wie rekende de prijs uit?', 'Wat ging daardoor mis of duurde te lang? Enkel feiten die de klant bevestigt.'],
  builtTitle: 'Wat we voor [klant] bouwden', builtText: 'Eén zin over het geheel. Daarna vier onderdelen, telkens met wat de gebruiker ermee doet.',
  built: [{ title: '[Onderdeel 1]', text: 'Wat ziet of doet de klant van [klant] hier?' }, { title: '[Onderdeel 2]', text: 'Wat doet de verkoper hier?' }, { title: '[Onderdeel 3]', text: 'Wat krijgt de productie?' }, { title: '[Onderdeel 4]', text: 'Waarmee is het verbonden? Boekhouding, ERP of website.' }],
  resultTitle: 'Wat het [klant] oplevert', result: ['Het resultaat in één zin, liefst met een cijfer dat de klant zelf geeft en laat publiceren.', 'Geen cijfer? Beschrijf wat er niet meer hoeft: overtypen, narekenen, nabellen.'],
  quote: { text: 'Hier komt de Google review of een uitspraak van de klant, letterlijk overgenomen.', author: '[Naam]', role: '[Functie], [klant]' },
  serviceText: 'Verkoopt u ook producten op maat?', serviceLink: 'Bekijk hoe we 3D-configuratoren bouwen',
  finalTitle: 'Een vraag die past bij dit probleem?', finalText: 'Eén zin over wat de lezer ons kan vertellen. We komen persoonlijk bij u terug met een eerlijke inschatting.', finalCta: 'Contact opnemen', finalSecondary: 'Alle referenties',
};

export const CASE_TEMPLATE: Omit<CaseStudy, 'copy'> & { copy: Partial<CaseStudy['copy']> } = {
  slug: 'template',
  image: '/hero-dashboard.jpg',
  service: '/services/3d-configurators',
  copy: { nl: NL },
};
