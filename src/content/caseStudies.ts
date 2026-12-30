// A new case starts from caseTemplate.ts, to be seen on staging at /nl/references/template.
// A case with a page of its own (/references/<slug>), in the look of the product pages (Tom,
// 27 December 2026): the problem first, then figures, the order flow, what we built and the review.
// Only facts the client confirmed or that are public already: no figure we cannot prove.

import type { ExportDoc, Feature } from './configurators/types';
import { GEERT_EN_HENK } from './cases/geertEnHenk';

export type CaseReview = { text: string; author: string; role: string };
export type CaseCopy = {
  metaTitle: string; metaDescription: string;
  /** The intro starts with the name of the client: that becomes the link to its website. */
  h1: string; intro: string; imageAlt: string;
  problemTitle: string; problemText: string;
  /** How it was, and what the software does about it. */
  problem: { title: string; today: string; solution: string }[];
  /** Figures the client confirmed, with at most ten words of explanation. */
  factsTitle: string; facts: { value: string; label: string }[];
  /** The steps an order takes through the software, five to seven words. */
  flowTitle: string; flowText: string; flow: string[];
  /** Two features with a picture and two without fill the grid: picture, plain, plain, picture. */
  builtTitle: string; built: Feature[];
  /** The part that makes this project special, with the terms that belong to it. */
  focus: { title: string; text: string; tags: string[] };
  focusAside: { title: string; text: string };
  /** What the software exports, side by side. Client data and amounts are never readable. */
  documents?: { title: string; text: string; items: ExportDoc[] };
  projectTitle: string; project: { label: string; value: string }[];
  finalTitle: string; finalText: string; finalCta: string;
  /** Label of the button to `service`: names what is on that page. */
  serviceLink: string;
};
export type CaseLocale = 'nl' | 'en' | 'de' | 'fr' | 'es';
export type CaseStudy = {
  slug: string; image: string;
  /** More pictures from the same viewpoint: the hero fades from one to the next. */
  moreImages?: string[];
  /** Page behind the second button. */
  service: string;
  /** Only on staging until the client is live. */
  draft?: boolean;
  /** Name of the client, for the structured data. */
  client: string; clientUrl?: string;
  /** The live configurator of the client: a link below the buttons at the top. */
  configuratorUrl?: string;
  /** Only a review that is on Google: without the link the whole section stays away. */
  review?: { url: string; stars: number; copy: Record<CaseLocale, CaseReview> };
  copy: Record<CaseLocale, CaseCopy>;
};

