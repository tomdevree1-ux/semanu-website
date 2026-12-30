import type { CaseCopy, CaseStudy } from '../caseStudies';

// Facts from the project specification and the exported documents of 30 December 2026. The way of working
// before the configurator, results and a quote are left out until the client confirms them.
// The amounts and the bank details in the pictures are blurred on purpose (Tom, 30 December 2026).

// Combinations, counted with the product rules of the configurator (prijs.js, 30 December 2026): 4 models, 2 widths, 2 depths,
// 9 fronts, 7 rear walls, end walls and partitions, 9 colours, 3 roofs, gutter, Texas storage and side wall. One box 273,672, two
// boxes 153,425,664. Not counted: accessories, delivery and the 4.0 m size, which is not on sale yet.
const dir = '/references/geert-en-henk';
const docs = (names: [string, string, string], alts: [string, string, string]) => [
  { name: names[0], src: `${dir}/quote.jpg`, full: `${dir}/quote-full.webp`, wholePage: true, alt: alts[0] },
  { name: names[1], src: `${dir}/drawing.jpg`, full: `${dir}/drawing-full.webp`, alt: alts[1] },
  { name: names[2], src: `${dir}/parts-2.jpg`, alt: alts[2] },
];

const nl: CaseCopy = {
  metaTitle: 'Case Geert en Henk: 3D-configurator voor buitenstallen',
  metaDescription: 'Hoe klanten van Geert en Henk hun buitenstal samenstellen in 3D, met prijs, btw en transport, offerte, technische tekening en stuklijst.',
  h1: 'Een buitenstal op maat samenstellen in 3D',
  intro: 'Geert en Henk maakt buitenstallen voor paarden in Mill, Nederland. semanu bouwde een 3D-configurator waarin klanten hun eigen stal samenstellen en meteen de prijs zien, tot en met het transport.',
  imageAlt: 'Configurator van Geert en Henk met een buitenstal van vier boxen in 3D en de keuzes voor het aantal boxen, de diepte en de breedte',
  problemTitle: 'Geen twee stallen zijn gelijk',
  problemText: 'Een buitenstal is maatwerk, dus elke klant wil iets anders. Dat maakt de prijs, de tekening en de bestelling voor de productie telkens opnieuw werk.',
  problem: [
    { title: 'Veel keuzes per box', today: 'Elke box heeft een eigen voorwand, achterwand en tussenwand.', solution: 'De klant kiest per box en ziet elke keuze meteen in 3D.' },
    { title: 'De prijs is meer dan de stal', today: 'De btw verschilt per land en het transport hangt af van het adres.', solution: 'De configurator rekent btw, transport en montage zelf mee.' },
    { title: 'Een foto zegt te weinig', today: 'Een beeld van een andere stal toont niet hoe de eigen stal eruitziet.', solution: 'De klant zoomt en draait zijn eigen stal en kan het dak eraf halen om de indeling te plannen.' },
  ],
  factsTitle: 'De configurator in cijfers',
  facts: [
    { value: '4', label: 'modellen: schuilstal, lessenaarsdak, puntdak en Texas' },
    { value: '270.000+', label: 'unieke combinaties met één box, ruim 150 miljoen met twee boxen' },
    { value: '5', label: 'talen: Nederlands, Frans, Duits, Engels en Spaans' },
  ],
  flowTitle: 'Van eerste keuze tot productie',
  flowText: 'De klant stelt zijn stal stap voor stap samen. Daarna staan de documenten klaar voor hem en voor het team.',
  flow: ['Basis', 'Boxen', 'Afwerking', 'Opties', 'Offerte', 'Productie'],
  builtTitle: 'Wat we bouwden voor Geert en Henk',
  built: [
    { title: 'Elke box apart ingericht', text: 'Schuifdeur of draaideur, tralies of een dichte wand, een open stal of een opslagruimte. Combinaties die niet kunnen, biedt de configurator niet aan.', image: { src: `${dir}/boxes.jpg`, framed: true, alt: 'De stap Boxen met de keuze voor de voorwand, de bovendeur, de tussenwand en de achterwand van box 01' } },
    { title: 'Prijs op maat: inclusief transport en montage', text: 'Het transport telt per kilometer tot aan het adres, de montage per uur. De btw volgt het land. Zo krijgt elke klant een eerlijke en correcte prijs.' },
    { title: 'Offerte of meteen bestellen', text: 'De klant vraagt een offerte aan of bestelt en betaalt in de webshop. Een groot project krijgt een voorstel van het team.' },
    { title: 'Binnenkijken zonder dak', text: 'Met één klik gaat het dak eraf en ziet de klant de indeling. De planken tonen de echte kleur en houttekening.', image: { src: `${dir}/no-roof.jpg`, framed: true, alt: 'Buitenstal van vier boxen in 3D zonder dak, met zicht op de tussenwanden en de opslagruimte' } },
  ],
  documents: {
    title: 'Drie documenten bij elke aanvraag',
    text: 'Dit is een Texas met vier boxen van een verzonnen klant. Offerte, tekening en stuklijst komen uit hetzelfde model als het 3D-beeld. Bedragen en artikels hebben we onleesbaar gemaakt.',
    items: docs(['Offerte', 'Technische tekening', 'Stuklijst'], ['Offerte van Geert en Henk voor een Texas buitenstal met een regel en een foto per box, bedragen onleesbaar gemaakt', 'Technische tekening van een buitenstal van 12,2 meter met aanzichten, doorsnedes en 3D-beelden met en zonder dak', 'Stuklijst van een buitenstal met positie, aantal, artikelnummer, materiaal en gewicht']),
  },
  focus: { title: 'Getekend zoals hij gebouwd wordt', text: 'De modellen vertrekken van de CAD-onderdelen van de engineer van Geert en Henk. Wat de klant op zijn scherm ziet, bestaat uit dezelfde onderdelen als de stuklijst.', tags: ['Model', 'Aantal boxen', 'Maten', 'Voorwand', 'Tussenwand', 'Planken', 'Dak', 'Dakgoot'] },
  focusAside: { title: 'Een\u00a0beheeromgeving voor\u00a0het\u00a0team', text: 'Medewerkers volgen elke aanvraag op van nieuw tot geleverd. Oude versies blijven bewaard, ook als de klant na de verkoop nog iets wijzigt.' },
  projectTitle: 'Het project in het kort',
  project: [
    { label: 'Onderdelen', value: 'Configurator in vijf stappen, prijsberekening, offerte, technische tekening, stuklijst in pdf en Excel, beheeromgeving' },
    { label: 'Koppelingen', value: 'Webshop in WooCommerce met betaling via Mollie en anonieme statistiek over de keuzes van bezoekers' },
    { label: 'Techniek', value: '3D in de browser op computer, tablet en gsm, zonder installatie' },
  ],
  finalTitle: 'Verkoopt u ook een product met veel keuzes?',
  finalText: 'We bekijken samen welke keuzes uw klant zelf kan maken en welke documenten uw werkplaats nodig heeft.',
  finalCta: 'Plan een kennismaking',
  serviceLink: 'Bekijk onze 3D-configurators',
};

