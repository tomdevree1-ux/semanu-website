import type { CaseCopy, CaseStudy } from './caseStudies';

// The template for a new case, on staging only: /nl/references/template. Copy it into
// caseStudies.ts, replace every text and translate it. The headings name the client, because
// two pages with the same heading fail the SEO check of a deploy.
// Rules (Tom, 27 December 2026): cards of two or three short sentences, only figures the client
// confirms and lets us publish, search terms from Search Console in the h1, one h2 and the
// built cards. Check every function in the project itself: only what is built and works. No Google review: leave `review` out, the section then stays away.

const NL: CaseCopy = {
  metaTitle: 'Case [klant]: [oplossing] voor [product]',
  metaDescription: 'Hoe [klant], maker van [product], met [oplossing] van semanu [concreet resultaat]. Tussen 110 en 160 tekens, met het product en het resultaat erin.',
  h1: 'Hoe [klant] [kernresultaat] met [oplossing]',
  intro: 'Hoogstens twee zinnen. Wat maakt [klant] en voor wie? Wat bouwde semanu en wat verandert dat?',
  imageAlt: 'Beschrijf wat er op de foto staat, met de naam van de klant',
  facts: [{ value: '[Cijfer]', label: 'Hoogstens tien woorden, bevestigd door de klant' }, { value: '[Van naar]', label: 'Bijvoorbeeld van vijf kanalen naar één overzicht' }, { value: '[0]', label: 'Wat het team nu niet meer hoeft te doen' }],
  problemTitle: '[Herkenbare groeipijn van de sector]',
  problem: [{ title: '[Knelpunt 1]', text: 'Hoe kwam een aanvraag binnen en wie rekende de prijs uit?' }, { title: '[Knelpunt 2]', text: 'Wat duurde te lang of ging fout? Zonder de klant af te kraken.' }, { title: '[Knelpunt 3]', text: 'Wat hield de groei tegen?' }],
  builtTitle: 'Wat we precies bouwden voor [klant]',
  flow: ['Aanvraag', 'Prijs', 'Offerte', 'Productie', 'Plaatsing', 'Factuur'],
  built: [{ title: '[Onderdeel 1]', text: 'Wat ziet of doet de klant van [klant] hier? Hoogstens twee zinnen.' }, { title: '[Onderdeel 2]', text: 'Wat doet de verkoper hier?' }, { title: '[Onderdeel 3]', text: 'Wat krijgt de productie?' }, { title: '[Onderdeel 4]', text: 'Waarmee is het verbonden?' }],
  projectTitle: 'Het project van [klant] in het kort',
  project: [{ label: 'Modules', value: '[Lijst van de onderdelen]' }, { label: 'Koppelingen', value: '[Boekhouding, ERP, machines]' }, { label: 'Doorlooptijd', value: '[Aantal weken, enkel als het klopt]' }],
  finalTitle: 'Ook zo’n [oplossing] voor uw [sector]?', finalText: 'Eén of twee zinnen over wat de lezer ons kan vertellen.', finalCta: 'Bespreek uw project',
  serviceLink: '[Ontdek onze 3D-configurator voor product]',
};
const REVIEW = { text: 'Hier komt de Google review, letterlijk overgenomen.', author: '[Naam]', role: '[Functie], [klant]' };

export const CASE_TEMPLATE: Omit<CaseStudy, 'copy' | 'review'> & { copy: Partial<CaseStudy['copy']>; review: { url: string; stars: number; copy: { nl: typeof REVIEW } } } = {
  slug: 'template',
  client: '[Klant]',
  image: '/hero-dashboard.jpg',
  service: '/services/3d-configurators',
  review: { url: 'https://www.google.com/maps', stars: 5, copy: { nl: REVIEW } },
  copy: { nl: NL },
};
