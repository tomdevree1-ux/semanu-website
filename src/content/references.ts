// Content for the Referenzen page: extended business cases instead of a
// classic portfolio. Per case we tell one story in four steps (what the
// company does, where it got stuck, how semanu helped, the result) plus a real
// client quote where we have one. Kept as a typed module per locale, so the long copy stays readable and the message files stay
// lean. Honest descriptions only: no invented metrics, rankings or quotes.

export type RefStatus = 'live' | 'dev';

export type RefQuote = { text: string; author: string; role: string };

export type RefCase = {
  name: string;
  /** Shown instead of the name, which is the key of the images and the order. */
  title?: string;
  tag: string;
  status: RefStatus;
  href?: string;
  /** What the company does (context before the problem). */
  company: string;
  /** Where they got stuck. */
  challenge: string;
  /** How semanu helped. */
  solution: string;
  /** What changed for them (the trust maker). */
  result: string;
  /** Card text on the references overview (3 to 6 sentences); falls back to the first sentence of result. */
  summary?: string;
  /** Real client quote, only where one exists. */
  quote?: RefQuote;
};

export type RefStat = { n: string; l: string };

export type RefContent = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  stats: RefStat[];
  statusLive: string;
  statusDev: string;
  visit: string;
  companyLabel: string;
  challengeLabel: string;
  solutionLabel: string;
  resultLabel: string;
  cases: RefCase[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export type RefLocale = 'de' | 'fr' | 'en' | 'es' | 'nl';

export const REFERENCES: Record<RefLocale, RefContent> = {
  de: {
    title: 'Referenzen: echte Business Cases',
    description:
      'Echte Fälle statt Portfolio: was das Unternehmen macht, wo es hakte und wie semanu half. Mit Poortland und einem Kiosk mit 3D-Konfigurator.',
    eyebrow: 'Referenzen',
    h1: 'Wie wir Hersteller vorangebracht haben',
    stats: [
      { n: '4', l: 'Fälle im Detail' },
      { n: 'CH', l: 'Hosting und Support' },
      { n: '1', l: 'Fester Ansprechpartner' },
    ],
    intro:
      'Kein klassisches Portfolio, sondern ausführliche Business Cases: was das Unternehmen macht, wo es hakte und wie semanu geholfen hat. Ehrlich beschrieben und mit Ergebnis.',
    statusLive: 'Live',
    statusDev: 'In Entwicklung',
    visit: 'Zur Website',
    companyLabel: 'Das Unternehmen',
    challengeLabel: 'Die Herausforderung',
    solutionLabel: 'Die Lösung',
    resultLabel: 'Das Ergebnis',
    cases: [
      {
        name: 'semanu interactieve kiosk',
        title: 'Interaktiver Kiosk von semanu',
        tag: '3D-Konfigurator',
        summary:
          "Ein Showcase von semanu: ein interaktiver Kiosk mit einem 3D-Schrankkonfigurator für Showrooms. Besucher wählen Maße, Einteilung, Materialien und Oberflächen selbst und sehen ihren Schrank sofort in 3D. Der Preis passt sich bei jeder Wahl an. So beginnt das Verkaufsgespräch mit einem konkreten Entwurf statt mit einer vagen Frage. Derselbe 3D-Konfigurator läuft auch online auf der Website.",
        status: 'live',
        company:
          'semanu baut interaktive 3D-Konfiguratoren und Kioske, mit denen Kunden ein Produkt selbst zusammenstellen.',
        challenge:
          'Maßgefertigte Produkte brauchen viel Abstimmung und manuelle Angebote, bevor ein Kunde entscheidet.',
        solution:
          'Ein interaktiver Kiosk, an dem Besucher Raum, Einteilung und Ausführung wählen, alles live in 3D sehen und sofort den Preis erhalten.',
        result:
          'Kunden stellen ihr Produkt an einem interaktiven Kiosk selbst zusammen, live in 3D und sofort mit dem richtigen Preis.',
      },
      {
        name: 'Geert en Henk',
        href: '/references/geert-en-henk',
        tag: '3D-Konfigurator',
        summary: 'semanu entwickelte einen 3D-Konfigurator, in dem Kunden ihren Außenstall für Pferde zusammenstellen. Preis, MwSt. und Transport stehen sofort fest, danach folgen Angebot, technische Zeichnung und Stückliste.',
        status: 'dev',
        company: 'Geert en Henk baut Außenställe für Pferde in Mill in den Niederlanden.',
        challenge: 'Jeder Stall ist anders, deshalb sind Preis, Zeichnung und Stückliste jedes Mal neu.',
        solution: 'Der Kunde stellt seinen Stall in fünf Schritten in 3D zusammen und fordert ein Angebot an oder bestellt.',
        result: 'Angebot, technische Zeichnung und Stückliste kommen aus demselben 3D-Modell.',
      },
      {
        name: 'Poortland',
        href: '/references/poortland',
        tag: 'Individuelles ERP',
        summary:
          'Poortland arbeitete mit einem Altsystem, losen Tabellen und eigener Software für die Preisberechnung. semanu entwickelte eine Plattform für Büro, Werkstatt und Baustelle: von Anfrage, Preis und Angebot bis zu Planung, Montage und Rechnung.',
        status: 'live',
        company:
          'Poortland entwirft, fertigt und montiert architektonische Tore und Überdachungen für Wohnhäuser, bei denen Ausstrahlung, Sicherheit und Verarbeitung zusammenkommen.',
        challenge:
          'Anfragen kamen über mehrere Kanäle gleichzeitig (Social, Kontaktformular, Email und Telefon), sodass ein Lead leicht verloren ging. Die Website liess sich intern kaum aktualisieren und brachte nicht durchgehend die richtigen Besucher.',
        solution:
          'semanu baute eine vollständige Website mit CMS-Modul, damit das Team Fotos und Inhalte selbst pflegt. Ein integriertes Angebotstool lässt Besucher ein passendes Angebot anfragen und die Website läuft in vier Sprachen mit hreflang. semanu betreut die Google Ads und eine Sichtbarkeitsschleife hält SEO und GEO jeden Monat im Blick. Ein integriertes CRM-Modul erfasst jeden Lead aus vier Kanälen (Meta mit Instagram und Facebook, dem Kontaktformular, Email und Telefon) und begleitet ihn vom ersten Kontakt bis zum unterschriebenen Angebot.',
        result:
          'Vom ersten Kundenkontakt bis zur Montage: Angebot, Produktion und Planung verbunden in einem digitalen Fluss. Poortland pflegt die eigene Website, bleibt in Suche und KI sichtbar und verfolgt jeden Lead an einem Ort, vom ersten Kontakt bis zum unterschriebenen Angebot.',
        quote: {
          text: 'semanu hat uns klar und persönlich durch den ganzen Prozess geführt. Wir fühlten uns eingebunden, ohne alles selbst managen zu müssen. Unsere Website wirkt jetzt professionell und vertrauenswürdig. Wir empfehlen semanu jedem Unternehmen, das eine moderne Website ohne Stress möchte.',
          author: 'Poortland',
          role: 'Tore und Überdachungen',
        },
      },
      {
        name: 'SEMANU',
        tag: 'Plattform',
        status: 'live',
        href: 'https://semanu.be',
        company:
          'SEMANU ist ein Beratungsunternehmen für Business Analyse und führt mehrere Mandate gleichzeitig. Jedes Mandat bringt Angebote, NDAs, Projektdokumente und Rechnungen mit sich.',
        challenge:
          'Der ganze Ablauf lief über einzelne Tools und lange Email Verläufe: Leads qualifizieren, Angebote senden und freigeben lassen, NDAs signieren, fakturieren und Dokumente teilen. Das kostete Zeit und machte Mandate schwer nachvollziehbar.',
        solution:
          'semanu baute eine Plattform aus einem Guss: eine öffentliche Website in vier Sprachen mit Readiness Checks und Lead Magnets, ein Ops Dashboard für SEMANU und ein Kundenportal. Angebote, NDAs und Rechnungen laufen durchgehend über die Plattform.',
        result:
          'Eine Person führt heute Dutzende Mandate ohne administrativen Aufwand. Leads qualifizieren sich selbst, Kunden geben Angebote im Portal frei und signieren NDAs online und jedes Dokument bleibt in einer nachvollziehbaren Spur.',
      },
      {
        name: '3D Configurator',
        tag: 'Webshop',
        status: 'live',
        company:
          'Ein Hersteller fertigt Aluminiumplatten auf Maß. Jede Platte ist anders: Abmessungen, Kantenbearbeitung, Oberfläche und Aussparungen.',
        challenge:
          'Jede Anfrage musste von Hand berechnet und angeboten werden. Das band Fachleute an repetitive Kalkulationen, verzögerte Antworten und begrenzte, wie viele Anfragen das Team bewältigen konnte.',
        solution:
          'semanu baute einen 3D-Konfigurator als Webshop. Kunden stellen ihre Platte selbst zusammen, sehen das Ergebnis live in 3D, erhalten sofort einen Preis und bestellen direkt online.',
        result:
          'Kunden bestellen rund um die Uhr selbst und das manuelle Offerieren entfällt. Ein komplexes Produkt ist in wenigen Klicks bestellbar und das Team hat den Rücken frei für die Fertigung.',
      },
    ],
    ctaTitle: 'Wird Ihr Fall der nächste?',
    ctaText:
      'Erzählen Sie uns kurz, wo es bei Ihnen hakt. Wir melden uns persönlich mit einer ehrlichen Einschätzung.',
    ctaButton: 'Kontakt aufnehmen',
  },

  fr: {
    title: 'Références : des business cases réels',
    description:
      'Des cas réels plutôt qu’un portfolio : ce que fait l’entreprise, où ça coinçait et comment semanu a aidé. Avec Poortland et une borne 3D.',
    eyebrow: 'Références',
    h1: 'Comment nous avons fait avancer des fabricants',
    stats: [
      { n: '4', l: 'Cas en détail' },
      { n: 'CH', l: 'Hébergement et support' },
      { n: '1', l: 'Interlocuteur fixe' },
    ],
    intro:
      'Pas un portfolio classique mais des business cases détaillés : ce que fait l’entreprise, où ça coinçait et comment semanu a aidé. Décrits honnêtement et avec le résultat.',
    statusLive: 'En ligne',
    statusDev: 'En développement',
    visit: 'Voir le site',
    companyLabel: 'L’entreprise',
    challengeLabel: 'Le défi',
    solutionLabel: 'La solution',
    resultLabel: 'Le résultat',
    cases: [
      {
        name: 'semanu interactieve kiosk',
        title: 'Borne interactive de semanu',
        tag: 'Configurateur 3D',
        summary:
          "Une vitrine de semanu : une borne interactive avec un configurateur 3D d’armoires pour les showrooms. Les visiteurs choisissent eux-mêmes dimensions, aménagement, matériaux et finitions et voient leur armoire en 3D immédiatement. Le prix s’adapte à chaque choix. La discussion commerciale démarre ainsi sur un projet concret plutôt que sur une question vague. Le même configurateur 3D fonctionne aussi en ligne, sur le site web.",
        status: 'live',
        company:
          'semanu crée des configurateurs 3D interactifs et des bornes avec lesquels les clients composent eux-mêmes un produit.',
        challenge:
          'Les produits sur mesure demandent beaucoup d’échanges et de devis manuels avant qu’un client se décide.',
        solution:
          'Une borne interactive où les visiteurs choisissent l’espace, l’aménagement et la finition, voient le tout en direct en 3D et obtiennent aussitôt le prix.',
        result:
          'Les clients composent eux-mêmes leur produit sur une borne interactive, en 3D et en direct, avec le bon prix immédiatement.',
      },
      {
        name: 'Geert en Henk',
        href: '/references/geert-en-henk',
        tag: 'Configurateur 3D',
        summary: 'semanu a créé un configurateur 3D dans lequel les clients composent leur écurie extérieure. Le prix, la TVA et le transport sont connus aussitôt, puis suivent le devis, le dessin technique et la nomenclature.',
        status: 'dev',
        company: 'Geert en Henk fabrique des boxes extérieurs pour chevaux à Mill, aux Pays-Bas.',
        challenge: 'Chaque écurie est différente : le prix, le dessin et la nomenclature sont à refaire à chaque fois.',
        solution: 'Le client compose son écurie en 3D en cinq étapes et demande un devis ou commande.',
        result: 'Devis, dessin technique et nomenclature viennent du même modèle 3D.',
      },
      {
        name: 'Poortland',
        href: '/references/poortland',
        tag: 'ERP sur mesure',
        summary:
          'Poortland travaillait avec un ancien système, des tableurs épars et un logiciel séparé pour le calcul des prix. semanu a créé une seule plateforme pour le bureau, l’atelier et le chantier : de la demande, du prix et du devis au planning, à la pose et à la facture.',
        status: 'live',
        company:
          'Poortland conçoit, fabrique et pose des portails et des couvertures architecturaux pour des habitations où allure, sécurité et finition se rejoignent.',
        challenge:
          'Les demandes arrivaient par plusieurs canaux à la fois (réseaux sociaux, formulaire de contact, e-mail et téléphone), si bien qu’un lead se perdait facilement. Le site était difficile à mettre à jour en interne et n’attirait pas toujours les bons visiteurs.',
        solution:
          'semanu a construit pour Poortland un site complet avec un module CMS, pour que l’équipe mette à jour ses photos et son contenu quand elle le souhaite. Un outil de devis intégré permet aux visiteurs de demander une offre sur mesure et le site tourne en quatre langues avec hreflang. semanu gère les Google Ads et une boucle de visibilité surveille le SEO et le GEO chaque mois. Un module CRM intégré capte chaque lead depuis quatre canaux (Meta avec Instagram et Facebook, le formulaire de contact, e-mail et téléphone) et le suit du premier contact jusqu’au devis signé.',
        result:
          'Du premier contact client à la pose : devis, production et planning reliés dans un seul flux digital. Poortland met à jour son propre site, reste visible dans la recherche et l’IA et suit chaque lead à un seul endroit, du premier message au devis signé.',
        quote: {
          text: 'semanu nous a guidés de façon claire et personnelle tout au long du projet. Nous nous sommes sentis impliqués sans devoir tout gérer seuls. Notre site paraît maintenant professionnel et digne de confiance. Nous recommandons semanu à toute entreprise qui veut un site moderne sans stress.',
          author: 'Poortland',
          role: 'Portails et couvertures',
        },
      },
      {
        name: 'SEMANU',
        tag: 'Plateforme',
        status: 'live',
        href: 'https://semanu.be',
        company:
          'SEMANU est un cabinet de conseil en business analyse qui mène plusieurs mandats en parallèle. Chaque mandat apporte des offres, des NDA, des documents de projet et des factures.',
        challenge:
          'Tout le processus passait par des outils séparés et de longs fils d’e-mail : qualifier les leads, envoyer et faire valider les offres, signer les NDA, facturer et partager les documents. Cela coûtait du temps et rendait les mandats difficiles à suivre.',
        solution:
          'semanu a construit une plateforme d’un seul tenant : un site public en quatre langues avec Readiness Checks et lead magnets, un tableau de bord ops pour SEMANU et un portail client. Offres, NDA et factures circulent de bout en bout via la plateforme.',
        result:
          'Une seule personne gère aujourd’hui des dizaines de mandats sans charge administrative. Les leads se qualifient seuls, les clients valident les offres et signent les NDA dans le portail et chaque document reste dans une trace vérifiable.',
      },
      {
        name: '3D Configurator',
        tag: 'Boutique en ligne',
        status: 'live',
        company:
          'Un fabricant produit des plaques en aluminium sur mesure. Chaque plaque est différente : dimensions, traitement des bords, finition et découpes.',
        challenge:
          'Chaque demande devait être calculée et chiffrée à la main. Cela occupait des spécialistes avec des calculs répétitifs, retardait les réponses et limitait le nombre de demandes traitées.',
        solution:
          'semanu a construit un configurateur 3D comme boutique en ligne. Le client compose sa plaque, voit le résultat en direct en 3D, obtient un prix immédiat et commande en ligne.',
        result:
          'Les clients commandent seuls à toute heure et le devis manuel disparaît. Un produit complexe se commande en quelques clics et l’équipe se concentre sur la production.',
      },
    ],
    ctaTitle: 'Et si votre cas était le prochain ?',
    ctaText:
      'Dites-nous en quelques mots où ça coince chez vous. Nous revenons vers vous personnellement avec un avis honnête.',
    ctaButton: 'Nous contacter',
  },

  en: {
    title: 'Client stories: real business cases',
    description:
      'Real cases instead of a portfolio: what the company does, where it got stuck and how semanu helped. With Poortland and a 3D configurator kiosk.',
    eyebrow: 'Client stories',
    h1: 'How we helped manufacturers move forward',
    stats: [
      { n: '4', l: 'Cases in detail' },
      { n: 'CH', l: 'Hosting and support' },
      { n: '1', l: 'Fixed contact person' },
    ],
    intro:
      'Not a classic portfolio but detailed business cases: what the company does, where it got stuck and how semanu helped. Described honestly and with the result.',
    statusLive: 'Live',
    statusDev: 'In development',
    visit: 'Visit the site',
    companyLabel: 'The company',
    challengeLabel: 'The challenge',
    solutionLabel: 'The solution',
    resultLabel: 'The result',
    cases: [
      {
        name: 'semanu interactieve kiosk',
        title: 'semanu interactive kiosk',
        tag: '3D configurator',
        summary:
          "A semanu showcase: an interactive kiosk with a 3D cabinet configurator for showrooms. Visitors choose dimensions, layout, materials and finish themselves and see their cabinet in 3D right away. The price updates with every choice. The sales conversation starts from a concrete design instead of a vague question. The same 3D configurator also runs online on the website.",
        status: 'live',
        company:
          'semanu builds interactive 3D configurators and kiosks that let customers put a product together themselves.',
        challenge:
          'Custom products take a lot of back and forth and manual quotes before a customer decides.',
        solution:
          'An interactive kiosk where visitors choose the space, layout and finish, see it live in 3D and get the price right away.',
        result:
          'Customers configure their own product on an interactive kiosk, live in 3D and with the right price straight away.',
      },
      {
        name: 'Geert en Henk',
        href: '/references/geert-en-henk',
        tag: '3D configurator',
        summary: 'semanu built a 3D configurator in which customers put together their outdoor stable. Price, VAT and transport are known at once, followed by the quote, the technical drawing and the parts list.',
        status: 'dev',
        company: 'Geert en Henk makes outdoor stables for horses in Mill, the Netherlands.',
        challenge: 'Every stable is different, so the price, the drawing and the parts list are new every time.',
        solution: 'The customer puts together the stable in 3D in five steps and asks for a quote or orders.',
        result: 'Quote, technical drawing and parts list come from the same 3D model.',
      },
      {
        name: 'Poortland',
        href: '/references/poortland',
        tag: 'Custom ERP',
        summary:
          'Poortland worked with a legacy system, loose spreadsheets and separate software for price calculation. semanu built one platform for office, workshop and site: from enquiry, price and quote to planning, installation and invoice.',
        status: 'live',
        company:
          'Poortland designs, builds and installs architectural gates and canopies for homes where looks, security and finish come together.',
        challenge:
          'Enquiries came in through several channels at once (social, the contact form, email and phone), so a lead was easy to lose. The website was hard to update in-house and did not consistently attract the right visitors.',
        solution:
          'semanu built Poortland a full website with a CMS module, so the team updates its own photos and content whenever it wants. A built-in quote tool lets visitors request a tailored offer and the site runs in four languages with hreflang. semanu manages the Google Ads and a visibility loop keeps SEO and GEO monitored every month. A built-in CRM module captures every lead from four channels (Meta with Instagram and Facebook, the contact form, email and phone) and follows each one from first contact to a signed quote.',
        result:
          'From first customer contact to installation: quote, production and planning connected in one digital flow. Poortland updates its own site, stays visible in search and AI and follows up every lead in one place, from the first message to a signed offer.',
        quote: {
          text: 'semanu guided us clearly and personally through the whole process. We felt involved without having to manage everything ourselves. Our website now looks professional and trustworthy. We would recommend semanu to any business that wants a modern site without the stress.',
          author: 'Poortland',
          role: 'Architectural gates',
        },
      },
      {
        name: 'SEMANU',
        tag: 'Platform',
        status: 'live',
        href: 'https://semanu.be',
        company:
          'SEMANU is a business analysis consultancy that runs several engagements in parallel. Every engagement brings quotes, NDAs, project documents and invoices.',
        challenge:
          'The whole process ran through separate tools and long email threads: qualifying leads, sending and validating quotes, signing NDAs, invoicing and sharing documents. That cost time and made engagements hard to track.',
        solution:
          'semanu built one connected platform: a public site in four languages with readiness checks and lead magnets, an ops dashboard for SEMANU and a client portal. Quotes, NDAs and invoices flow end to end through the platform.',
        result:
          'One person now runs dozens of engagements without admin overhead. Leads self qualify, clients validate quotes and sign NDAs in the portal and every document stays in one auditable trail.',
      },
      {
        name: '3D Configurator',
        tag: 'Webshop',
        status: 'live',
        company:
          'A manufacturer produces made-to-measure aluminium plates. Every plate is different: dimensions, edge processing, finish and cutouts.',
        challenge:
          'Every request had to be calculated and quoted by hand. That tied specialists to repetitive calculations, slowed down replies and capped how many requests the team could handle.',
        solution:
          'semanu built a 3D configurator as a webshop. Customers compose their plate, see the result live in 3D, get an instant price and order online.',
        result:
          'Customers order independently around the clock and manual quoting disappears. A complex product becomes orderable in a few clicks and the team can focus on production.',
      },
    ],
    ctaTitle: 'Will your case be the next?',
    ctaText:
      'Tell us briefly where things get stuck for you. We get back to you personally with an honest assessment.',
    ctaButton: 'Get in touch',
  },

  es: {
    title: 'Referencias: casos de negocio reales',
    description:
      'Casos reales en lugar de un portfolio: qué hace la empresa, dónde se atascaba y cómo ayudó semanu. Con Poortland y un quiosco con configurador 3D.',
    eyebrow: 'Referencias',
    h1: 'Cómo ayudamos a los fabricantes a avanzar',
    stats: [
      { n: '4', l: 'Casos en detalle' },
      { n: 'CH', l: 'Hosting y soporte' },
      { n: '1', l: 'Persona de contacto fija' },
    ],
    intro:
      'No es un portfolio clásico sino casos de negocio detallados: qué hace la empresa, dónde se atascaba y cómo ayudó semanu. Descritos con honestidad e incluyendo el resultado.',
    statusLive: 'En vivo',
    statusDev: 'En desarrollo',
    visit: 'Visitar el sitio',
    companyLabel: 'La empresa',
    challengeLabel: 'El reto',
    solutionLabel: 'La solución',
    resultLabel: 'El resultado',
    cases: [
      {
        name: 'semanu interactieve kiosk',
        title: 'Quiosco interactivo de semanu',
        tag: 'Configurador 3D',
        summary:
          "Un escaparate propio de semanu: un quiosco interactivo con un configurador 3D de armarios para showrooms. Los visitantes eligen ellos mismos medidas, distribución, materiales y acabados y ven su armario en 3D al instante. El precio se ajusta con cada elección. Así la conversación de venta empieza con un diseño concreto en lugar de una pregunta vaga. El mismo configurador 3D también funciona en línea, en la web.",
        status: 'live',
        company:
          'semanu crea configuradores 3D interactivos y quioscos con los que los clientes componen un producto ellos mismos.',
        challenge:
          'Los productos a medida exigen mucha consulta y presupuestos manuales antes de que un cliente decida.',
        solution:
          'Un quiosco interactivo en el que los visitantes eligen espacio, distribución y acabado, lo ven en directo en 3D y obtienen el precio al instante.',
        result:
          'Los clientes configuran ellos mismos su producto en un quiosco interactivo, en 3D y en directo, con el precio correcto al instante.',
      },
      {
        name: 'Geert en Henk',
        href: '/references/geert-en-henk',
        tag: 'Configurador 3D',
        summary: 'semanu creó un configurador 3D en el que los clientes componen su cuadra exterior. Precio, IVA y transporte se conocen al momento y después llegan el presupuesto, el plano técnico y la lista de piezas.',
        status: 'dev',
        company: 'Geert en Henk fabrica cuadras exteriores para caballos en Mill, Países Bajos.',
        challenge: 'Cada cuadra es distinta, así que el precio, el plano y la lista de piezas son nuevos cada vez.',
        solution: 'El cliente compone su cuadra en 3D en cinco pasos y pide un presupuesto o compra.',
        result: 'Presupuesto, plano técnico y lista de piezas salen del mismo modelo 3D.',
      },
      {
        name: 'Poortland',
        href: '/references/poortland',
        tag: 'ERP a medida',
        summary:
          'Poortland trabajaba con un sistema heredado, hojas de cálculo sueltas y un software aparte para el cálculo de precios. semanu creó una sola plataforma para oficina, taller y obra: desde la solicitud, el precio y el presupuesto hasta la planificación, la instalación y la factura.',
        status: 'live',
        company:
          'Poortland diseña, fabrica e instala portones y cubiertas arquitectónicas para viviendas donde estética, seguridad y acabado se encuentran.',
        challenge:
          'Las consultas llegaban por varios canales a la vez (redes sociales, el formulario de contacto, email y teléfono), de modo que un lead se perdía con facilidad. El sitio era difícil de actualizar internamente y no siempre atraía a los visitantes adecuados.',
        solution:
          'semanu construyó para Poortland un sitio completo con un módulo CMS, para que el equipo actualice sus fotos y su contenido cuando quiera. Una herramienta de presupuestos integrada permite a los visitantes pedir una oferta a medida y el sitio funciona en cuatro idiomas con hreflang. semanu gestiona los Google Ads y un bucle de visibilidad supervisa el SEO y el GEO cada mes. Un módulo CRM integrado capta cada lead desde cuatro canales (Meta con Instagram y Facebook, el formulario de contacto, email y teléfono) y lo acompaña desde el primer contacto hasta el presupuesto firmado.',
        result:
          'Del primer contacto con el cliente hasta la instalación: presupuesto, producción y planificación conectados en un solo flujo digital. Poortland actualiza su propio sitio, sigue visible en la búsqueda y la IA y hace seguimiento de cada lead en un solo lugar, del primer mensaje a la oferta firmada.',
        quote: {
          text: 'semanu nos guió de forma clara y personal durante todo el proceso. Nos sentimos implicados sin tener que gestionarlo todo nosotros mismos. Nuestro sitio web ahora parece profesional y fiable. Recomendamos semanu a cualquier empresa que quiera un sitio moderno sin estrés.',
          author: 'Poortland',
          role: 'Portones y cubiertas',
        },
      },
      {
        name: 'SEMANU',
        tag: 'Plataforma',
        status: 'live',
        href: 'https://semanu.be',
        company:
          'SEMANU es una consultora de análisis de negocio que gestiona varios mandatos en paralelo. Cada mandato trae ofertas, acuerdos de confidencialidad, documentos de proyecto y facturas.',
        challenge:
          'Todo el proceso pasaba por herramientas sueltas y largos hilos de email: cualificar leads, enviar ofertas y conseguir su aprobación, firmar acuerdos de confidencialidad, facturar y compartir documentos. Eso costaba tiempo y hacía los mandatos difíciles de seguir.',
        solution:
          'semanu construyó una plataforma de una sola pieza: un sitio público en cuatro idiomas con readiness checks y lead magnets, un panel de operaciones para SEMANU y un portal de cliente. Ofertas, acuerdos de confidencialidad y facturas circulan de principio a fin por la plataforma.',
        result:
          'Hoy una sola persona gestiona decenas de mandatos sin carga administrativa. Los leads se cualifican solos, los clientes aprueban las ofertas en el portal y firman los acuerdos de confidencialidad en línea y cada documento queda en un rastro verificable.',
      },
      {
        name: '3D Configurator',
        tag: 'Tienda online',
        status: 'live',
        company:
          'Un fabricante produce placas de aluminio a medida. Cada placa es diferente: dimensiones, tratamiento de bordes, acabado y recortes.',
        challenge:
          'Cada solicitud debía calcularse y presupuestarse a mano. Eso ataba a los especialistas a cálculos repetitivos, retrasaba las respuestas y limitaba cuántas solicitudes podía atender el equipo.',
        solution:
          'semanu construyó un configurador 3D como tienda online. El cliente compone su placa, ve el resultado en vivo en 3D, obtiene un precio al instante y pide directamente en línea.',
        result:
          'Los clientes piden solos a cualquier hora y el presupuesto manual desaparece. Un producto complejo se pide en unos pocos clics y el equipo tiene las manos libres para la producción.',
      },
    ],
    ctaTitle: '¿Será su caso el próximo?',
    ctaText:
      'Cuéntenos brevemente dónde se atasca en su empresa. Le respondemos personalmente con una valoración honesta.',
    ctaButton: 'Ponerse en contacto',
  },

  nl: {
    title: 'Referenties: echte business cases',
    description:
      'Echte cases in plaats van een portfolio: wat het bedrijf doet, waar het vastliep en hoe semanu hielp. Met Poortland en een kiosk met 3D-configurator.',
    eyebrow: 'Referenties',
    h1: 'Hoe we maakbedrijven vooruithielpen',
    stats: [
      { n: '4', l: 'Cases in detail' },
      { n: 'CH', l: 'Hosting en support' },
      { n: '1', l: 'Vast aanspreekpunt' },
    ],
    intro:
      'Concrete business cases over wat het bedrijf deed, waar het vastliep en hoe semanu hielp. Eerlijk beschreven met het resultaat.',
    statusLive: 'Live',
    statusDev: 'In ontwikkeling',
    visit: 'Naar de website',
    companyLabel: 'Het bedrijf',
    challengeLabel: 'De uitdaging',
    solutionLabel: 'De oplossing',
    resultLabel: 'Het resultaat',
    cases: [
      {
        name: 'semanu interactieve kiosk',
        tag: '3D-configurator',
        summary:
          "Een eigen showcase van semanu: een interactieve kiosk met een 3D-kastconfigurator voor showrooms. Bezoekers kiezen zelf afmetingen, indeling, materialen en afwerking en zien hun kast meteen in 3D. De prijs past zich bij elke keuze aan. Zo start het verkoopgesprek met een concreet ontwerp in plaats van een vage vraag. Dezelfde 3D-configurator draait ook online, op de website.",
        status: 'live',
        company:
          'semanu bouwt interactieve 3D-configuratoren en kiosks waarmee klanten een product zelf samenstellen.',
        challenge:
          'Producten op maat vragen veel overleg en handmatige offertes voordat een klant beslist.',
        solution:
          'Een interactieve kiosk waarmee bezoekers ruimte, indeling en afwerking kiezen, live in 3D zien en meteen de prijs krijgen.',
        result:
          'Klanten stellen immersief hun producten zelf samen op een interactieve kiosk, live in 3D en met meteen de juiste prijs.',
      },
      {
        name: 'Geert en Henk',
        href: '/references/geert-en-henk',
        tag: '3D-configurator',
        summary: 'semanu bouwde een 3D-configurator waarin klanten hun buitenstal samenstellen. Prijs, btw en transport zijn meteen bekend, daarna volgen de offerte, de technische tekening en de stuklijst.',
        status: 'dev',
        company: 'Geert en Henk maakt buitenstallen voor paarden in Mill, Nederland.',
        challenge: 'Elke stal is anders, dus de prijs, de tekening en de stuklijst zijn telkens nieuw.',
        solution: 'De klant stelt zijn stal in vijf stappen samen in 3D en vraagt een offerte aan of bestelt.',
        result: 'Offerte, technische tekening en stuklijst komen uit hetzelfde 3D-model.',
      },
      {
        name: 'Poortland',
        href: '/references/poortland',
        tag: 'ERP op maat',
        summary:
          'Poortland werkte met een legacy systeem, losse spreadsheets en aparte software voor de prijsberekening. semanu bouwde één platform voor kantoor, atelier en werf: van aanvraag, prijs en offerte tot planning, plaatsing en factuur.',
        status: 'live',
        company:
          'Poortland ontwerpt, maakt en plaatst architecturale poorten en overkappingen voor woningen waar uitstraling, veiligheid en afwerking samenkomen.',
        challenge:
          'Aanvragen kwamen via meerdere kanalen tegelijk binnen (social, het contactformulier, email en telefoon), waardoor een lead makkelijk verloren ging. De website was moeilijk zelf aan te passen en trok niet altijd de juiste bezoekers.',
        solution:
          'semanu bouwde voor Poortland een volledige website met een CMS-module, zodat het team zelf foto\'s en content beheert wanneer het wil. Een ingebouwde offerte tool laat bezoekers een offerte op maat aanvragen en de site draait in vier talen met hreflang. semanu beheert de Google Ads en een Zichtbaarheidsloop houdt SEO en GEO elke maand in de gaten. Een ingebouwde CRM-module vangt elke lead uit vier kanalen (Meta met Instagram en Facebook, het contactformulier, email en telefoon) en volgt die van eerste contact tot getekende offerte.',
        result:
          'Van eerste klantcontact tot plaatsing: offerte, productie en planning verbonden in één digitale flow. Poortland past de eigen site aan, blijft zichtbaar in zoekmachines en AI en volgt elke lead op één plek op, van het eerste bericht tot een getekende offerte.',
        quote: {
          text: 'semanu heeft ons helder en persoonlijk door het hele proces geleid. We voelden ons betrokken zonder alles zelf te moeten beheren. Onze website oogt nu professioneel en betrouwbaar. We raden semanu aan elk bedrijf aan dat een moderne website zonder stress wil.',
          author: 'Poortland',
          role: 'Poorten en overkappingen',
        },
      },
      {
        name: 'SEMANU',
        tag: 'Platform',
        status: 'live',
        href: 'https://semanu.be',
        company:
          'SEMANU is een adviesbureau voor business analyse dat meerdere opdrachten tegelijk voert. Elke opdracht brengt offertes, geheimhoudingsovereenkomsten, projectdocumenten en facturen mee.',
        challenge:
          'Het hele proces liep via losse tools en lange emailketens: leads kwalificeren, offertes versturen en laten goedkeuren, geheimhoudingsovereenkomsten tekenen, factureren en documenten delen. Dat kostte tijd en maakte opdrachten moeilijk te volgen.',
        solution:
          'semanu bouwde een platform uit één stuk: een publieke website in vier talen met readiness checks en lead magnets, een ops dashboard voor SEMANU en een klantportaal. Offertes, geheimhoudingsovereenkomsten en facturen lopen van begin tot eind via het platform.',
        result:
          'Vandaag voert één persoon tientallen opdrachten zonder administratieve last. Leads kwalificeren zichzelf, klanten keuren offertes goed in het portaal en tekenen geheimhoudingsovereenkomsten online en elk document blijft in een controleerbaar spoor.',
      },
      {
        name: '3D Configurator',
        tag: 'Webshop',
        status: 'live',
        company:
          'Een fabrikant maakt aluminium platen op maat. Elke plaat is anders: afmetingen, randbewerking, afwerking en uitsparingen.',
        challenge:
          'Elke aanvraag moest met de hand berekend en geoffreerd worden. Dat bond specialisten aan repetitieve berekeningen, vertraagde antwoorden en beperkte hoeveel aanvragen het team aankon.',
        solution:
          'semanu bouwde een 3D-configurator als webshop. De klant stelt zijn plaat zelf samen, ziet het resultaat live in 3D, krijgt meteen een prijs en bestelt direct online.',
        result:
          'Klanten bestellen zelf op elk moment en het handmatig offreren verdwijnt. Een complex product is in enkele klikken te bestellen en het team houdt de handen vrij voor de productie.',
      },
    ],
    ctaTitle: 'Wordt uw case de volgende?',
    ctaText:
      'Vertel ons kort waar het bij u vastloopt. We komen persoonlijk bij u terug met een eerlijke inschatting.',
    ctaButton: 'Contact opnemen',
  },
};

/** Service tags per case, brand-neutral and shared across locales (keyed by case name). */
export const REF_SERVICES: Record<string, string[]> = {
  Poortland: ['Website', 'CMS', 'Google Ads', 'SEO and GEO', 'CRM', 'Quote tool'],
  SEMANU: ['Platform', 'Client Portal', 'CRM', 'Webdesign', 'Development'],
  '3D Configurator': ['Webshop', '3D', 'Development', 'SEO'],
};

/** A project view in the case grid: image path plus descriptive alt text. */
export type RefImage = { src: string; alt: string | Partial<Record<RefLocale, string>> };

/** Live project screenshots per case (served from /public/portfolio), keyed by case name. */
export const REF_IMAGES: Record<string, RefImage[]> = {
  'Geert en Henk': [{ src: '/portfolio/geert-en-henk-laptop-close.jpg', alt: { nl: 'Laptop op een houten werkbank in een paardenstal, met de 3D-configurator van Geert en Henk op het scherm', en: 'Laptop on a wooden workbench in a horse stable, showing the 3D configurator of Geert en Henk', de: 'Laptop auf einer Werkbank aus Holz in einem Pferdestall mit dem 3D-Konfigurator von Geert en Henk', fr: 'Ordinateur portable sur un établi en bois dans une écurie, avec le configurateur 3D de Geert en Henk', es: 'Portátil sobre un banco de madera en una cuadra, con el configurador 3D de Geert en Henk' } }],
  Poortland: [{ src: '/portfolio/poortland-mockup.jpg', alt: { nl: 'Poortland op tablet en smartphone: de website en het leadoverzicht in hun platform op maat', en: 'Poortland on tablet and phone: the website and the lead overview in their custom platform', de: 'Poortland auf Tablet und Smartphone: die Website und die Lead-Übersicht in ihrer maßgeschneiderten Plattform', fr: 'Poortland sur tablette et smartphone : le site web et la vue des leads dans leur plateforme sur mesure', es: 'Poortland en tableta y móvil: la web y el resumen de leads en su plataforma a medida' } }],
  'semanu interactieve kiosk': [{ src: '/portfolio/kastenconfigurator-kiosk.jpg', alt: { nl: 'Interactieve kiosk met een 3D-kastenconfigurator in een showroom', en: 'Interactive kiosk with a 3D wardrobe configurator in a showroom', de: 'Interaktiver Kiosk mit einem 3D-Schrankkonfigurator in einem Showroom', fr: 'Borne interactive avec un configurateur 3D d’armoires dans un showroom', es: 'Quiosco interactivo con un configurador 3D de armarios en un showroom' } }],
  SEMANU: [{ src: '/portfolio/semanu-website.jpg', alt: 'SEMANU public website, homepage with the business analysis pitch' }],
  '3D Configurator': [{ src: '/portfolio/configurator.jpg', alt: '3D configurator for made-to-measure aluminium plates' }],
};