const en: CaseCopy = {
  metaTitle: 'Case Geert en Henk: 3D configurator for horse stables',
  metaDescription: 'How customers of Geert en Henk design their outdoor stable in 3D, with price, VAT and transport, a quote, a technical drawing and a parts list.',
  h1: 'Design a made to measure outdoor stable in 3D',
  intro: 'Geert en Henk makes outdoor stables for horses in Mill, the Netherlands. semanu built a 3D configurator in which customers put together their own stable and see the price at once, transport included.',
  imageAlt: 'Configurator of Geert en Henk with an outdoor stable of four boxes in 3D and the choices for number of boxes, depth and width',
  problemTitle: 'No two stables are the same',
  problemText: 'An outdoor stable is custom made, so every customer wants something different. That makes the price, the drawing and the production order new work every time.',
  problem: [
    { title: 'Many choices per box', today: 'Every box has its own front, back and partition wall.', solution: 'The customer chooses box by box and sees every choice in 3D.' },
    { title: 'The price is more than the stable', today: 'VAT differs by country and transport depends on the address.', solution: 'The configurator works out VAT, transport and assembly itself.' },
    { title: 'A photo says too little', today: 'A picture of another stable does not show what your own will look like.', solution: 'The customer zooms and turns the stable and can take off the roof to plan the layout.' },
  ],
  factsTitle: 'The configurator in figures',
  facts: [
    { value: '4', label: 'models: field shelter, lean-to roof, gable roof and Texas' },
    { value: '270,000+', label: 'unique combinations with one box, over 150 million with two boxes' },
    { value: '5', label: 'languages: Dutch, French, German, English and Spanish' },
  ],
  flowTitle: 'From first choice to production',
  flowText: 'The customer puts the stable together step by step. After that the documents are ready, for the customer and for the team.',
  flow: ['Basics', 'Boxes', 'Finish', 'Options', 'Quote', 'Production'],
  builtTitle: 'What we built for Geert en Henk',
  built: [
    { title: 'Every box laid out separately', text: 'A sliding or a hinged door, bars or a solid wall, an open stable or a storage room. Combinations that cannot be built are not offered.', image: { src: `${dir}/boxes.jpg`, framed: true, alt: 'The Boxes step with the choice of front wall, top door, partition and back wall for box 01' } },
    { title: 'A price to measure: transport and assembly included', text: 'Transport is worked out per kilometre to the address, assembly per hour. VAT follows the country. Every customer gets a fair and correct price.' },
    { title: 'A quote or an order right away', text: 'The customer asks for a quote or orders and pays in the online shop. A large project gets a proposal from the team.' },
    { title: 'A look inside without the roof', text: 'One click takes off the roof and shows the layout. The planks have their real colour and wood grain.', image: { src: `${dir}/no-roof.jpg`, framed: true, alt: 'Outdoor stable of four boxes in 3D without its roof, showing the partitions and the storage room' } },
  ],
  documents: {
    title: 'Three documents with every request',
    text: 'This is a Texas with four boxes for a fictional customer, in Dutch. Quote, drawing and parts list come from the same model as the 3D view. We made the amounts and articles unreadable.',
    items: docs(['Quote', 'Technical drawing', 'Parts list'], ['Quote of Geert en Henk for a Texas outdoor stable with a line and a photo per box, amounts made unreadable', 'Technical drawing of an outdoor stable of 12.2 metres with elevations, sections and 3D views with and without roof', 'Parts list of an outdoor stable with position, quantity, article number, material and weight']),
  },
  focus: { title: 'Drawn the way it is built', text: 'The models start from the CAD parts of the engineer at Geert en Henk. What the customer sees on screen consists of the same parts as the parts list.', tags: ['Model', 'Number of boxes', 'Sizes', 'Front wall', 'Partition', 'Planks', 'Roof', 'Gutter'] },
  focusAside: { title: 'A back office for the team', text: 'Staff follow every request from new to delivered. Earlier versions are kept, even when the customer changes something after the sale.' },
  projectTitle: 'The project in brief',
  project: [
    { label: 'Parts', value: 'Configurator in five steps, price calculation, quote, technical drawing, parts list in PDF and Excel, back office' },
    { label: 'Integrations', value: 'Online shop in WooCommerce with payment through Mollie and anonymous statistics on what visitors choose' },
    { label: 'Technology', value: '3D in the browser on computer, tablet and phone, with nothing to install' },
  ],
  finalTitle: 'Do you sell a product with many choices too?',
  finalText: 'Together we look at which choices your customer can make and which documents your workshop needs.',
  finalCta: 'Plan an introduction',
  serviceLink: 'See our 3D configurators',
};

