// A new case starts from caseTemplate.ts, to be seen on staging at /nl/references/template.
// A case with a page of its own (/references/<slug>), in large cards (Tom, 27 December 2026):
// result, three facts, the situation before, what we built, the review, the project in short.
// Only facts the client confirmed or that are public already: no figure we cannot prove.

type Card = { title: string; text: string };
export type CaseReview = { text: string; author: string; role: string };
export type CaseCopy = {
  metaTitle: string; metaDescription: string;
  /** Sector, type of solution, region. */
  tags: string[];
  h1: string; intro: string; imageAlt: string;
  /** A striking figure or fact, with at most ten words of explanation. */
  facts: { value: string; label: string }[];
  problemTitle: string; problem: Card[];
  builtTitle: string; built: Card[];
  projectTitle: string; project: { label: string; value: string }[];
  finalTitle: string; finalText: string; finalCta: string;
  /** Label of the button to `service`: names what is on that page. */
  serviceLink: string;
};
export type CaseLocale = 'nl' | 'en' | 'de' | 'fr' | 'es';
export type CaseStudy = {
  slug: string; image: string;
  /** Page behind the second button. */
  service: string;
  /** Name of the client, for the structured data. */
  client: string;
  /** Only a review that is on Google: without the link the whole section stays away. */
  review?: { url: string; stars: number; copy: Record<CaseLocale, CaseReview> };
  copy: Record<CaseLocale, CaseCopy>;
};

/** Words around a review on Google. */
export const REVIEW_COPY: Record<CaseLocale, { stars: string; link: string }> = {
  nl: { stars: '{n}/5 op Google', link: 'Bekijk de originele review op Google' },
  en: { stars: '{n}/5 on Google', link: 'See the original review on Google' },
  de: { stars: '{n}/5 auf Google', link: 'Originalbewertung auf Google ansehen' },
  fr: { stars: '{n}/5 sur Google', link: 'Voir l’avis original sur Google' },
  es: { stars: '{n}/5 en Google', link: 'Ver la reseña original en Google' },
};

/** Link under a case on the references page. */
export const READ_CASE: Record<CaseLocale, string> = { nl: 'Lees de volledige case', en: 'Read the full case', de: 'Den ganzen Fall lesen', fr: 'Lire le cas complet', es: 'Leer el caso completo' };