/** Words around a review on Google. */
/** The link to the client's own configurator, below the buttons at the top. */
export const TRY_CONFIGURATOR: Record<CaseLocale, string> = {
  nl: 'Probeer de configurator van {client}',
  en: 'Try the {client} configurator',
  de: 'Den Konfigurator von {client} ausprobieren',
  fr: 'Essayer le configurateur de {client}',
  es: 'Probar el configurador de {client}',
};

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
  clientUrl: 'https://www.poortland.be',
  image: '/portfolio/poortland-mockup.jpg',
  service: '/services/custom-erp',
  copy: {
    nl: {
      metaTitle: 'Case Poortland: ERP voor poorten en overkappingen',
      metaDescription: 'Hoe Poortland, bouwer van poorten en overkappingen, elke aanvraag, prijs, planning en werkbon opvolgt in één ERP op maat van semanu.',
      h1: 'Van aanvraag tot factuur en plaatsing op één platform',
      intro: 'Poortland maakt en plaatst poorten en overkappingen, met een eigen atelier in Mechelen. semanu bouwde er een ERP op maat voor dat precies hun werkwijze volgt.',
      imageAlt: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat',
      problemTitle: 'Data versnipperd over drie systemen',
      problemText: 'Poortland werkte met een legacy systeem, losse spreadsheets en aparte software voor de prijsberekening. Samen vormden ze nooit één geheel.',
      problem: [
        { title: 'Een legacy systeem', today: 'Een deel van de gegevens zat vast in een verouderd systeem.', solution: 'Klanten, offertes en werkbonnen staan nu samen in één dossier.' },
        { title: 'Spreadsheets ernaast', today: 'Wat het systeem niet kon, kwam in losse spreadsheets terecht.', solution: 'Kantoor, atelier en werf werken met dezelfde gegevens.' },
        { title: 'Aparte prijssoftware', today: 'De prijs kwam uit maatwerksoftware die los stond van de rest.', solution: 'De prijsberekening zit nu in de offerte zelf.' },
      ],
      factsTitle: 'Poortland Operations in cijfers',
      facts: [
        { value: '146', label: 'poortmodellen met automatische prijsberekening' },
        { value: '3.000+', label: 'projecten overgezet naar het nieuwe platform' },
        { value: '1', label: 'platform voor kantoor, atelier en werf' },
      ],
      flowTitle: 'Zo loopt een order door het platform',
      flowText: 'Elke stap werkt verder met de gegevens van de vorige. Niemand begint opnieuw.',
      flow: ['Aanvraag', 'Prijsraming', 'Offerte', 'Project', 'Planning', 'Plaatsing', 'Factuur'],
      builtTitle: 'Wat we bouwden voor Poortland',
      built: [
        { title: 'Alle aanvragen in één inbox', text: 'Website, telefoon, mail en sociale media komen samen. De klant laadt zelf foto’s van de plek op via een persoonlijke link.', image: { src: '/portfolio/poortland-ipad-water.jpg', device: true, alt: 'Een dossier in Poortland Operations op een tablet, met het menu, de samenstelling en de accessoires' } },
        { title: 'Planning in een agenda', text: 'Het team sleept werkbonnen naar een dag en uur. De klant krijgt vanzelf een bevestiging en een herinnering.' },
        { title: 'Werkbon op de tablet', text: 'De plaatser vinkt af, neemt foto’s en meldt meerwerk. De klant tekent ter plaatse op het scherm.' },
        { title: 'Website in vier talen', text: 'Bezoekers vragen online een prijsraming aan. Die komt rechtstreeks als lead in het platform.', image: { src: '/portfolio/poortland-iphone-green.jpg', device: true, alt: 'De nieuwe website van Poortland op een smartphone' } },
      ],
      focus: { title: 'Prijsmotor voor poorten', text: 'Het platform berekent de prijs uit de keuzes van de verkoper. Elk onderdeel komt vanzelf als lijn op de offerte.', tags: ['Model', 'Type', 'Breedte', 'Hoogte', 'Palen', 'Brievenbus', 'Beplating'] },
      focusAside: { title: 'Prijzen in eigen handen', text: 'Poortland past alle prijzen en coëfficiënten zelf aan in een eigen scherm. Daar is geen ontwikkelaar voor nodig.' },
      projectTitle: 'Het project in het kort',
      project: [{ label: 'Modules', value: 'Leads, prijsramingen, offertes, dossiers, planning, werkbonnen, facturatie, tijdsregistratie en service' }, { label: 'Koppelingen', value: 'Website in vier talen, btw-controle en export naar Exact Online' }, { label: 'Techniek', value: 'Eén app voor desktop, tablet en telefoon, met hosting en databank in de EU' }, { label: 'Aanpak', value: 'Bouwen in korte stappen die de klant test. De code wordt eigendom van Poortland.' }],
      finalTitle: 'Werkt uw bedrijf nog met losse spreadsheets?',
      finalText: 'We bouwen een platform dat uw werkwijze volgt, van aanvraag tot factuur.',
      finalCta: 'Plan een kennismaking',
      serviceLink: 'Bereken uw ERP op maat',
    },
    en: {
      metaTitle: 'Poortland case: ERP for gates and canopies',
      metaDescription: 'How Poortland, a builder of gates and canopies, follows every enquiry, price, schedule and job sheet in one custom ERP by semanu.',
      h1: 'From enquiry to invoice and installation on one platform',
      intro: 'Poortland makes and installs gates and canopies, with its own workshop in Mechelen. semanu built a custom ERP that follows exactly the way they work.',
      imageAlt: 'Poortland on tablet and phone: the website and the lead overview in their custom platform',
      problemTitle: 'Data scattered across three systems',
      problemText: 'Poortland worked with a legacy system, loose spreadsheets and separate software for price calculation. Together they never formed one whole.',
      problem: [
        { title: 'A legacy system', today: 'Part of the data was locked in an outdated system.', solution: 'Customers, quotes and job sheets now sit together in one file.' },
        { title: 'Spreadsheets next to it', today: 'Whatever the system could not do ended up in loose spreadsheets.', solution: 'Office, workshop and site work with the same data.' },
        { title: 'Separate price software', today: 'The price came from custom software that stood apart from the rest.', solution: 'The price calculation is now part of the quote itself.' },
      ],
      factsTitle: 'Poortland Operations in figures',
      facts: [
        { value: '146', label: 'gate models with automatic price calculation' },
        { value: '3,000+', label: 'projects moved to the new platform' },
        { value: '1', label: 'platform for office, workshop and site' },
      ],
      flowTitle: 'How an order runs through the platform',
      flowText: 'Every step continues with the data of the previous one. Nobody starts again.',
      flow: ['Enquiry', 'Estimate', 'Quote', 'Project', 'Planning', 'Installation', 'Invoice'],
      builtTitle: 'What we built for Poortland',
      built: [
        { title: 'All enquiries in one inbox', text: 'Website, phone, email and social media come together. Customers upload photos of the location through a personal link.', image: { src: '/portfolio/poortland-ipad-water.jpg', device: true, alt: 'A project file in Poortland Operations on a tablet, with the menu, the composition and the accessories' } },
        { title: 'Planning in a calendar', text: 'The team drags job sheets to a day and time. The customer automatically gets a confirmation and a reminder.' },
        { title: 'Job sheet on the tablet', text: 'The installer ticks off work, takes photos and reports extra work. The customer signs on the screen on site.' },
        { title: 'Website in four languages', text: 'Visitors request a price estimate online. It arrives in the platform as a lead straight away.', image: { src: '/portfolio/poortland-iphone-green.jpg', device: true, alt: 'The new Poortland website on a smartphone' } },
      ],
      focus: { title: 'Price engine for gates', text: 'The platform calculates the price from the choices of the salesperson. Every part appears on the quote as its own line.', tags: ['Model', 'Type', 'Width', 'Height', 'Posts', 'Letterbox', 'Cladding'] },
      focusAside: { title: 'Prices in their own hands', text: 'Poortland adjusts all prices and coefficients itself in a screen of its own. No developer needed.' },
      projectTitle: 'The project in short',
      project: [{ label: 'Modules', value: 'Leads, estimates, quotes, project files, planning, job sheets, invoicing, time registration and service' }, { label: 'Connections', value: 'Website in four languages, VAT number check and export to Exact Online' }, { label: 'Technology', value: 'One app for desktop, tablet and phone, with hosting and database in the EU' }, { label: 'Approach', value: 'Building in short steps that the client tests. The code becomes Poortland’s property.' }],
      finalTitle: 'Does your company still run on loose spreadsheets?',
      finalText: 'We build a platform that follows the way you work, from enquiry to invoice.',
      finalCta: 'Plan an introduction',
      serviceLink: 'Price your custom ERP',
    },
    de: {
      metaTitle: 'Fallbeispiel Poortland: ERP für Tore und Überdachungen',
      metaDescription: 'Wie Poortland, Hersteller von Toren und Überdachungen, jede Anfrage, jeden Preis, Planung und Arbeitsschein in einem individuellen ERP verfolgt.',
      h1: 'Von der Anfrage bis zu Rechnung und Montage auf einer Plattform',
      intro: 'Poortland fertigt und montiert Tore und Überdachungen, mit eigener Werkstatt in Mechelen. semanu entwickelte dafür ein individuelles ERP, das genau ihrer Arbeitsweise folgt.',
      imageAlt: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform',
      problemTitle: 'Daten verstreut über drei Systeme',
      problemText: 'Poortland arbeitete mit einem Altsystem, losen Tabellen und eigener Software für die Preisberechnung. Zusammen ergaben sie nie ein Ganzes.',
      problem: [
        { title: 'Ein Altsystem', today: 'Ein Teil der Daten steckte in einem veralteten System fest.', solution: 'Kunden, Angebote und Arbeitsscheine stehen jetzt zusammen in einer Akte.' },
        { title: 'Tabellen daneben', today: 'Was das System nicht konnte, landete in losen Tabellen.', solution: 'Büro, Werkstatt und Baustelle arbeiten mit denselben Daten.' },
        { title: 'Getrennte Preissoftware', today: 'Der Preis kam aus einer Individualsoftware, die vom Rest getrennt war.', solution: 'Die Preisberechnung ist jetzt Teil des Angebots selbst.' },
      ],
      factsTitle: 'Poortland Operations in Zahlen',
      facts: [
        { value: '146', label: 'Tormodelle mit automatischer Preisberechnung' },
        { value: '3.000+', label: 'Projekte in die neue Plattform übernommen' },
        { value: '1', label: 'Plattform für Büro, Werkstatt und Baustelle' },
      ],
      flowTitle: 'So läuft ein Auftrag durch die Plattform',
      flowText: 'Jeder Schritt arbeitet mit den Daten des vorigen weiter. Niemand fängt von vorne an.',
      flow: ['Anfrage', 'Richtpreis', 'Angebot', 'Projekt', 'Planung', 'Montage', 'Rechnung'],
      builtTitle: 'Was wir für Poortland gebaut haben',
      built: [
        { title: 'Alle Anfragen in einem Posteingang', text: 'Website, Telefon, E\u2011Mail und soziale Medien laufen zusammen. Kunden laden Fotos vom Standort über einen persönlichen Link hoch.', image: { src: '/portfolio/poortland-ipad-water.jpg', device: true, alt: 'Eine Projektakte in Poortland Operations auf einem Tablet, mit Menü, Zusammenstellung und Zubehör' } },
        { title: 'Planung im Kalender', text: 'Das Team zieht Arbeitsscheine auf Tag und Uhrzeit. Der Kunde erhält automatisch eine Bestätigung und eine Erinnerung.' },
        { title: 'Arbeitsschein auf dem Tablet', text: 'Der Monteur hakt ab, macht Fotos und meldet Mehrarbeit. Der Kunde unterschreibt vor Ort auf dem Bildschirm.' },
        { title: 'Website in vier Sprachen', text: 'Besucher fragen online einen Richtpreis an. Die Anfrage kommt direkt als Lead in die Plattform.', image: { src: '/portfolio/poortland-iphone-green.jpg', device: true, alt: 'Die neue Website von Poortland auf einem Smartphone' } },
      ],
      focus: { title: 'Preisrechner für Tore', text: 'Die Plattform berechnet den Preis aus der Auswahl des Verkäufers. Jedes Teil erscheint als eigene Zeile im Angebot.', tags: ['Modell', 'Typ', 'Breite', 'Höhe', 'Pfosten', 'Briefkasten', 'Verkleidung'] },
      focusAside: { title: 'Preise in eigener Hand', text: 'Poortland passt alle Preise und Koeffizienten in einer eigenen Maske selbst an. Dafür braucht es keinen Entwickler.' },
      projectTitle: 'Das Projekt in Kürze',
      project: [{ label: 'Module', value: 'Leads, Richtpreise, Angebote, Projektakten, Planung, Arbeitsscheine, Fakturierung, Zeiterfassung und Service' }, { label: 'Anbindungen', value: 'Website in vier Sprachen, Prüfung der USt-IdNr. und Export nach Exact Online' }, { label: 'Technik', value: 'Eine App für Desktop, Tablet und Smartphone, mit Hosting und Datenbank in der EU' }, { label: 'Vorgehen', value: 'Entwicklung in kurzen Schritten, die der Kunde testet. Der Code geht in das Eigentum von Poortland über.' }],
      finalTitle: 'Arbeitet Ihr Unternehmen noch mit losen Tabellen?',
      finalText: 'Wir bauen eine Plattform, die Ihrer Arbeitsweise folgt, von der Anfrage bis zur Rechnung.',
      finalCta: 'Kennenlernen vereinbaren',
      serviceLink: 'Individuelles ERP berechnen',
    },
    fr: {
      metaTitle: 'Cas Poortland : un ERP pour portails et auvents',
      metaDescription: 'Comment Poortland, fabricant de portails et d’auvents, suit chaque demande, prix, planning et bon de travail dans un ERP sur mesure de semanu.',
      h1: 'De la demande à la facture et à la pose sur une seule plateforme',
      intro: 'Poortland fabrique et installe des portails et des auvents, avec son propre atelier à Malines. semanu a développé un ERP sur mesure qui suit exactement sa façon de travailler.',
      imageAlt: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure',
      problemTitle: 'Des données éparpillées dans trois systèmes',
      problemText: 'Poortland travaillait avec un ancien système, des tableurs épars et un logiciel séparé pour le calcul des prix. L’ensemble n’a jamais formé un tout.',
      problem: [
        { title: 'Un ancien système', today: 'Une partie des données était bloquée dans un système dépassé.', solution: 'Clients, devis et bons de travail se trouvent désormais dans un seul dossier.' },
        { title: 'Des tableurs à côté', today: 'Ce que le système ne pouvait pas faire finissait dans des tableurs épars.', solution: 'Bureau, atelier et chantier travaillent avec les mêmes données.' },
        { title: 'Un logiciel de prix à part', today: 'Le prix venait d’un logiciel sur mesure, séparé du reste.', solution: 'Le calcul du prix se fait maintenant dans le devis même.' },
      ],
      factsTitle: 'Poortland Operations en chiffres',
      facts: [
        { value: '146', label: 'modèles de portails avec calcul automatique du prix' },
        { value: '3 000+', label: 'projets repris dans la nouvelle plateforme' },
        { value: '1', label: 'plateforme pour le bureau, l’atelier et le chantier' },
      ],
      flowTitle: 'Le parcours d’une commande dans la plateforme',
      flowText: 'Chaque étape reprend les données de la précédente. Personne ne recommence à zéro.',
      flow: ['Demande', 'Estimation', 'Devis', 'Projet', 'Planning', 'Pose', 'Facture'],
      builtTitle: 'Ce que nous avons construit pour Poortland',
      built: [
        { title: 'Toutes les demandes au même endroit', text: 'Site, téléphone, e\u2011mail et réseaux sociaux se rejoignent. Le client envoie des photos du lieu par un lien personnel.', image: { src: '/portfolio/poortland-ipad-water.jpg', device: true, alt: 'Un dossier dans Poortland Operations sur une tablette, avec le menu, la composition et les accessoires' } },
        { title: 'Un planning en agenda', text: 'L’équipe glisse les bons de travail vers un jour et une heure. Le client reçoit automatiquement une confirmation et un rappel.' },
        { title: 'Le bon de travail sur tablette', text: 'Le poseur coche, prend des photos et signale les travaux supplémentaires. Le client signe sur place à l’écran.' },
        { title: 'Un site en quatre langues', text: 'Les visiteurs demandent une estimation en ligne. Elle arrive directement comme lead dans la plateforme.', image: { src: '/portfolio/poortland-iphone-green.jpg', device: true, alt: 'Le nouveau site de Poortland sur un smartphone' } },
      ],
      focus: { title: 'Moteur de prix pour portails', text: 'La plateforme calcule le prix à partir des choix du vendeur. Chaque élément devient une ligne du devis.', tags: ['Modèle', 'Type', 'Largeur', 'Hauteur', 'Poteaux', 'Boîte aux lettres', 'Bardage'] },
      focusAside: { title: 'La maîtrise de ses prix', text: 'Poortland adapte lui-même tous les prix et coefficients dans son propre écran. Aucun développeur n’est nécessaire.' },
      projectTitle: 'Le projet en bref',
      project: [{ label: 'Modules', value: 'Leads, estimations, devis, dossiers, planning, bons de travail, facturation, pointage et service' }, { label: 'Liaisons', value: 'Site en quatre langues, contrôle du numéro de TVA et export vers Exact Online' }, { label: 'Technique', value: 'Une seule application pour ordinateur, tablette et téléphone, avec hébergement et base de données dans l’UE' }, { label: 'Approche', value: 'Un développement par petites étapes que le client teste. Le code devient la propriété de Poortland.' }],
      finalTitle: 'Votre entreprise travaille encore avec des tableurs épars ?',
      finalText: 'Nous créons une plateforme qui suit votre façon de travailler, de la demande à la facture.',
      finalCta: 'Planifier un premier échange',
      serviceLink: 'Calculer votre ERP sur mesure',
    },
    es: {
      metaTitle: 'Caso Poortland: ERP para portones y cubiertas',
      metaDescription: 'Cómo Poortland, fabricante de portones y cubiertas, sigue cada solicitud, precio, planificación y parte de trabajo en un ERP a medida de semanu.',
      h1: 'De la solicitud a la factura y la instalación en una sola plataforma',
      intro: 'Poortland fabrica e instala portones y cubiertas, con taller propio en Malinas. semanu desarrolló un ERP a medida que sigue exactamente su forma de trabajar.',
      imageAlt: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida',
      problemTitle: 'Datos repartidos en tres sistemas',
      problemText: 'Poortland trabajaba con un sistema heredado, hojas de cálculo sueltas y un software aparte para el cálculo de precios. Juntos nunca formaron un todo.',
      problem: [
        { title: 'Un sistema heredado', today: 'Parte de los datos estaba atrapada en un sistema anticuado.', solution: 'Clientes, presupuestos y partes de trabajo están ahora en un solo expediente.' },
        { title: 'Hojas de cálculo al lado', today: 'Lo que el sistema no podía hacer acababa en hojas de cálculo sueltas.', solution: 'Oficina, taller y obra trabajan con los mismos datos.' },
        { title: 'Un software de precios aparte', today: 'El precio salía de un software a medida separado del resto.', solution: 'El cálculo del precio forma ahora parte del propio presupuesto.' },
      ],
      factsTitle: 'Poortland Operations en cifras',
      facts: [
        { value: '146', label: 'modelos de portones con cálculo automático del precio' },
        { value: '3.000+', label: 'proyectos trasladados a la nueva plataforma' },
        { value: '1', label: 'plataforma para oficina, taller y obra' },
      ],
      flowTitle: 'Así recorre un pedido la plataforma',
      flowText: 'Cada paso continúa con los datos del anterior. Nadie empieza de nuevo.',
      flow: ['Solicitud', 'Estimación', 'Presupuesto', 'Proyecto', 'Planificación', 'Instalación', 'Factura'],
      builtTitle: 'Qué construimos para Poortland',
      built: [
        { title: 'Todas las solicitudes en una bandeja', text: 'Web, teléfono, correo y redes sociales se unen. El cliente sube fotos del lugar con un enlace personal.', image: { src: '/portfolio/poortland-ipad-water.jpg', device: true, alt: 'Un expediente en Poortland Operations en una tableta, con el menú, la composición y los accesorios' } },
        { title: 'Planificación en una agenda', text: 'El equipo arrastra los partes de trabajo a un día y una hora. El cliente recibe automáticamente una confirmación y un recordatorio.' },
        { title: 'Parte de trabajo en la tableta', text: 'El instalador marca lo hecho, toma fotos y avisa de trabajos adicionales. El cliente firma en la pantalla, en el mismo lugar.' },
        { title: 'Web en cuatro idiomas', text: 'Los visitantes piden en línea una estimación de precio. Llega directamente a la plataforma como lead.', image: { src: '/portfolio/poortland-iphone-green.jpg', device: true, alt: 'La nueva web de Poortland en un móvil' } },
      ],
      focus: { title: 'Motor de precios para portones', text: 'La plataforma calcula el precio a partir de las elecciones del vendedor. Cada elemento aparece como línea en el presupuesto.', tags: ['Modelo', 'Tipo', 'Ancho', 'Alto', 'Postes', 'Buzón', 'Revestimiento'] },
      focusAside: { title: 'Los precios en sus manos', text: 'Poortland ajusta por sí mismo todos los precios y coeficientes en su propia pantalla. No hace falta un desarrollador.' },
      projectTitle: 'El proyecto en breve',
      project: [{ label: 'Módulos', value: 'Leads, estimaciones, presupuestos, expedientes, planificación, partes de trabajo, facturación, registro horario y servicio' }, { label: 'Conexiones', value: 'Web en cuatro idiomas, comprobación del NIF-IVA y exportación a Exact Online' }, { label: 'Tecnología', value: 'Una sola aplicación para ordenador, tableta y móvil, con alojamiento y base de datos en la UE' }, { label: 'Enfoque', value: 'Desarrollo en pasos cortos que el cliente prueba. El código pasa a ser propiedad de Poortland.' }],
      finalTitle: '¿Su empresa aún trabaja con hojas de cálculo sueltas?',
      finalText: 'Creamos una plataforma que sigue su forma de trabajar, de la solicitud a la factura.',
      finalCta: 'Concertar una primera reunión',
      serviceLink: 'Calcular su ERP a medida',
    },
  },
};

export const CASE_STUDIES: CaseStudy[] = [POORTLAND, GEERT_EN_HENK];

/** The cases visitors may see: staging also shows the drafts. */
export const publishedCases = (isProduction: boolean) => CASE_STUDIES.filter((c) => !isProduction || !c.draft);
