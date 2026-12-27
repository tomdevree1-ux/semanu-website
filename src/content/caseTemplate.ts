import type { CaseCopy, CaseStudy } from './caseStudies';

// The template for a new case, on staging only: /nl/references/template. Copy it into
// caseStudies.ts, replace every text and translate it. The headings name the client, because
// two pages with the same heading fail the SEO check of a deploy.
// Rules (Tom, 27 December 2026): cards of two or three short sentences, only figures the client
// confirms and lets us publish, search terms from Search Console in the h1, one h2 and the
// feature cards. Check every function in the project itself: only what is built and works. No Google review: leave `review` out, the section then stays away.

const NL: CaseCopy = {
  metaTitle: 'Case [klant]: [oplossing] voor [product]',
  metaDescription: 'Hoe [klant], maker van [product], met [oplossing] van semanu [concreet resultaat]. Tussen 110 en 160 tekens, met het product en het resultaat erin.',
  h1: '[Kernresultaat] met [oplossing]',
  intro: '[Klant] maakt [product] voor [doelgroep]. semanu bouwde [oplossing] die [wat dat verandert].',
  imageAlt: 'Beschrijf wat er op de foto staat, met de naam van de klant',
  problemTitle: '[Herkenbaar probleem van de sector]',
  problemText: 'Eén of twee zinnen over hoe [klant] vroeger werkte. Zonder de klant af te kraken.',
  problem: [{ title: '[Knelpunt 1]', today: 'Hoe was het?', solution: 'Hoe lost de software dat op?' }, { title: '[Knelpunt 2]', today: 'Hoe was het?', solution: 'Hoe lost de software dat op?' }, { title: '[Knelpunt 3]', today: 'Hoe was het?', solution: 'Hoe lost de software dat op?' }],
  factsTitle: '[Klant] in cijfers',
  facts: [{ value: '[Cijfer]', label: 'hoogstens tien woorden, bevestigd door de klant' }, { value: '[Cijfer]', label: 'hoogstens tien woorden, bevestigd door de klant' }, { value: '[Cijfer]', label: 'hoogstens tien woorden, bevestigd door de klant' }],
  flowTitle: 'Zo loopt een order bij [klant]', flowText: 'Eén of twee zinnen over wat de stappen verbindt.',
  flow: ['Aanvraag', 'Prijs', 'Offerte', 'Productie', 'Plaatsing', 'Factuur'],
  builtTitle: 'Wat we bouwden voor [klant]',
  built: [{ title: '[Onderdeel met beeld]', text: 'Wat ziet of doet de gebruiker hier? Hoogstens twee zinnen.', image: { src: '/hero-dashboard.jpg', alt: 'Schermafdruk zonder echte klantgegevens' } }, { title: '[Onderdeel 2]', text: 'Wat doet de verkoper hier?' }, { title: '[Onderdeel 3]', text: 'Wat krijgt de productie?' }, { title: '[Onderdeel met beeld]', text: 'Waarmee is het verbonden?', image: { src: '/hero-dashboard.jpg', alt: 'Schermafdruk zonder echte klantgegevens' } }],
  focus: { title: '[Wat dit project bijzonder maakt]', text: 'Eén of twee zinnen.', tags: ['[Term 1]', '[Term 2]', '[Term 3]', '[Term 4]'] },
  focusAside: { title: '[Wat de klant zelf kan]', text: 'Eén of twee zinnen.' },
  projectTitle: 'Het project van [klant] in het kort',
  project: [{ label: 'Modules', value: '[Lijst van de onderdelen]' }, { label: 'Koppelingen', value: '[Boekhouding, ERP, machines]' }, { label: 'Doorlooptijd', value: '[Aantal weken, enkel als het klopt]' }],
  finalTitle: '[Vraag die de sector herkent]?', finalText: 'Eén of twee zinnen over wat we voor de lezer kunnen doen.', finalCta: 'Plan een kennismaking',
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