const POORTLAND: CaseStudy = {
  slug: 'poortland',
  client: 'Poortland',
  image: '/portfolio/poortland-mockup.jpg',
  service: '/services/custom-erp',
  copy: {
    nl: {
      metaTitle: 'Case Poortland: ERP voor poorten en overkappingen',
      metaDescription: 'Hoe Poortland, maker van poorten en overkappingen, elke aanvraag, offerte, productie en plaatsing opvolgt met een ERP op maat van semanu.',
      tags: ['Poorten en overkappingen', 'ERP op maat', 'Mechelen, België'],
      h1: 'Hoe Poortland elke poort opvolgt, van aanvraag tot plaatsing',
      intro: 'Poortland ontwerpt, maakt en plaatst poorten en overkappingen voor woningen. semanu bouwde een ERP op maat dat verkoop, productie en planning in één digitale flow verbindt.',
      imageAlt: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat',
      facts: [{ value: '5 naar 1', label: 'Vijf aanvraagkanalen komen samen in één overzicht' }, { value: '0', label: 'Webaanvragen die het team nog moet overtypen' }, { value: '4', label: 'Talen waarin klanten online een offerte aanvragen' }],
      problemTitle: 'Veel aanvragen, geen overzicht',
      problem: [{ title: 'Vijf kanalen tegelijk', text: 'Aanvragen kwamen binnen via Instagram, Facebook, het contactformulier, e-mail en telefoon.' }, { title: 'Leads raakten zoek', text: 'Zonder centrale plek ging een aanvraag makkelijk verloren tussen lijstjes en mails.' }, { title: 'Website moeilijk aan te passen', text: 'Nieuwe foto’s of teksten plaatsen lukte het team amper zelf.' }],
      builtTitle: 'Wat we precies bouwden voor Poortland',
      built: [{ title: 'CRM voor alle aanvragen', text: 'Elk kanaal komt in hetzelfde overzicht terecht. Het team ziet per lead waar die staat.' }, { title: 'Offertes opvolgen', text: 'Elke offerte vertrekt vanuit dezelfde lead. Zo blijft de historiek van de klant bij elkaar.' }, { title: 'Planning van productie en plaatsing', text: 'Een goedgekeurde offerte gaat door naar de werkplaats en de montageploeg. Iedereen werkt met dezelfde gegevens.' }, { title: 'Website met offertetool', text: 'Bezoekers vragen online een offerte aan voor een poort of overkapping. Het team past foto’s en teksten zelf aan.' }],
      projectTitle: 'Het project in het kort',
      project: [{ label: 'Modules', value: 'Leads, klanten, dossiers, werkschema, planning, service, facturatie en websitebeheer' }, { label: 'Gekoppelde kanalen', value: 'Instagram, Facebook, contactformulier, e-mail en telefoon' }, { label: 'Aanpak', value: 'Eén systeem op maat, gebouwd rond het bestelproces van Poortland' }],
      finalTitle: 'Ook zo’n digitale flow in uw werkplaats?', finalText: 'Vertel ons kort hoe een order vandaag door uw bedrijf loopt. We komen persoonlijk bij u terug met een eerlijke inschatting.', finalCta: 'Bespreek uw project',
      serviceLink: 'Bereken uw ERP op maat',
    },
    en: {
      metaTitle: 'Poortland case: ERP for gates and canopies',
      metaDescription: 'How Poortland, a maker of gates and canopies, follows every enquiry, quote, production order and installation with a custom ERP by semanu.',
      tags: ['Gates and canopies', 'Custom ERP', 'Mechelen, Belgium'],
      h1: 'How Poortland follows every gate, from enquiry to installation',
      intro: 'Poortland designs, makes and installs gates and canopies for homes. semanu built a custom ERP that connects sales, production and planning in one digital flow.',
      imageAlt: 'Poortland on tablet and phone: the website and the lead overview in their custom platform',
      facts: [{ value: '5 to 1', label: 'Five enquiry channels come together in one overview' }, { value: '0', label: 'Web enquiries the team still has to retype' }, { value: '4', label: 'Languages in which customers request a quote online' }],
      problemTitle: 'Plenty of enquiries, no overview',
      problem: [{ title: 'Five channels at once', text: 'Enquiries came in through Instagram, Facebook, the contact form, email and phone.' }, { title: 'Leads went missing', text: 'Without one central place, an enquiry was easily lost between lists and emails.' }, { title: 'A website that was hard to update', text: 'The team could hardly add new photos or texts without help.' }],
      builtTitle: 'What exactly we built for Poortland',
      built: [{ title: 'CRM for all enquiries', text: 'Every channel lands in the same overview. The team sees where each lead stands.' }, { title: 'Following up quotes', text: 'Every quote starts from the same lead. That keeps the customer’s history in one place.' }, { title: 'Planning of production and installation', text: 'An approved quote moves on to the workshop and the installation team. Everyone works with the same data.' }, { title: 'Website with a quote tool', text: 'Visitors request a quote for a gate or canopy online. The team updates photos and texts itself.' }],
      projectTitle: 'The project in short',
      project: [{ label: 'Modules', value: 'Leads, customers, files, work schedule, planning, service, invoicing and website management' }, { label: 'Connected channels', value: 'Instagram, Facebook, contact form, email and phone' }, { label: 'Approach', value: 'One custom system, built around Poortland’s order process' }],
      finalTitle: 'Want a digital flow like this in your workshop?', finalText: 'Tell us briefly how an order runs through your company today. We get back to you personally with an honest assessment.', finalCta: 'Discuss your project',
      serviceLink: 'Price your custom ERP',
    },
    de: {
      metaTitle: 'Fallbeispiel Poortland: ERP für Tore und Überdachungen',
      metaDescription: 'Wie Poortland, Hersteller von Toren und Überdachungen, jede Anfrage, jedes Angebot, Produktion und Montage mit einem individuellen ERP verfolgt.',
      tags: ['Tore und Überdachungen', 'Individuelles ERP', 'Mechelen, Belgien'],
      h1: 'Wie Poortland jedes Tor verfolgt, von der Anfrage bis zur Montage',
      intro: 'Poortland entwirft, fertigt und montiert Tore und Überdachungen für Wohnhäuser. semanu entwickelte ein individuelles ERP, das Vertrieb, Produktion und Planung in einem digitalen Ablauf verbindet.',
      imageAlt: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform',
      facts: [{ value: '5 zu 1', label: 'Fünf Anfragekanäle laufen in einer Übersicht zusammen' }, { value: '0', label: 'Webanfragen, die das Team noch abtippen muss' }, { value: '4', label: 'Sprachen, in denen Kunden online ein Angebot anfragen' }],
      problemTitle: 'Viele Anfragen, keine Übersicht',
      problem: [{ title: 'Fünf Kanäle gleichzeitig', text: 'Anfragen kamen über Instagram, Facebook, das Kontaktformular, E-Mail und Telefon herein.' }, { title: 'Leads gingen verloren', text: 'Ohne zentrale Stelle ging eine Anfrage zwischen Listen und E\u2011Mails leicht unter.' }, { title: 'Website schwer zu pflegen', text: 'Neue Fotos oder Texte konnte das Team kaum selbst einstellen.' }],
      builtTitle: 'Was wir genau für Poortland gebaut haben',
      built: [{ title: 'CRM für alle Anfragen', text: 'Jeder Kanal landet in derselben Übersicht. Das Team sieht bei jedem Lead, wo er steht.' }, { title: 'Angebote nachverfolgen', text: 'Jedes Angebot geht vom selben Lead aus. So bleibt die Historie des Kunden zusammen.' }, { title: 'Planung von Produktion und Montage', text: 'Ein freigegebenes Angebot geht weiter an die Werkstatt und das Montageteam. Alle arbeiten mit denselben Daten.' }, { title: 'Website mit Angebotstool', text: 'Besucher fragen online ein Angebot für ein Tor oder eine Überdachung an. Fotos und Texte pflegt das Team selbst.' }],
      projectTitle: 'Das Projekt in Kürze',
      project: [{ label: 'Module', value: 'Leads, Kunden, Akten, Arbeitsplan, Planung, Service, Fakturierung und Websitepflege' }, { label: 'Angebundene Kanäle', value: 'Instagram, Facebook, Kontaktformular, E-Mail und Telefon' }, { label: 'Vorgehen', value: 'Ein System nach Maß, gebaut um den Bestellprozess von Poortland' }],
      finalTitle: 'Auch so ein digitaler Ablauf in Ihrer Werkstatt?', finalText: 'Erzählen Sie uns kurz, wie ein Auftrag heute durch Ihr Unternehmen läuft. Wir melden uns persönlich mit einer ehrlichen Einschätzung.', finalCta: 'Projekt besprechen',
      serviceLink: 'Individuelles ERP berechnen',
    },
    fr: {
      metaTitle: 'Cas Poortland : un ERP pour portails et auvents',
      metaDescription: 'Comment Poortland, fabricant de portails et d’auvents, suit chaque demande, devis, production et pose avec un ERP sur mesure de semanu.',
      tags: ['Portails et auvents', 'ERP sur mesure', 'Malines, Belgique'],
      h1: 'Comment Poortland suit chaque portail, de la demande à la pose',
      intro: 'Poortland conçoit, fabrique et installe des portails et des auvents pour des habitations. semanu a développé un ERP sur mesure qui relie vente, production et planning dans un seul flux digital.',
      imageAlt: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure',
      facts: [{ value: '5 vers 1', label: 'Cinq canaux de demande réunis dans une seule vue' }, { value: '0', label: 'Demande web que l’équipe doit encore ressaisir' }, { value: '4', label: 'Langues pour demander un devis en ligne' }],
      problemTitle: 'Beaucoup de demandes, aucune vue d’ensemble',
      problem: [{ title: 'Cinq canaux à la fois', text: 'Les demandes arrivaient par Instagram, Facebook, le formulaire de contact, l’e-mail et le téléphone.' }, { title: 'Des leads perdus', text: 'Sans lieu central, une demande se perdait facilement entre listes et e-mails.' }, { title: 'Un site difficile à modifier', text: 'L’équipe pouvait à peine ajouter elle-même des photos ou des textes.' }],
      builtTitle: 'Ce que nous avons construit pour Poortland',
      built: [{ title: 'Un CRM pour toutes les demandes', text: 'Chaque canal arrive dans la même vue. L’équipe voit où en est chaque lead.' }, { title: 'Le suivi des devis', text: 'Chaque devis part du même lead. L’historique du client reste ainsi au même endroit.' }, { title: 'Le planning de production et de pose', text: 'Un devis approuvé passe à l’atelier et à l’équipe de pose. Tout le monde travaille avec les mêmes données.' }, { title: 'Un site avec outil de devis', text: 'Les visiteurs demandent en ligne un devis pour un portail ou un auvent. L’équipe modifie elle-même photos et textes.' }],
      projectTitle: 'Le projet en bref',
      project: [{ label: 'Modules', value: 'Leads, clients, dossiers, plan de travail, planning, service, facturation et gestion du site' }, { label: 'Canaux reliés', value: 'Instagram, Facebook, formulaire de contact, e-mail et téléphone' }, { label: 'Approche', value: 'Un seul système sur mesure, conçu autour du processus de commande de Poortland' }],
      finalTitle: 'Un tel flux digital dans votre atelier aussi ?', finalText: 'Dites-nous en quelques mots comment une commande circule aujourd’hui dans votre entreprise. Nous revenons vers vous personnellement avec un avis honnête.', finalCta: 'Parler de votre projet',
      serviceLink: 'Calculer votre ERP sur mesure',
    },
    es: {
      metaTitle: 'Caso Poortland: ERP para portones y cubiertas',
      metaDescription: 'Cómo Poortland, fabricante de portones y cubiertas, sigue cada solicitud, presupuesto, producción e instalación con un ERP a medida de semanu.',
      tags: ['Portones y cubiertas', 'ERP a medida', 'Malinas, Bélgica'],
      h1: 'Cómo Poortland sigue cada portón, de la solicitud a la instalación',
      intro: 'Poortland diseña, fabrica e instala portones y cubiertas para viviendas. semanu desarrolló un ERP a medida que conecta ventas, producción y planificación en un solo flujo digital.',
      imageAlt: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida',
      facts: [{ value: '5 a 1', label: 'Cinco canales de solicitud reunidos en una sola vista' }, { value: '0', label: 'Solicitudes web que el equipo aún debe volver a teclear' }, { value: '4', label: 'Idiomas para pedir un presupuesto en línea' }],
      problemTitle: 'Muchas solicitudes, ninguna visión general',
      problem: [{ title: 'Cinco canales a la vez', text: 'Las solicitudes llegaban por Instagram, Facebook, el formulario de contacto, el correo y el teléfono.' }, { title: 'Leads que se perdían', text: 'Sin un lugar central, era fácil perder una solicitud entre listas y correos.' }, { title: 'Una web difícil de actualizar', text: 'El equipo apenas podía añadir fotos o textos por su cuenta.' }],
      builtTitle: 'Qué construimos exactamente para Poortland',
      built: [{ title: 'CRM para todas las solicitudes', text: 'Cada canal llega a la misma vista. El equipo ve en qué punto está cada lead.' }, { title: 'Seguimiento de presupuestos', text: 'Cada presupuesto parte del mismo lead. Así el historial del cliente queda en un solo lugar.' }, { title: 'Planificación de producción e instalación', text: 'Un presupuesto aprobado pasa al taller y al equipo de instalación. Todos trabajan con los mismos datos.' }, { title: 'Web con herramienta de presupuestos', text: 'Los visitantes piden en línea un presupuesto para un portón o una cubierta. El equipo actualiza él mismo fotos y textos.' }],
      projectTitle: 'El proyecto en breve',
      project: [{ label: 'Módulos', value: 'Leads, clientes, expedientes, plan de trabajo, planificación, servicio, facturación y gestión de la web' }, { label: 'Canales conectados', value: 'Instagram, Facebook, formulario de contacto, correo y teléfono' }, { label: 'Enfoque', value: 'Un solo sistema a medida, construido en torno al proceso de pedidos de Poortland' }],
      finalTitle: '¿Un flujo digital así también en su taller?', finalText: 'Cuéntenos brevemente cómo recorre hoy un pedido su empresa. Le respondemos personalmente con una valoración honesta.', finalCta: 'Hablar de su proyecto',
      serviceLink: 'Calcular su ERP a medida',
    },
  },
};

export const CASE_STUDIES: CaseStudy[] = [POORTLAND];