const de: CaseCopy = {
  metaTitle: 'Case Geert en Henk: 3D-Konfigurator für Außenboxen',
  metaDescription: 'Wie Kunden von Geert en Henk ihren Pferdestall in 3D planen, mit Preis, MwSt. und Transport, Angebot, technischer Zeichnung und Stückliste.',
  h1: 'Einen Pferdestall nach Maß in 3D planen',
  intro: 'Geert en Henk baut Außenställe für Pferde in Mill in den Niederlanden. semanu entwickelte einen 3D-Konfigurator, in dem Kunden ihren eigenen Stall zusammenstellen und sofort den Preis samt Transport sehen.',
  imageAlt: 'Konfigurator von Geert en Henk mit einem Außenstall mit vier Boxen in 3D und der Auswahl von Boxenzahl, Tiefe und Breite',
  problemTitle: 'Kein Stall gleicht dem anderen',
  problemText: 'Ein Außenstall ist Maßarbeit, deshalb will jeder Kunde etwas anderes. Preis, Zeichnung und Fertigungsauftrag sind dadurch jedes Mal neue Arbeit.',
  problem: [
    { title: 'Viele Optionen pro Box', today: 'Jede Box hat eine eigene Vorderwand, Rückwand und Trennwand.', solution: 'Der Kunde wählt Box für Box und sieht jede Auswahl sofort in 3D.' },
    { title: 'Der Preis ist mehr als der Stall', today: 'Die MwSt. ist je Land verschieden und der Transport hängt von der Adresse ab.', solution: 'Der Konfigurator rechnet MwSt., Transport und Montage selbst ein.' },
    { title: 'Ein Foto sagt zu wenig', today: 'Das Bild eines anderen Stalls zeigt nicht, wie der eigene aussehen wird.', solution: 'Der Kunde zoomt und dreht seinen Stall und kann das Dach abnehmen, um die Aufteilung zu planen.' },
  ],
  factsTitle: 'Der Konfigurator in Zahlen',
  facts: [
    { value: '4', label: 'Modelle: Weidehütte, Pultdach, Satteldach und Texas' },
    { value: '270.000+', label: 'Kombinationen mit einer Box, über 150 Millionen mit zwei Boxen' },
    { value: '5', label: 'Sprachen: Niederländisch, Französisch, Deutsch, Englisch und Spanisch' },
  ],
  flowTitle: 'Von der ersten Auswahl bis zur Fertigung',
  flowText: 'Der Kunde stellt seinen Stall Schritt für Schritt zusammen. Danach liegen die Dokumente für ihn und für das Team bereit.',
  flow: ['Basis', 'Boxen', 'Ausführung', 'Optionen', 'Angebot', 'Fertigung'],
  builtTitle: 'Was wir für Geert en Henk entwickelt haben',
  built: [
    { title: 'Jede Box einzeln ausgestattet', text: 'Schiebetür oder Drehtür, Gitter oder geschlossene Wand, offener Stall oder Lagerraum. Kombinationen, die nicht gebaut werden können, bietet der Konfigurator nicht an.', image: { src: `${dir}/boxes.jpg`, framed: true, alt: 'Der Schritt Boxen mit der Auswahl von Vorderwand, Obertür, Trennwand und Rückwand für Box 01' } },
    { title: 'Preis nach Maß: inklusive Transport und Montage', text: 'Der Transport wird pro Kilometer bis zur Adresse berechnet, die Montage pro Stunde. Die MwSt. folgt dem Land. So bekommt jeder Kunde einen fairen und korrekten Preis.' },
    { title: 'Angebot oder direkt bestellen', text: 'Der Kunde fordert ein Angebot an oder bestellt und bezahlt im Webshop. Ein großes Projekt bekommt einen Vorschlag vom Team.' },
    { title: 'Ein Blick hinein ohne Dach', text: 'Ein Klick nimmt das Dach ab und zeigt die Aufteilung. Die Bretter haben ihre echte Farbe und Holzmaserung.', image: { src: `${dir}/no-roof.jpg`, framed: true, alt: 'Außenstall mit vier Boxen in 3D ohne Dach, mit Blick auf die Trennwände und den Lagerraum' } },
  ],
  documents: {
    title: 'Drei Dokumente bei jeder Anfrage',
    text: 'Das ist ein Texas mit vier Boxen für einen erfundenen Kunden, auf Niederländisch. Angebot, Zeichnung und Stückliste stammen aus demselben Modell wie die 3D-Ansicht. Beträge und Artikel haben wir unkenntlich gemacht.',
    items: docs(['Angebot', 'Technische Zeichnung', 'Stückliste'], ['Angebot von Geert en Henk für einen Texas Außenstall mit einer Zeile und einem Foto pro Box, Beträge unkenntlich gemacht', 'Technische Zeichnung eines Außenstalls von 12,2 Metern mit Ansichten, Schnitten und 3D-Bildern mit und ohne Dach', 'Stückliste eines Außenstalls mit Position, Menge, Artikelnummer, Material und Gewicht']),
  },
  focus: { title: 'Gezeichnet, wie er gebaut wird', text: 'Die Modelle beruhen auf den CAD-Teilen des Konstrukteurs von Geert en Henk. Was der Kunde am Bildschirm sieht, besteht aus denselben Teilen wie die Stückliste.', tags: ['Modell', 'Anzahl Boxen', 'Maße', 'Vorderwand', 'Trennwand', 'Bretter', 'Dach', 'Dachrinne'] },
  focusAside: { title: 'Eine Verwaltung für das Team', text: 'Mitarbeiter verfolgen jede Anfrage von neu bis geliefert. Frühere Versionen bleiben erhalten, auch wenn der Kunde nach dem Kauf noch etwas ändert.' },
  projectTitle: 'Das Projekt in Kürze',
  project: [
    { label: 'Bestandteile', value: 'Konfigurator in fünf Schritten, Preisberechnung, Angebot, technische Zeichnung, Stückliste als PDF und Excel, Verwaltung' },
    { label: 'Anbindungen', value: 'Webshop in WooCommerce mit Zahlung über Mollie und anonyme Statistik über die Auswahl der Besucher' },
    { label: 'Technik', value: '3D im Browser auf Computer, Tablet und Handy, ohne Installation' },
  ],
  finalTitle: 'Verkaufen Sie auch ein Produkt mit vielen Optionen?',
  finalText: 'Gemeinsam sehen wir uns an, was Ihr Kunde selbst auswählen kann und welche Dokumente Ihre Werkstatt braucht.',
  finalCta: 'Kennenlernen vereinbaren',
  serviceLink: 'Unsere 3D-Konfiguratoren ansehen',
};

