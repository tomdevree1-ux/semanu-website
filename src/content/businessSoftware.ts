// Copy for the business software service page (/services/business-software), one
// block per locale with the same structure. NL is the source text; en/de/fr/es
// are full translations. The FAQ lives separately in aiNativeFaq.ts.
// House style in every language: no em/en dashes, no comma before a coordinating
// conjunction. The literal "semanu" is rendered as the wordmark.

import type { ServicesLocale } from './services';

type Numbered = { n: string; title: string; text: string };

export type BusinessSoftwareCopy = {
  metaTitle: string;
  metaDescription: string;
  /** Schema.org Service name and serviceType, also the breadcrumb label. */
  serviceName: string;
  serviceType: string;
  heroHeadline: string;
  heroSub: string;
  heroCta: string;
  heroImageAlt: string;
  introTitle: string;
  /** Alt text for the intro illustration (modules linked by an AI layer). */
  introImageAlt: string;
  introText: string;
  diffTitle: string;
  diffCards: Numbered[];
  aiTitle: string;
  aiText: string;
  aiOldLabel: string;
  aiOld: string[];
  aiNewLabel: string;
  aiNew: string[];
  modTitle: string;
  modText: string;
  modSteps: { n: string; title: string }[];
  confTitle: string;
  confText: string;
  confCta: string;
  /** IT to OT block: office systems connected to the shop floor. */
  otTitle: string;
  otText: string;
  otCards: { label: string; title: string; text: string }[];
  finalTitle: string;
  finalText: string;
  finalCta: string;
  finalSecondary: string;
};

