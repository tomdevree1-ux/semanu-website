import { REFERENCES, type RefQuote } from './references';

// A new case starts from caseTemplate.ts, to be seen on staging at /nl/references/template.
// A case with a page of its own (/references/<slug>): what the company does, where it got
// stuck, what we built and what it brings. Only facts that are on the references page too.

type Card = { title: string; text: string };
export type CaseCopy = {
  metaTitle: string; metaDescription: string; h1: string; intro: string; imageAlt: string;
  facts: { label: string; value: string }[];
  problemTitle: string; problem: string[];
  builtTitle: string; builtText: string; built: Card[];
  resultTitle: string; result: string[];
  /** Literally what the client said, only where it exists. */
  quote?: RefQuote;
  /** Text and label of the link to the service behind it. */
  serviceText: string; serviceLink: string;
  finalTitle: string; finalText: string; finalCta: string; finalSecondary: string;
};
export type CaseLocale = 'nl' | 'en' | 'de' | 'fr' | 'es';
export type CaseStudy = { slug: string; image: string; /** Page of the link to the service. */ service: string; /** The review on Google the quote comes from. */ reviewUrl?: string; copy: Record<CaseLocale, CaseCopy> };

const quoteOf = (name: string, l: CaseLocale) => REFERENCES[l].cases.find((c) => c.name === name)?.quote;

/** Link to the review on Google, under a quote. */
export const READ_REVIEW: Record<CaseLocale, string> = { nl: 'Lees de review op Google', en: 'Read the review on Google', de: 'Bewertung auf Google lesen', fr: 'Lire l’avis sur Google', es: 'Leer la reseña en Google' };

/** Link under a case on the references page. */
export const READ_CASE: Record<CaseLocale, string> = { nl: 'Lees de volledige case', en: 'Read the full case', de: 'Den ganzen Fall lesen', fr: 'Lire le cas complet', es: 'Leer el caso completo' };

