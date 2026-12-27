// A new case starts from caseTemplate.ts, to be seen on staging at /nl/references/template.
// A case with a page of its own (/references/<slug>), in large cards (Tom, 27 December 2026):
// result, three facts, the situation before, what we built, the review, the project in short.
// Only facts the client confirmed or that are public already: no figure we cannot prove.

type Card = { title: string; text: string };
export type CaseReview = { text: string; author: string; role: string };
export type CaseCopy = {
  metaTitle: string; metaDescription: string;
  h1: string; intro: string; imageAlt: string;
  /** A striking figure or fact, with at most ten words of explanation. */
  facts: { value: string; label: string }[];
  problemTitle: string; problem: Card[];
  builtTitle: string;
  /** The steps an order takes through the software, five to seven words. */
  flow: string[];
  built: Card[];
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
      metaDescription: 'Hoe Poortland, bouwer van poorten en overkappingen, elke aanvraag, prijs, planning en werkbon opvolgt in één ERP op maat van semanu.',
      h1: 'Poortland Operations: van aanvraag tot factuur in één platform',
      intro: 'Poortland maakt en plaatst poorten en overkappingen, met een eigen atelier in Mechelen. semanu bouwde er een ERP op maat voor dat precies hun werkwijze volgt.',
      imageAlt: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat',
      facts: [{ value: '146', label: 'Poortmodellen met automatische prijsberekening' }, { value: '910', label: 'Artikels overgenomen in de nieuwe catalogus' }, { value: '1', label: 'Platform voor kantoor, atelier en werf' }],
      problemTitle: 'Losse lijsten en veel rekenwerk',
      problem: [{ title: 'Rekenen in een werkblad', text: 'Elke prijs voor een poort op maat vroeg handwerk.' }, { title: 'Alles leefde apart', text: 'Planning, werkbonnen en facturatie stonden los van elkaar.' }, { title: 'Telefoon, mail en lijstjes', text: 'Er was geen centrale plek waar elke aanvraag en offerte samenkwam.' }],
      builtTitle: 'Wat we precies bouwden voor Poortland',
      flow: ['Aanvraag', 'Prijsraming', 'Offerte', 'Dossier', 'Planning', 'Werkbon', 'Factuur'],
      built: [{ title: 'Prijsmotor voor poorten', text: 'Model, type, breedte en hoogte bepalen de prijs. Palen, brievenbus en beplating rekenen mee en Poortland past alle prijzen zelf aan.' }, { title: 'Alle aanvragen in één inbox', text: 'Website, telefoon, mail en sociale media komen samen. De klant laadt zelf foto’s van de plek op via een persoonlijke link.' }, { title: 'Planning in een agenda', text: 'Het team sleept werkbonnen naar een dag en uur. De klant krijgt vanzelf een bevestiging en een herinnering.' }, { title: 'Werkbon op de tablet', text: 'De plaatser vinkt af, neemt foto’s en meldt meerwerk. De klant tekent ter plaatse op het scherm.' }],
      projectTitle: 'Het project in het kort',
      project: [{ label: 'Modules', value: 'Leads, prijsramingen, offertes, dossiers, planning, werkbonnen, facturatie, tijdsregistratie en service' }, { label: 'Koppelingen', value: 'Website in vier talen, btw-controle en export naar Exact Online' }, { label: 'Techniek', value: 'Eén app voor desktop, tablet en telefoon, met hosting en databank in de EU' }, { label: 'Aanpak', value: 'Bouwen in korte stappen die de klant test. De code wordt eigendom van Poortland.' }],
      finalTitle: 'Werkt uw bedrijf nog met losse lijsten?', finalText: 'We bouwen een platform dat uw werkwijze volgt, van aanvraag tot factuur.', finalCta: 'Plan een kennismaking',
      serviceLink: 'Bereken uw ERP op maat',
    },
    en: {
      metaTitle: 'Poortland case: ERP for gates and canopies',
      metaDescription: 'How Poortland, a builder of gates and canopies, follows every enquiry, price, schedule and job sheet in one custom ERP by semanu.',
      h1: 'Poortland Operations: from enquiry to invoice in one platform',
      intro: 'Poortland makes and installs gates and canopies, with its own workshop in Mechelen. semanu built a custom ERP that follows exactly the way they work.',
      imageAlt: 'Poortland on tablet and phone: the website and the lead overview in their custom platform',
      facts: [{ value: '146', label: 'Gate models with automatic price calculation' }, { value: '910', label: 'Articles moved into the new catalogue' }, { value: '1', label: 'Platform for office, workshop and site' }],
      problemTitle: 'Loose lists and a lot of calculating',
      problem: [{ title: 'Calculating in a spreadsheet', text: 'Every price for a custom gate took manual work.' }, { title: 'Everything lived apart', text: 'Planning, job sheets and invoicing were not connected.' }, { title: 'Phone, email and lists', text: 'There was no central place where every enquiry and quote came together.' }],
      builtTitle: 'What exactly we built for Poortland',
      flow: ['Enquiry', 'Estimate', 'Quote', 'Project file', 'Planning', 'Job sheet', 'Invoice'],
      built: [{ title: 'Price engine for gates', text: 'Model, type, width and height set the price. Posts, letterbox and cladding are included and Poortland adjusts all prices itself.' }, { title: 'All enquiries in one inbox', text: 'Website, phone, email and social media come together. Customers upload photos of the location through a personal link.' }, { title: 'Planning in a calendar', text: 'The team drags job sheets to a day and time. The customer automatically gets a confirmation and a reminder.' }, { title: 'Job sheet on the tablet', text: 'The installer ticks off work, takes photos and reports extra work. The customer signs on the screen on site.' }],
      projectTitle: 'The project in short',
      project: [{ label: 'Modules', value: 'Leads, estimates, quotes, project files, planning, job sheets, invoicing, time registration and service' }, { label: 'Connections', value: 'Website in four languages, VAT number check and export to Exact Online' }, { label: 'Technology', value: 'One app for desktop, tablet and phone, with hosting and database in the EU' }, { label: 'Approach', value: 'Building in short steps that the client tests. The code becomes Poortland’s property.' }],
      finalTitle: 'Does your company still run on loose lists?', finalText: 'We build a platform that follows the way you work, from enquiry to invoice.', finalCta: 'Plan an introduction',
      serviceLink: 'Price your custom ERP',
    },
    de: {
      metaTitle: 'Fallbeispiel Poortland: ERP für Tore und Überdachungen',
      metaDescription: 'Wie Poortland, Hersteller von Toren und Überdachungen, jede Anfrage, jeden Preis, Planung und Arbeitsschein in einem individuellen ERP verfolgt.',
      h1: 'Poortland Operations: von der Anfrage bis zur Rechnung in einer Plattform',
      intro: 'Poortland fertigt und montiert Tore und Überdachungen, mit eigener Werkstatt in Mechelen. semanu entwickelte dafür ein individuelles ERP, das genau ihrer Arbeitsweise folgt.',
      imageAlt: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform',
      facts: [{ value: '146', label: 'Tormodelle mit automatischer Preisberechnung' }, { value: '910', label: 'Artikel in den neuen Katalog übernommen' }, { value: '1', label: 'Plattform für Büro, Werkstatt und Baustelle' }],
      problemTitle: 'Lose Listen und viel Rechenarbeit',
      problem: [{ title: 'Rechnen in einer Tabelle', text: 'Jeder Preis für ein Tor nach Maß war Handarbeit.' }, { title: 'Alles lief getrennt', text: 'Planung, Arbeitsscheine und Fakturierung waren nicht verbunden.' }, { title: 'Telefon, E\u2011Mail und Listen', text: 'Es gab keine zentrale Stelle, an der jede Anfrage und jedes Angebot zusammenkam.' }],
      builtTitle: 'Was wir genau für Poortland gebaut haben',
      flow: ['Anfrage', 'Richtpreis', 'Angebot', 'Projektakte', 'Planung', 'Arbeitsschein', 'Rechnung'],
      built: [{ title: 'Preisrechner für Tore', text: 'Modell, Typ, Breite und Höhe bestimmen den Preis. Pfosten, Briefkasten und Verkleidung zählen mit und Poortland passt alle Preise selbst an.' }, { title: 'Alle Anfragen in einem Posteingang', text: 'Website, Telefon, E\u2011Mail und soziale Medien laufen zusammen. Kunden laden Fotos vom Standort über einen persönlichen Link hoch.' }, { title: 'Planung im Kalender', text: 'Das Team zieht Arbeitsscheine auf Tag und Uhrzeit. Der Kunde erhält automatisch eine Bestätigung und eine Erinnerung.' }, { title: 'Arbeitsschein auf dem Tablet', text: 'Der Monteur hakt ab, macht Fotos und meldet Mehrarbeit. Der Kunde unterschreibt vor Ort auf dem Bildschirm.' }],
      projectTitle: 'Das Projekt in Kürze',
      project: [{ label: 'Module', value: 'Leads, Richtpreise, Angebote, Projektakten, Planung, Arbeitsscheine, Fakturierung, Zeiterfassung und Service' }, { label: 'Anbindungen', value: 'Website in vier Sprachen, Prüfung der USt-IdNr. und Export nach Exact Online' }, { label: 'Technik', value: 'Eine App für Desktop, Tablet und Smartphone, mit Hosting und Datenbank in der EU' }, { label: 'Vorgehen', value: 'Entwicklung in kurzen Schritten, die der Kunde testet. Der Code geht in das Eigentum von Poortland über.' }],
      finalTitle: 'Arbeitet Ihr Unternehmen noch mit losen Listen?', finalText: 'Wir bauen eine Plattform, die Ihrer Arbeitsweise folgt, von der Anfrage bis zur Rechnung.', finalCta: 'Kennenlernen vereinbaren',
      serviceLink: 'Individuelles ERP berechnen',
    },
    fr: {
      metaTitle: 'Cas Poortland : un ERP pour portails et auvents',
      metaDescription: 'Comment Poortland, fabricant de portails et d’auvents, suit chaque demande, prix, planning et bon de travail dans un ERP sur mesure de semanu.',
      h1: 'Poortland Operations : de la demande à la facture sur une seule plateforme',
      intro: 'Poortland fabrique et installe des portails et des auvents, avec son propre atelier à Malines. semanu a développé un ERP sur mesure qui suit exactement sa façon de travailler.',
      imageAlt: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure',
      facts: [{ value: '146', label: 'Modèles de portails avec calcul automatique du prix' }, { value: '910', label: 'Articles repris dans le nouveau catalogue' }, { value: '1', label: 'Plateforme pour le bureau, l’atelier et le chantier' }],
      problemTitle: 'Des listes éparses et beaucoup de calculs',
      problem: [{ title: 'Calculer dans un tableur', text: 'Chaque prix d’un portail sur mesure demandait un travail manuel.' }, { title: 'Tout vivait séparément', text: 'Planning, bons de travail et facturation n’étaient pas reliés.' }, { title: 'Téléphone, e\u2011mails et listes', text: 'Aucun lieu central ne réunissait les demandes et les devis.' }],
      builtTitle: 'Ce que nous avons construit pour Poortland',
      flow: ['Demande', 'Estimation', 'Devis', 'Dossier', 'Planning', 'Bon de travail', 'Facture'],
      built: [{ title: 'Moteur de prix pour portails', text: 'Le modèle, le type, la largeur et la hauteur fixent le prix. Poteaux, boîte aux lettres et bardage sont compris et Poortland adapte lui-même tous les prix.' }, { title: 'Toutes les demandes au même endroit', text: 'Site, téléphone, e\u2011mail et réseaux sociaux se rejoignent. Le client envoie des photos du lieu par un lien personnel.' }, { title: 'Un planning en agenda', text: 'L’équipe glisse les bons de travail vers un jour et une heure. Le client reçoit automatiquement une confirmation et un rappel.' }, { title: 'Le bon de travail sur tablette', text: 'Le poseur coche, prend des photos et signale les travaux supplémentaires. Le client signe sur place à l’écran.' }],
      projectTitle: 'Le projet en bref',
      project: [{ label: 'Modules', value: 'Leads, estimations, devis, dossiers, planning, bons de travail, facturation, pointage et service' }, { label: 'Liaisons', value: 'Site en quatre langues, contrôle du numéro de TVA et export vers Exact Online' }, { label: 'Technique', value: 'Une seule application pour ordinateur, tablette et téléphone, avec hébergement et base de données dans l’UE' }, { label: 'Approche', value: 'Un développement par petites étapes que le client teste. Le code devient la propriété de Poortland.' }],
      finalTitle: 'Votre entreprise travaille encore avec des listes éparses ?', finalText: 'Nous créons une plateforme qui suit votre façon de travailler, de la demande à la facture.', finalCta: 'Planifier un premier échange',
      serviceLink: 'Calculer votre ERP sur mesure',
    },
    es: {
      metaTitle: 'Caso Poortland: ERP para portones y cubiertas',
      metaDescription: 'Cómo Poortland, fabricante de portones y cubiertas, sigue cada solicitud, precio, planificación y parte de trabajo en un ERP a medida de semanu.',
      h1: 'Poortland Operations: de la solicitud a la factura en una sola plataforma',
      intro: 'Poortland fabrica e instala portones y cubiertas, con taller propio en Malinas. semanu desarrolló un ERP a medida que sigue exactamente su forma de trabajar.',
      imageAlt: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida',
      facts: [{ value: '146', label: 'Modelos de portones con cálculo automático del precio' }, { value: '910', label: 'Artículos trasladados al nuevo catálogo' }, { value: '1', label: 'Plataforma para oficina, taller y obra' }],
      problemTitle: 'Listas sueltas y mucho cálculo',
      problem: [{ title: 'Calcular en una hoja', text: 'Cada precio de un portón a medida exigía trabajo manual.' }, { title: 'Todo iba por separado', text: 'Planificación, partes de trabajo y facturación no estaban conectados.' }, { title: 'Teléfono, correo y listas', text: 'No había un lugar central donde se reunieran las solicitudes y los presupuestos.' }],
      builtTitle: 'Qué construimos exactamente para Poortland',
      flow: ['Solicitud', 'Estimación', 'Presupuesto', 'Expediente', 'Planificación', 'Parte de trabajo', 'Factura'],
      built: [{ title: 'Motor de precios para portones', text: 'Modelo, tipo, ancho y alto determinan el precio. Postes, buzón y revestimiento se suman y Poortland ajusta por sí mismo todos los precios.' }, { title: 'Todas las solicitudes en una bandeja', text: 'Web, teléfono, correo y redes sociales se unen. El cliente sube fotos del lugar con un enlace personal.' }, { title: 'Planificación en una agenda', text: 'El equipo arrastra los partes de trabajo a un día y una hora. El cliente recibe automáticamente una confirmación y un recordatorio.' }, { title: 'Parte de trabajo en la tableta', text: 'El instalador marca lo hecho, toma fotos y avisa de trabajos adicionales. El cliente firma en la pantalla, en el mismo lugar.' }],
      projectTitle: 'El proyecto en breve',
      project: [{ label: 'Módulos', value: 'Leads, estimaciones, presupuestos, expedientes, planificación, partes de trabajo, facturación, registro horario y servicio' }, { label: 'Conexiones', value: 'Web en cuatro idiomas, comprobación del NIF-IVA y exportación a Exact Online' }, { label: 'Tecnología', value: 'Una sola aplicación para ordenador, tableta y móvil, con alojamiento y base de datos en la UE' }, { label: 'Enfoque', value: 'Desarrollo en pasos cortos que el cliente prueba. El código pasa a ser propiedad de Poortland.' }],
      finalTitle: '¿Su empresa aún trabaja con listas sueltas?', finalText: 'Creamos una plataforma que sigue su forma de trabajar, de la solicitud a la factura.', finalCta: 'Concertar una primera reunión',
      serviceLink: 'Calcular su ERP a medida',
    },
  },
};

export const CASE_STUDIES: CaseStudy[] = [POORTLAND];