export const BUSINESS_SOFTWARE: Record<ServicesLocale, BusinessSoftwareCopy> = {
  nl: {
    metaTitle: 'Bedrijfssoftware op maat laten bouwen',
    metaDescription:
      'Bedrijfssoftware op maat voor kmo’s, AI-first ontwikkeld: van offertebeheer en werkvoorbereiding tot productie en planning.',
    serviceName: 'AI-first bedrijfssoftware',
    serviceType: 'Bedrijfssoftware op maat',
    heroHeadline: 'Uw eigen bedrijfssoftware,\nop maat van uw processen.',
    heroSub: 'Wij bouwen uw software met AI als motor en het mooiste van al: u wordt zelf eigenaar. Indien gewenst blijven we uw servicepartner voor onderhoud en uitbreiding. Onze experts kennen zowel de maakindustrie als de technologie.',
    heroCta: 'Bespreek uw softwareproject',
    heroImageAlt: 'Voorbeeld van bedrijfssoftware op maat: dashboard voor urenregistratie',
    introTitle: 'Wat is modulaire bedrijfssoftware?',
    introImageAlt: 'Softwaremodules die via een AI-laag met elkaar verbonden zijn',
    introText:
      'Modulaire bedrijfssoftware is software die rond uw processen wordt gebouwd. Wij ontwikkelen slimme modules op maat voor alle bedrijfsprocessen.\n\nStarten kan al vanaf 1 module en u breidt uit wanneer uw onderneming daar klaar voor is. Een intelligente AI-laag verbindt de modules, coördineert processen en automatiseert terugkerend werk.',
    diffTitle: 'Wat ons anders maakt.',
    diffCards: [
      { n: '01', title: 'U wordt eigenaar', text: 'De software die wij voor u bouwen is van u, met de volledige broncode erbij. U kunt altijd verder, met ons of met een andere ontwikkelaar.' },
      { n: '02', title: 'Op uw tempo', text: 'We digitaliseren alleen de bedrijfsflows die u nu nodig heeft en breiden uit wanneer uw onderneming daar klaar voor is. Zo houdt u de kosten in de hand en groeit uw bedrijfssoftware mee met uw processen.' },
      { n: '03', title: 'Sneller met AI', text: 'Wij zetten AI in tijdens het volledige ontwikkelproces, zodat u sneller en betaalbaar maatwerk krijgt.' },
    ],
    aiTitle: 'Uw servicepartner,\nook na de oplevering.',
    aiText:
      'Wij willen dat kmo’s eigenaar worden van hun eigen software. Daar hoort een partner bij die uw processen kent en er is wanneer u iets nodig hebt. Met AI blijft dat maatwerk ook voor een kmo haalbaar.',
    aiOldLabel: 'Een softwarepakket huren',
    aiOld: ['U betaalt per gebruiker en bouwt niets op', 'U past zich aan het pakket aan', 'Stopt u, dan bent u het systeem kwijt'],
    aiNewLabel: 'Uw eigen software met semanu',
    aiNew: ['U bent eigenaar, met de broncode', 'Eenmalige kost per module, geen licentie per gebruiker', 'Eén aanspreekpunt dat uw werkvloer kent'],
    modTitle: 'Start klein.',
    modText:
      'U hoeft niet meteen uw volledige organisatie te digitaliseren. We starten waar de grootste meerwaarde ligt en bouwen verder wanneer uw onderneming daar klaar voor is.',
    modSteps: [
      { n: '01', title: 'Eerste module' },
      { n: '02', title: 'Processen verbinden' },
      { n: '03', title: 'Functionaliteiten uitbreiden' },
      { n: '04', title: 'AI-automatisering' },
    ],
    confTitle: 'Van 3D-configurator tot volledig bedrijfsplatform.',
    confText:
      'Onze 3D-configuratoren kunnen het vertrekpunt vormen van een geïntegreerd bedrijfsproces. Van productconfiguratie en offerte tot werkvoorbereiding, productie en levering. Met aanvullende modules groeit de configurator uit tot een centrale schakel binnen uw onderneming.',
    confCta: 'Ontdek onze 3D-configuratoren',
    otTitle: "Van kantoor tot werkvloer.\nIT en OT verbonden.",
    otText:
      "In veel kmo’s stopt de software aan de deur van de werkplaats. Offerte, order en planning zitten in de IT-systemen. De machines en operators op de werkvloer (OT) werken los daarvan, met papier, USB-sticks en overtypen ertussen.\n\nWij slaan die brug. Een goedgekeurde order wordt automatisch een productieopdracht met de juiste bestanden voor uw CNC-machine, zaag of printer. Omgekeerd komt de status van de werkvloer terug naar kantoor: wat in productie is, wat klaar is en waar het stilvalt.",
    otCards: [
      { label: "IT → OT", title: "Van order naar machine", text: "Productiebestanden, tekeningen en stuklijsten gaan rechtstreeks naar de werkvloer, zonder overtypen en altijd in de juiste versie." },
      { label: "OT → IT", title: "Van machine naar planning", text: "Status en voortgang komen vanzelf terug. Zo kloppen planning en klantcommunicatie met wat er echt gebeurt." },
      { label: "Koppelingen", title: "Uw machines blijven", text: "We koppelen via wat uw machines ondersteunen, zoals OPC UA, MQTT, bestandsuitwisseling of de software van de leverancier." },
    ],
    finalTitle: 'Bespreek uw softwareproject.',
    finalText:
      'Vertel ons welke processen u wilt digitaliseren. Wij bekijken hoe maatwerksoftware en AI uw onderneming kunnen versterken.',
    finalCta: 'Bespreek uw project',
    finalSecondary: 'Ontdek onze 3D-configuratoren',
  },
  en: {
    metaTitle: 'Have custom business software built',
    metaDescription:
      'Custom business software for SMEs, developed AI-first: from quotes and work preparation to production and planning.',
    serviceName: 'AI-first business software',
    serviceType: 'Custom business software',
    heroHeadline: 'Your own business software,\nbuilt around your processes.',
    heroSub: 'We build your software with AI as the engine and best of all: you own it. If you wish, we stay on as your service partner for maintenance and new features. Our experts know both manufacturing and the technology.',
    heroCta: 'Discuss your software project',
    heroImageAlt: 'Example of custom business software: a time tracking dashboard',
    introTitle: 'What is modular business software?',
    introImageAlt: 'Software modules connected to each other by an AI layer',
    introText:
      'Modular business software is built around your processes. We develop smart custom modules for every business process.\n\nYou can start with 1 module and expand when your business is ready. An intelligent AI layer connects the modules, coordinates processes and automates recurring work.',
    diffTitle: 'What makes us different.',
    diffCards: [
      { n: '01', title: 'You become the owner', text: 'The software we build for you is yours, including the full source code. You can always continue, with us or with another developer.' },
      { n: '02', title: 'At your pace', text: 'We only digitalise the business flows you need now and expand when your business is ready. That keeps costs under control while your software grows along with your processes.' },
      { n: '03', title: 'Faster with AI', text: 'We use AI throughout the entire development process, so you get custom software faster and at an affordable cost.' },
    ],
    aiTitle: 'Your service partner,\nalso after delivery.',
    aiText: 'We want SMEs to own their software. That takes a partner who knows your processes and is there when you need something. AI keeps this kind of custom work within reach for an SME.',
    aiOldLabel: 'Renting a software package',
    aiOld: ['You pay per user and build up nothing', 'You adapt to the package', 'If you stop, you lose the system'],
    aiNewLabel: 'Your own software with semanu',
    aiNew: ['You own it, including the source code', 'One-off cost per module, no licence per user', 'One contact who knows your shop floor'],
    modTitle: 'Start small.',
    modText:
      'You do not have to digitalise your entire organisation at once. We start where the value is greatest and keep building when your business is ready.',
    modSteps: [
      { n: '01', title: 'First module' },
      { n: '02', title: 'Connect processes' },
      { n: '03', title: 'Extend functionality' },
      { n: '04', title: 'AI automation' },
    ],
    confTitle: 'From 3D configurator to a complete business platform.',
    confText:
      'Our 3D configurators can be the starting point of an integrated business process. From product configuration and quote to work preparation, production and delivery. With additional modules the configurator becomes a central link in your business.',
    confCta: 'Explore our 3D configurators',
    otTitle: "From office to shop floor.\nIT and OT connected.",
    otText:
      "In many SMEs the software stops at the workshop door. Quotes, orders and planning live in the IT systems. The machines and operators on the shop floor (OT) work separately, with paper, USB sticks and retyping in between.\n\nWe bridge that gap. An approved order automatically becomes a production order with the right files for your CNC machine, saw or printer. In return the status of the shop floor flows back to the office: what is in production, what is finished and where work has stopped.",
    otCards: [
      { label: "IT → OT", title: "From order to machine", text: "Production files, drawings and parts lists go straight to the shop floor without retyping and always in the right version." },
      { label: "OT → IT", title: "From machine to planning", text: "Status and progress come back automatically. Planning and customer updates then match what really happens." },
      { label: "Integrations", title: "Your machines stay", text: "We connect through what your machines support, such as OPC UA, MQTT, file exchange or the vendor’s own software." },
    ],
    finalTitle: 'Discuss your software project.',
    finalText:
      'Tell us which processes you want to digitalise. We will look at how custom software and AI can strengthen your business.',
    finalCta: 'Discuss your project',
    finalSecondary: 'Explore our 3D configurators',
  },
  de: {
    metaTitle: 'Unternehmenssoftware nach Maß entwickeln lassen',
    metaDescription:
      'Unternehmenssoftware nach Maß für KMU, AI-first entwickelt: von Angeboten und Arbeitsvorbereitung bis Produktion und Planung.',
    serviceName: 'AI-first Unternehmenssoftware',
    serviceType: 'Unternehmenssoftware nach Maß',
    heroHeadline: 'Ihre eigene Unternehmenssoftware,\nnach Maß für Ihre Prozesse.',
    heroSub: 'Wir bauen Ihre Software mit AI als Motor und das Beste daran: Sie werden selbst Eigentümer. Auf Wunsch bleiben wir Ihr Servicepartner für Wartung und Ausbau. Unsere Experten kennen sowohl die Fertigung als auch die Technologie.',
    heroCta: 'Ihr Softwareprojekt besprechen',
    heroImageAlt: 'Beispiel für Unternehmenssoftware nach Maß: Dashboard zur Zeiterfassung',
    introTitle: 'Was ist modulare Unternehmenssoftware?',
    introImageAlt: 'Softwaremodule, die über eine AI-Schicht miteinander verbunden sind',
    introText:
      'Modulare Unternehmenssoftware wird um Ihre Prozesse herum gebaut. Wir entwickeln intelligente Module nach Maß für alle Geschäftsprozesse.\n\nSie können mit 1 Modul starten und erweitern, sobald Ihr Unternehmen bereit ist. Eine intelligente AI-Schicht verbindet die Module, koordiniert Prozesse und automatisiert wiederkehrende Arbeit.',
    diffTitle: 'Was uns unterscheidet.',
    diffCards: [
      { n: '01', title: 'Sie werden Eigentümer', text: 'Die Software, die wir für Sie bauen, gehört Ihnen, samt vollständigem Quellcode. Sie können jederzeit weitermachen, mit uns oder mit einem anderen Entwickler.' },
      { n: '02', title: 'In Ihrem Tempo', text: 'Wir digitalisieren nur die Abläufe, die Sie jetzt brauchen. Erweitert wird, sobald Ihr Unternehmen bereit ist. So behalten Sie die Kosten im Griff und Ihre Software wächst mit Ihren Prozessen.' },
      { n: '03', title: 'Schneller mit AI', text: 'Wir setzen AI im gesamten Entwicklungsprozess ein. So erhalten Sie Software nach Maß schneller und zu bezahlbaren Kosten.' },
    ],
    aiTitle: 'Ihr Servicepartner,\nauch nach der Übergabe.',
    aiText: 'Wir möchten, dass KMU Eigentümer ihrer Software werden. Dazu gehört ein Partner, der Ihre Prozesse kennt und da ist, wenn Sie etwas brauchen. Mit AI bleibt eine solche Maßanfertigung auch für KMU bezahlbar.',
    aiOldLabel: 'Ein Softwarepaket mieten',
    aiOld: ['Sie zahlen pro Nutzer und bauen nichts auf', 'Sie passen sich dem Paket an', 'Hören Sie auf, ist das System weg'],
    aiNewLabel: 'Ihre eigene Software mit semanu',
    aiNew: ['Sie sind Eigentümer, samt Quellcode', 'Einmalige Kosten pro Modul, keine Lizenz pro Nutzer', 'Ein Ansprechpartner, der Ihre Werkstatt kennt'],
    modTitle: 'Klein starten.',
    modText:
      'Sie müssen nicht sofort Ihr ganzes Unternehmen digitalisieren. Wir starten dort, wo der größte Mehrwert liegt. Weitere Module folgen, sobald Ihr Unternehmen bereit ist.',
    modSteps: [
      { n: '01', title: 'Erstes Modul' },
      { n: '02', title: 'Prozesse verbinden' },
      { n: '03', title: 'Funktionen erweitern' },
      { n: '04', title: 'AI-Automatisierung' },
    ],
    confTitle: 'Vom 3D-Konfigurator zur kompletten Unternehmensplattform.',
    confText:
      'Unsere 3D-Konfiguratoren können der Ausgangspunkt eines integrierten Geschäftsprozesses sein. Von Produktkonfiguration und Angebot bis Arbeitsvorbereitung, Produktion und Lieferung. Mit zusätzlichen Modulen wird der Konfigurator zu einem zentralen Glied in Ihrem Unternehmen.',
    confCta: 'Unsere 3D-Konfiguratoren entdecken',
    otTitle: "Vom Büro bis in die Fertigung.\nIT und OT verbunden.",
    otText:
      "In vielen KMU endet die Software an der Tür zur Werkstatt. Angebot, Auftrag und Planung liegen in den IT-Systemen. Maschinen und Bediener in der Fertigung (OT) arbeiten getrennt davon, mit Papier, USB-Sticks und Abtippen dazwischen.\n\nWir schlagen die Brücke. Ein freigegebener Auftrag wird automatisch zum Fertigungsauftrag mit den richtigen Dateien für Ihre CNC-Maschine, Säge oder Ihren Drucker. Umgekehrt fließt der Status der Fertigung zurück ins Büro: was in Produktion ist, was fertig ist und wo es stockt.",
    otCards: [
      { label: "IT → OT", title: "Vom Auftrag zur Maschine", text: "Fertigungsdateien, Zeichnungen und Stücklisten gehen direkt in die Fertigung, ohne Abtippen und immer in der richtigen Version." },
      { label: "OT → IT", title: "Von der Maschine zur Planung", text: "Status und Fortschritt kommen automatisch zurück. So stimmen Planung und Kundeninformation mit dem überein, was wirklich passiert." },
      { label: "Anbindungen", title: "Ihre Maschinen bleiben", text: "Wir binden an, was Ihre Maschinen unterstützen, etwa OPC UA, MQTT, Dateiaustausch oder die Software des Herstellers." },
    ],
    finalTitle: 'Besprechen Sie Ihr Softwareprojekt.',
    finalText:
      'Sagen Sie uns, welche Prozesse Sie digitalisieren möchten. Wir prüfen, wie Software nach Maß und AI Ihr Unternehmen stärken können.',
    finalCta: 'Projekt besprechen',
    finalSecondary: 'Unsere 3D-Konfiguratoren entdecken',
  },
  fr: {
    metaTitle: 'Faire développer un logiciel d’entreprise sur mesure',
    metaDescription:
      'Logiciel d’entreprise sur mesure pour PME, développé AI-first : des devis et de la préparation du travail à la production et au planning.',
    serviceName: 'Logiciel d’entreprise AI-first',
    serviceType: 'Logiciel d’entreprise sur mesure',
    heroHeadline: 'Votre propre logiciel d’entreprise,\nsur mesure pour vos processus.',
    heroSub: 'Nous construisons votre logiciel avec l’AI comme moteur et le plus beau : vous en devenez propriétaire. Si vous le souhaitez, nous restons votre partenaire de service pour la maintenance et les évolutions. Nos experts connaissent à la fois l’industrie et la technologie.',
    heroCta: 'Parler de votre projet logiciel',
    heroImageAlt: 'Exemple de logiciel d’entreprise sur mesure : tableau de bord de suivi du temps',
    introTitle: 'Qu’est-ce qu’un logiciel d’entreprise modulaire\u00a0?',
    introImageAlt: 'Des modules logiciels reliés entre eux par une couche d’AI',
    introText:
      'Un logiciel d’entreprise modulaire est construit autour de vos processus. Nous développons des modules intelligents sur mesure pour tous vos processus métier.\n\nVous pouvez démarrer avec 1 module puis étendre quand votre entreprise est prête. Une couche d’AI intelligente relie les modules, coordonne les processus et automatise le travail répétitif.',
    diffTitle: 'Ce qui nous distingue.',
    diffCards: [
      { n: '01', title: 'Vous devenez propriétaire', text: 'Le logiciel que nous développons pour vous vous appartient, code source complet compris. Vous pouvez toujours continuer, avec nous ou avec un autre développeur.' },
      { n: '02', title: 'À votre rythme', text: 'Nous ne digitalisons que les flux dont vous avez besoin maintenant. Nous étendons quand votre entreprise est prête. Vous maîtrisez ainsi les coûts tandis que votre logiciel évolue avec vos processus.' },
      { n: '03', title: 'Plus rapide grâce à l’AI', text: 'Nous utilisons l’AI tout au long du développement : vous obtenez un logiciel sur mesure plus vite et à un coût abordable.' },
    ],
    aiTitle: 'Votre partenaire de service,\naussi après la livraison.',
    aiText: 'Nous voulons que les PME deviennent propriétaires de leur logiciel. Il faut pour cela un partenaire qui connaît vos processus et qui est là quand vous avez besoin de lui. Grâce à l’AI, ce sur-mesure reste accessible à une PME.',
    aiOldLabel: 'Louer un progiciel',
    aiOld: ['Vous payez par utilisateur sans rien construire', 'Vous vous adaptez au progiciel', 'Si vous arrêtez, vous perdez le système'],
    aiNewLabel: 'Votre propre logiciel avec semanu',
    aiNew: ['Vous êtes propriétaire, code source compris', 'Un coût unique par module, pas de licence par utilisateur', 'Un seul contact qui connaît votre atelier'],
    modTitle: 'Commencez petit.',
    modText:
      'Inutile de digitaliser toute votre organisation d’un coup. Nous commençons là où la valeur ajoutée est la plus forte et poursuivons quand votre entreprise est prête.',
    modSteps: [
      { n: '01', title: 'Premier module' },
      { n: '02', title: 'Relier les processus' },
      { n: '03', title: 'Étendre les fonctionnalités' },
      { n: '04', title: 'Automatisation par l’AI' },
    ],
    confTitle: 'Du configurateur 3D à une plateforme d’entreprise complète.',
    confText:
      'Nos configurateurs 3D peuvent être le point de départ d’un processus métier intégré. De la configuration du produit et du devis à la préparation du travail, la production et la livraison. Avec des modules complémentaires, le configurateur devient un maillon central de votre entreprise.',
    confCta: 'Découvrir nos configurateurs 3D',
    otTitle: "Du bureau à l’atelier.\nIT et OT connectés.",
    otText:
      "Dans beaucoup de PME, le logiciel s’arrête à la porte de l’atelier. Devis, commande et planning sont dans les systèmes IT. Les machines et les opérateurs de l’atelier (OT) travaillent à part, avec du papier, des clés USB et de la ressaisie entre les deux.\n\nNous faisons le lien. Une commande validée devient automatiquement un ordre de fabrication avec les bons fichiers pour votre machine CNC, votre scie ou votre imprimante. En retour, l’état de l’atelier remonte au bureau : ce qui est en production, ce qui est terminé et où cela bloque.",
    otCards: [
      { label: "IT → OT", title: "De la commande à la machine", text: "Fichiers de production, plans et nomenclatures arrivent directement à l’atelier, sans ressaisie et toujours dans la bonne version." },
      { label: "OT → IT", title: "De la machine au planning", text: "L’état et l’avancement reviennent automatiquement. Le planning et l’information client correspondent ainsi à la réalité." },
      { label: "Connexions", title: "Vos machines restent", text: "Nous nous connectons via ce que vos machines prennent en charge, comme OPC UA, MQTT, l’échange de fichiers ou le logiciel du fabricant." },
    ],
    finalTitle: 'Parlons de votre projet logiciel.',
    finalText:
      'Dites-nous quels processus vous voulez digitaliser. Nous examinons comment un logiciel sur mesure et l’AI peuvent renforcer votre entreprise.',
    finalCta: 'Parler de votre projet',
    finalSecondary: 'Découvrir nos configurateurs 3D',
  },
  es: {
    metaTitle: 'Encargar software empresarial a medida',
    metaDescription:
      'Software empresarial a medida para pymes, desarrollado AI-first: de presupuestos y preparación del trabajo a producción y planificación.',
    serviceName: 'Software empresarial AI-first',
    serviceType: 'Software empresarial a medida',
    heroHeadline: 'Su propio software empresarial,\na medida de sus procesos.',
    heroSub: 'Desarrollamos su software con la AI como motor y lo mejor de todo: usted es el propietario. Si lo desea, seguimos siendo su socio de servicio para el mantenimiento y las ampliaciones. Nuestros expertos conocen tanto la industria como la tecnología.',
    heroCta: 'Hable de su proyecto de software',
    heroImageAlt: 'Ejemplo de software empresarial a medida: panel de registro de horas',
    introTitle: '¿Qué es el software empresarial modular?',
    introImageAlt: 'Módulos de software conectados entre sí mediante una capa de AI',
    introText:
      'El software empresarial modular se construye en torno a sus procesos. Desarrollamos módulos inteligentes a medida para todos los procesos de negocio.\n\nPuede empezar con 1 módulo y ampliar cuando su empresa esté preparada. Una capa inteligente de AI conecta los módulos, coordina los procesos y automatiza el trabajo repetitivo.',
    diffTitle: 'Lo que nos diferencia.',
    diffCards: [
      { n: '01', title: 'Usted es el propietario', text: 'El software que desarrollamos para usted es suyo, con todo el código fuente. Siempre puede continuar, con nosotros o con otro desarrollador.' },
      { n: '02', title: 'A su ritmo', text: 'Solo digitalizamos los flujos que necesita ahora y ampliamos cuando su empresa esté preparada. Así controla los costes mientras su software crece con sus procesos.' },
      { n: '03', title: 'Más rápido con AI', text: 'Usamos AI durante todo el proceso de desarrollo. Así obtiene software a medida más rápido y a un coste asequible.' },
    ],
    aiTitle: 'Su socio de servicio,\ntambién después de la entrega.',
    aiText: 'Queremos que las pymes sean propietarias de su software. Para eso hace falta un socio que conozca sus procesos y esté ahí cuando lo necesite. Con la AI, ese desarrollo a medida sigue al alcance de una pyme.',
    aiOldLabel: 'Alquilar un paquete de software',
    aiOld: ['Paga por usuario y no construye nada propio', 'Usted se adapta al paquete', 'Si lo deja, pierde el sistema'],
    aiNewLabel: 'Su propio software con semanu',
    aiNew: ['Usted es el propietario, con el código fuente', 'Un coste único por módulo, sin licencia por usuario', 'Un solo contacto que conoce su taller'],
    modTitle: 'Empiece en pequeño.',
    modText:
      'No hace falta digitalizar toda su organización de golpe. Empezamos donde está el mayor valor añadido y seguimos construyendo cuando su empresa esté preparada.',
    modSteps: [
      { n: '01', title: 'Primer módulo' },
      { n: '02', title: 'Conectar procesos' },
      { n: '03', title: 'Ampliar funciones' },
      { n: '04', title: 'Automatización con AI' },
    ],
    confTitle: 'Del configurador 3D a una plataforma empresarial completa.',
    confText:
      'Nuestros configuradores 3D pueden ser el punto de partida de un proceso empresarial integrado. De la configuración del producto y el presupuesto a la preparación del trabajo, la producción y la entrega. Con módulos adicionales, el configurador se convierte en un eslabón central de su empresa.',
    confCta: 'Descubra nuestros configuradores 3D',
    otTitle: "De la oficina al taller.\nIT y OT conectados.",
    otText:
      "En muchas pymes el software se detiene en la puerta del taller. Presupuesto, pedido y planificación están en los sistemas IT. Las máquinas y los operarios del taller (OT) trabajan por separado, con papel, memorias USB y datos que se vuelven a teclear.\n\nNosotros tendemos ese puente. Un pedido aprobado se convierte automáticamente en una orden de fabricación con los archivos correctos para su máquina CNC, su sierra o su impresora. A la inversa, el estado del taller vuelve a la oficina: qué está en producción, qué está terminado y dónde se ha detenido.",
    otCards: [
      { label: "IT → OT", title: "Del pedido a la máquina", text: "Archivos de producción, planos y listas de materiales llegan directamente al taller, sin volver a teclear y siempre en la versión correcta." },
      { label: "OT → IT", title: "De la máquina a la planificación", text: "El estado y el avance vuelven solos. Así la planificación y la información al cliente coinciden con lo que de verdad ocurre." },
      { label: "Integraciones", title: "Sus máquinas se quedan", text: "Nos conectamos a través de lo que admiten sus máquinas, como OPC UA, MQTT, intercambio de archivos o el software del fabricante." },
    ],
    finalTitle: 'Hablemos de su proyecto de software.',
    finalText:
      'Cuéntenos qué procesos quiere digitalizar. Estudiaremos cómo el software a medida y la AI pueden reforzar su empresa.',
    finalCta: 'Hable de su proyecto',
    finalSecondary: 'Descubra nuestros configuradores 3D',
  },
};

export function getBusinessSoftware(locale: string): BusinessSoftwareCopy {
  return BUSINESS_SOFTWARE[(locale in BUSINESS_SOFTWARE ? locale : 'en') as ServicesLocale];
}