const POORTLAND: CaseStudy = {
  slug: 'poortland',
  image: '/portfolio/poortland-mockup.jpg',
  service: '/services/business-software',
  copy: {
    nl: {
      metaTitle: 'Case Poortland: van aanvraag tot plaatsing',
      metaDescription: 'Hoe Poortland, maker van poorten en overkappingen, elke aanvraag, offerte, productie en plaatsing in één systeem op maat van semanu opvolgt.',
      h1: 'Poortland volgt elke poort op, van aanvraag tot plaatsing',
      intro: 'Poortland ontwerpt, maakt en plaatst architecturale poorten en overkappingen voor woningen. semanu bouwde bedrijfssoftware op maat die het volledige traject in één overzicht brengt.',
      imageAlt: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat',
      facts: [{ label: 'Bedrijf', value: 'Poortland, Mechelen' }, { label: 'Producten', value: 'Poorten en overkappingen op maat' }, { label: 'Gebouwd', value: 'CRM, offertes, planning, productie en website' }],
      problemTitle: 'Waar het vastliep',
      problem: ['Aanvragen kwamen tegelijk binnen via Instagram, Facebook, het contactformulier, e-mail en telefoon. Zo ging een lead makkelijk verloren.', 'Ook de website was moeilijk zelf aan te passen.'],
      builtTitle: 'Wat we bouwden', builtText: 'Eén systeem in plaats van losse lijstjes en mailketens. Elk onderdeel werkt met dezelfde gegevens.',
      built: [{ title: 'Alle aanvragen in één CRM', text: 'Elk kanaal komt in hetzelfde overzicht terecht. Het team ziet per lead waar die staat.' }, { title: 'Offertes opvolgen', text: 'Het team volgt elke offerte op vanuit dezelfde plek waar de aanvraag binnenkwam.' }, { title: 'Productie en plaatsing plannen', text: 'Een goedgekeurde offerte gaat door naar de planning van productie en plaatsing.' }, { title: 'Website met offertetool', text: 'De website is meertalig. Bezoekers vragen er een offerte aan en het team past zelf foto’s en teksten aan.' }],
      resultTitle: 'Wat het oplevert', result: ['Offerte, productie en planning zijn verbonden in één digitale flow. Poortland volgt elke lead op één plek op, van het eerste bericht tot de plaatsing.', 'De website voedt dat overzicht. Een aanvraag hoeft niemand nog over te typen.'],
      quote: quoteOf('Poortland', 'nl'),
      serviceText: 'Verkoopt en maakt u ook producten op maat?', serviceLink: 'Bekijk hoe we bedrijfssoftware bouwen',
      finalTitle: 'Waar loopt het bij u vast?', finalText: 'Vertel ons kort hoe een order vandaag door uw bedrijf loopt. We komen persoonlijk bij u terug met een eerlijke inschatting.', finalCta: 'Contact opnemen', finalSecondary: 'Alle referenties',
    },
    en: {
      metaTitle: 'Poortland case: from enquiry to installation',
      metaDescription: 'How Poortland, a maker of gates and canopies, follows every enquiry, quote, production order and installation in one custom system by semanu.',
      h1: 'Poortland follows every gate, from enquiry to installation',
      intro: 'Poortland designs, makes and installs architectural gates and canopies for homes. semanu built custom business software that brings the whole journey into one overview.',
      imageAlt: 'Poortland on tablet and phone: the website and the lead overview in their custom platform',
      facts: [{ label: 'Company', value: 'Poortland, Mechelen (Belgium)' }, { label: 'Products', value: 'Custom gates and canopies' }, { label: 'Built', value: 'CRM, quotes, planning, production and website' }],
      problemTitle: 'Where it got stuck',
      problem: ['Enquiries came in through Instagram, Facebook, the contact form, email and phone at the same time. A lead was easily lost that way.', 'The website was also hard to update without help.'],
      builtTitle: 'What we built', builtText: 'One system instead of loose lists and email threads. Every part works with the same data.',
      built: [{ title: 'All enquiries in one CRM', text: 'Every channel lands in the same overview. The team sees where each lead stands.' }, { title: 'Following up quotes', text: 'The team follows up every quote from the same place where the enquiry came in.' }, { title: 'Planning production and installation', text: 'An approved quote moves on to the planning of production and installation.' }, { title: 'Website with a quote tool', text: 'The website is multilingual. Visitors request a quote there and the team updates photos and texts itself.' }],
      resultTitle: 'What it brings', result: ['Quoting, production and planning are connected in one digital flow. Poortland follows every lead in one place, from the first message to the installation.', 'The website feeds that overview. Nobody has to retype an enquiry.'],
      quote: quoteOf('Poortland', 'en'),
      serviceText: 'Do you also sell and make custom products?', serviceLink: 'See how we build business software',
      finalTitle: 'Where do things get stuck for you?', finalText: 'Tell us briefly how an order runs through your company today. We get back to you personally with an honest assessment.', finalCta: 'Get in touch', finalSecondary: 'All client stories',
    },
    de: {
      metaTitle: 'Fallbeispiel Poortland: von Anfrage bis Montage',
      metaDescription: 'Wie Poortland, Hersteller von Toren und Überdachungen, jede Anfrage, jedes Angebot, Produktion und Montage in einem System nach Maß verfolgt.',
      h1: 'Poortland verfolgt jedes Tor, von der Anfrage bis zur Montage',
      intro: 'Poortland entwirft, fertigt und montiert architektonische Tore und Überdachungen für Wohnhäuser. semanu baute Unternehmenssoftware nach Maß, die den gesamten Ablauf in einer Übersicht bündelt.',
      imageAlt: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform',
      facts: [{ label: 'Unternehmen', value: 'Poortland, Mechelen (Belgien)' }, { label: 'Produkte', value: 'Tore und Überdachungen nach Maß' }, { label: 'Gebaut', value: 'CRM, Angebote, Planung, Produktion und Website' }],
      problemTitle: 'Wo es hakte',
      problem: ['Anfragen kamen gleichzeitig über Instagram, Facebook, das Kontaktformular, E-Mail und Telefon herein. So ging ein Lead leicht verloren.', 'Auch die Website ließ sich nur schwer selbst anpassen.'],
      builtTitle: 'Was wir gebaut haben', builtText: 'Ein System statt loser Listen und E-Mail-Ketten. Jeder Teil arbeitet mit denselben Daten.',
      built: [{ title: 'Alle Anfragen in einem CRM', text: 'Jeder Kanal landet in derselben Übersicht. Das Team sieht bei jedem Lead, wo er steht.' }, { title: 'Angebote nachverfolgen', text: 'Das Team verfolgt jedes Angebot an derselben Stelle, an der die Anfrage eingegangen ist.' }, { title: 'Produktion und Montage planen', text: 'Ein freigegebenes Angebot geht weiter in die Planung von Produktion und Montage.' }, { title: 'Website mit Angebotstool', text: 'Die Website ist mehrsprachig. Besucher fragen dort ein Angebot an und das Team pflegt Fotos und Texte selbst.' }],
      resultTitle: 'Was es bringt', result: ['Angebot, Produktion und Planung sind in einem digitalen Ablauf verbunden. Poortland verfolgt jeden Lead an einem Ort, von der ersten Nachricht bis zur Montage.', 'Die Website speist diese Übersicht. Niemand muss eine Anfrage noch abtippen.'],
      quote: quoteOf('Poortland', 'de'),
      serviceText: 'Verkaufen und fertigen Sie auch Produkte nach Maß?', serviceLink: 'So bauen wir Unternehmenssoftware',
      finalTitle: 'Wo hakt es bei Ihnen?', finalText: 'Erzählen Sie uns kurz, wie ein Auftrag heute durch Ihr Unternehmen läuft. Wir melden uns persönlich mit einer ehrlichen Einschätzung.', finalCta: 'Kontakt aufnehmen', finalSecondary: 'Alle Referenzen',
    },
    fr: {
      metaTitle: 'Cas Poortland : de la demande à la pose',
      metaDescription: 'Comment Poortland, fabricant de portails et d’auvents, suit chaque demande, devis, production et pose dans un seul système sur mesure de semanu.',
      h1: 'Poortland suit chaque portail, de la demande à la pose',
      intro: 'Poortland conçoit, fabrique et installe des portails et des auvents architecturaux pour des habitations. semanu a créé un logiciel d’entreprise sur mesure qui réunit tout le parcours dans une seule vue.',
      imageAlt: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure',
      facts: [{ label: 'Entreprise', value: 'Poortland, Malines (Belgique)' }, { label: 'Produits', value: 'Portails et auvents sur mesure' }, { label: 'Réalisé', value: 'CRM, devis, planning, production et site web' }],
      problemTitle: 'Où ça coinçait',
      problem: ['Les demandes arrivaient en même temps par Instagram, Facebook, le formulaire de contact, l’e-mail et le téléphone. Un lead se perdait donc facilement.', 'Le site web était aussi difficile à modifier soi-même.'],
      builtTitle: 'Ce que nous avons construit', builtText: 'Un seul système au lieu de listes éparses et de chaînes d’e-mails. Chaque partie travaille avec les mêmes données.',
      built: [{ title: 'Toutes les demandes dans un CRM', text: 'Chaque canal arrive dans la même vue. L’équipe voit où en est chaque lead.' }, { title: 'Le suivi des devis', text: 'L’équipe suit chaque devis à l’endroit même où la demande est arrivée.' }, { title: 'Planifier la production et la pose', text: 'Un devis approuvé passe au planning de la production et de la pose.' }, { title: 'Un site avec outil de devis', text: 'Le site est multilingue. Les visiteurs y demandent un devis et l’équipe modifie elle-même photos et textes.' }],
      resultTitle: 'Ce que cela apporte', result: ['Devis, production et planning sont reliés dans un seul flux digital. Poortland suit chaque lead à un seul endroit, du premier message à la pose.', 'Le site alimente cette vue. Plus personne ne doit ressaisir une demande.'],
      quote: quoteOf('Poortland', 'fr'),
      serviceText: 'Vous vendez et fabriquez aussi des produits sur mesure ?', serviceLink: 'Voir comment nous créons un logiciel d’entreprise',
      finalTitle: 'Où ça coince chez vous ?', finalText: 'Dites-nous en quelques mots comment une commande circule aujourd’hui dans votre entreprise. Nous revenons vers vous personnellement avec un avis honnête.', finalCta: 'Nous contacter', finalSecondary: 'Toutes les références',
    },
    es: {
      metaTitle: 'Caso Poortland: de la solicitud a la instalación',
      metaDescription: 'Cómo Poortland, fabricante de portones y cubiertas, sigue cada solicitud, presupuesto, producción e instalación en un solo sistema a medida.',
      h1: 'Poortland sigue cada portón, de la solicitud a la instalación',
      intro: 'Poortland diseña, fabrica e instala portones y cubiertas arquitectónicos para viviendas. semanu creó software empresarial a medida que reúne todo el recorrido en una sola vista.',
      imageAlt: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida',
      facts: [{ label: 'Empresa', value: 'Poortland, Malinas (Bélgica)' }, { label: 'Productos', value: 'Portones y cubiertas a medida' }, { label: 'Desarrollado', value: 'CRM, presupuestos, planificación, producción y web' }],
      problemTitle: 'Dónde se atascaba',
      problem: ['Las solicitudes llegaban a la vez por Instagram, Facebook, el formulario de contacto, el correo y el teléfono. Así era fácil perder un lead.', 'La web también era difícil de actualizar por cuenta propia.'],
      builtTitle: 'Qué construimos', builtText: 'Un solo sistema en lugar de listas sueltas y cadenas de correos. Cada parte trabaja con los mismos datos.',
      built: [{ title: 'Todas las solicitudes en un CRM', text: 'Cada canal llega a la misma vista. El equipo ve en qué punto está cada lead.' }, { title: 'Seguimiento de presupuestos', text: 'El equipo sigue cada presupuesto desde el mismo lugar en el que entró la solicitud.' }, { title: 'Planificar producción e instalación', text: 'Un presupuesto aprobado pasa a la planificación de la producción y la instalación.' }, { title: 'Web con herramienta de presupuestos', text: 'La web es multilingüe. Los visitantes piden allí un presupuesto y el equipo actualiza él mismo fotos y textos.' }],
      resultTitle: 'Qué aporta', result: ['Presupuesto, producción y planificación están conectados en un solo flujo digital. Poortland sigue cada lead en un único lugar, del primer mensaje a la instalación.', 'La web alimenta esa vista. Nadie tiene que volver a teclear una solicitud.'],
      quote: quoteOf('Poortland', 'es'),
      serviceText: '¿Usted también vende y fabrica productos a medida?', serviceLink: 'Vea cómo creamos software empresarial',
      finalTitle: '¿Dónde se atasca en su empresa?', finalText: 'Cuéntenos brevemente cómo recorre hoy un pedido su empresa. Le respondemos personalmente con una valoración honesta.', finalCta: 'Ponerse en contacto', finalSecondary: 'Todas las referencias',
    },
  },
};

export const CASE_STUDIES: CaseStudy[] = [POORTLAND];