const fr: CaseCopy = {
  metaTitle: 'Cas Geert en Henk : configurateur 3D de boxes à chevaux',
  metaDescription: 'Comment les clients de Geert en Henk composent leur écurie en 3D, avec prix, TVA et transport, devis, dessin technique et nomenclature.',
  h1: 'Composer une écurie sur mesure en 3D',
  intro: 'Geert en Henk fabrique des boxes extérieurs pour chevaux à Mill, aux Pays-Bas. semanu a créé un configurateur 3D dans lequel les clients composent leur propre écurie et voient aussitôt le prix, transport compris.',
  imageAlt: 'Configurateur de Geert en Henk avec une écurie de quatre boxes en 3D et le choix du nombre de boxes, de la profondeur et de la largeur',
  problemTitle: 'Aucune écurie ne ressemble à une autre',
  problemText: 'Une écurie extérieure se fait sur mesure et chaque client veut autre chose. Le prix, le dessin et la commande pour la production sont donc à refaire à chaque fois.',
  problem: [
    { title: 'Beaucoup de choix par box', today: 'Chaque box a sa propre façade, son mur arrière et sa cloison.', solution: 'Le client choisit box par box et voit chaque choix en 3D.' },
    { title: 'Le prix dépasse l’écurie', today: 'La TVA varie selon le pays et le transport dépend de l’adresse.', solution: 'Le configurateur calcule lui-même TVA, transport et montage.' },
    { title: 'Une photo en dit trop peu', today: 'L’image d’une autre écurie ne montre pas à quoi ressemblera la sienne.', solution: 'Le client zoome, fait tourner son écurie et peut retirer le toit pour planifier l’aménagement.' },
  ],
  factsTitle: 'Le configurateur en chiffres',
  facts: [
    { value: '4', label: 'modèles : abri, toit monopente, toit à deux pans et Texas' },
    { value: '270\u202f000+', label: 'combinaisons avec un box, plus de 150 millions avec deux boxes' },
    { value: '5', label: 'langues : néerlandais, français, allemand, anglais et espagnol' },
  ],
  flowTitle: 'Du premier choix à la production',
  flowText: 'Le client compose son écurie étape par étape. Ensuite, les documents sont prêts pour lui et pour l’équipe.',
  flow: ['Base', 'Boxes', 'Finition', 'Options', 'Devis', 'Production'],
  builtTitle: 'Ce que nous avons créé pour Geert en Henk',
  built: [
    { title: 'Chaque box aménagé à part', text: 'Porte coulissante ou battante, barreaux ou mur plein, box ouvert ou espace de rangement. Le configurateur ne propose pas les combinaisons impossibles à construire.', image: { src: `${dir}/boxes.jpg`, framed: true, alt: 'L’étape Boxes avec le choix de la façade, de la porte haute, de la cloison et du mur arrière du box 01' } },
    { title: 'Prix sur mesure : transport et montage compris', text: 'Le transport est calculé au kilomètre jusqu’à l’adresse, le montage à l’heure. La TVA suit le pays. Chaque client reçoit un prix juste et correct.' },
    { title: 'Un devis ou une commande directe', text: 'Le client demande un devis ou commande et paie dans la boutique en ligne. Un grand projet reçoit une proposition de l’équipe.' },
    { title: 'Voir l’intérieur sans le toit', text: 'Un clic retire le toit et montre l’aménagement. Les planches ont leur vraie couleur et leur veinage.', image: { src: `${dir}/no-roof.jpg`, framed: true, alt: 'Écurie de quatre boxes en 3D sans toit, avec vue sur les cloisons et l’espace de rangement' } },
  ],
  documents: {
    title: 'Trois documents pour chaque demande',
    text: 'Voici une Texas de quatre boxes pour un client fictif, en néerlandais. Devis, dessin et nomenclature viennent du même modèle que la vue 3D. Nous avons rendu les montants et les articles illisibles.',
    items: docs(['Devis', 'Dessin technique', 'Nomenclature'], ['Devis de Geert en Henk pour une écurie Texas avec une ligne et une photo par box, montants rendus illisibles', 'Dessin technique d’une écurie de 12,2 mètres avec élévations, coupes et vues 3D avec et sans toit', 'Nomenclature d’une écurie avec position, quantité, référence, matériau et poids']),
  },
  focus: { title: 'Dessinée comme elle est construite', text: 'Les modèles partent des pièces CAO de l’ingénieur de Geert en Henk. Ce que le client voit à l’écran se compose des mêmes pièces que la nomenclature.', tags: ['Modèle', 'Nombre de boxes', 'Dimensions', 'Façade', 'Cloison', 'Planches', 'Toit', 'Gouttière'] },
  focusAside: { title: 'Un espace de gestion pour l’équipe', text: 'Les collaborateurs suivent chaque demande, de nouvelle à livrée. Les versions précédentes sont conservées, même si le client change quelque chose après la vente.' },
  projectTitle: 'Le projet en bref',
  project: [
    { label: 'Éléments', value: 'Configurateur en cinq étapes, calcul du prix, devis, dessin technique, nomenclature en PDF et Excel, espace de gestion' },
    { label: 'Intégrations', value: 'Boutique WooCommerce avec paiement par Mollie et statistiques anonymes sur les choix des visiteurs' },
    { label: 'Technique', value: '3D dans le navigateur sur ordinateur, tablette et smartphone, sans installation' },
  ],
  finalTitle: 'Vous vendez aussi un produit avec beaucoup de choix ?',
  finalText: 'Nous regardons ensemble ce que votre client peut choisir lui-même et quels documents il faut à votre atelier.',
  finalCta: 'Planifier un premier échange',
  serviceLink: 'Voir nos configurateurs 3D',
};

const es: CaseCopy = {
  metaTitle: 'Caso Geert en Henk: configurador 3D de cuadras',
  metaDescription: 'Cómo los clientes de Geert en Henk diseñan su cuadra en 3D, con precio, IVA y transporte, presupuesto, plano técnico y lista de piezas.',
  h1: 'Diseñar una cuadra a medida en 3D',
  intro: 'Geert en Henk fabrica cuadras exteriores para caballos en Mill, Países Bajos. semanu creó un configurador 3D en el que los clientes componen su propia cuadra y ven al momento el precio, con el transporte incluido.',
  imageAlt: 'Configurador de Geert en Henk con una cuadra exterior de cuatro boxes en 3D y la elección del número de boxes, la profundidad y el ancho',
  problemTitle: 'No hay dos cuadras iguales',
  problemText: 'Una cuadra exterior se hace a medida y cada cliente quiere algo distinto. El precio, el plano y el pedido para producción son trabajo nuevo cada vez.',
  problem: [
    { title: 'Muchas opciones por box', today: 'Cada box tiene su propio frente, pared trasera y tabique.', solution: 'El cliente elige box por box y ve cada elección en 3D.' },
    { title: 'El precio es más que la cuadra', today: 'El IVA varía según el país y el transporte depende de la dirección.', solution: 'El configurador calcula por sí mismo IVA, transporte y montaje.' },
    { title: 'Una foto dice poco', today: 'La imagen de otra cuadra no muestra cómo será la propia.', solution: 'El cliente amplía y gira su cuadra y puede quitar el techo para planificar la distribución.' },
  ],
  factsTitle: 'El configurador en cifras',
  facts: [
    { value: '4', label: 'modelos: refugio, techo a un agua, techo a dos aguas y Texas' },
    { value: '270.000+', label: 'combinaciones con un box, más de 150 millones con dos boxes' },
    { value: '5', label: 'idiomas: neerlandés, francés, alemán, inglés y español' },
  ],
  flowTitle: 'De la primera elección a la producción',
  flowText: 'El cliente compone su cuadra paso a paso. Después los documentos están listos para él y para el equipo.',
  flow: ['Base', 'Boxes', 'Acabado', 'Opciones', 'Presupuesto', 'Producción'],
  builtTitle: 'Qué construimos para Geert en Henk',
  built: [
    { title: 'Cada box con su distribución', text: 'Puerta corredera o batiente, barrotes o pared cerrada, box abierto o espacio de almacenaje. El configurador no ofrece combinaciones que no se pueden construir.', image: { src: `${dir}/boxes.jpg`, framed: true, alt: 'El paso Boxes con la elección del frente, la puerta superior, el tabique y la pared trasera del box 01' } },
    { title: 'Precio a medida: transporte y montaje incluidos', text: 'El transporte se calcula por kilómetro hasta la dirección y el montaje por hora. El IVA sigue al país. Así cada cliente recibe un precio justo y correcto.' },
    { title: 'Presupuesto o pedido directo', text: 'El cliente pide un presupuesto o compra y paga en la tienda en línea. Un proyecto grande recibe una propuesta del equipo.' },
    { title: 'Mirar dentro sin el techo', text: 'Un clic quita el techo y muestra la distribución. Las tablas tienen su color y su veta reales.', image: { src: `${dir}/no-roof.jpg`, framed: true, alt: 'Cuadra exterior de cuatro boxes en 3D sin techo, con vista de los tabiques y el almacén' } },
  ],
  documents: {
    title: 'Tres documentos con cada solicitud',
    text: 'Esta es una Texas de cuatro boxes para un cliente ficticio, en neerlandés. Presupuesto, plano y lista de piezas salen del mismo modelo que la vista 3D. Hemos hecho ilegibles los importes y los artículos.',
    items: docs(['Presupuesto', 'Plano técnico', 'Lista de piezas'], ['Presupuesto de Geert en Henk para una cuadra Texas con una línea y una foto por box, importes ilegibles', 'Plano técnico de una cuadra de 12,2 metros con alzados, secciones y vistas 3D con y sin techo', 'Lista de piezas de una cuadra con posición, cantidad, referencia, material y peso']),
  },
  focus: { title: 'Dibujada tal como se construye', text: 'Los modelos parten de las piezas CAD del ingeniero de Geert en Henk. Lo que el cliente ve en pantalla se compone de las mismas piezas que la lista.', tags: ['Modelo', 'Número de boxes', 'Medidas', 'Frente', 'Tabique', 'Tablas', 'Techo', 'Canalón'] },
  focusAside: { title: 'Un panel de gestión para el equipo', text: 'El personal sigue cada solicitud de nueva a entregada. Las versiones anteriores se conservan, también si el cliente cambia algo después de la venta.' },
  projectTitle: 'El proyecto en breve',
  project: [
    { label: 'Componentes', value: 'Configurador en cinco pasos, cálculo del precio, presupuesto, plano técnico, lista de piezas en PDF y Excel, panel de gestión' },
    { label: 'Conexiones', value: 'Tienda en WooCommerce con pago por Mollie y estadísticas anónimas sobre lo que eligen los visitantes' },
    { label: 'Tecnología', value: '3D en el navegador en ordenador, tableta y móvil, sin instalar nada' },
  ],
  finalTitle: '¿También vende un producto con muchas opciones?',
  finalText: 'Vemos juntos qué puede elegir su cliente por sí mismo y qué documentos necesita su taller.',
  finalCta: 'Concertar una primera reunión',
  serviceLink: 'Ver nuestros configuradores 3D',
};

export const GEERT_EN_HENK: CaseStudy = {
  slug: 'geert-en-henk',
  client: 'Geert en Henk',
  clientUrl: 'https://geertenhenk.nl/paarden/buitenstallen/',
  configuratorUrl: 'https://configurator.geertenhenk.nl/',
  image: `${dir}/configurator.jpg`,
  moreImages: ['lean-to', 'gable', 'shelter'].map((m) => `${dir}/model-${m}.jpg`),
  service: '/services/3d-configurators',
  // Goes live once the configurator itself is online and Tom says "ja live website".
  draft: true,
  copy: { nl, en, de, fr, es },
};
