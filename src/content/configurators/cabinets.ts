import type { ProductPage, ProductPageCopy } from './types';

// Configurator for made to measure cabinets and wardrobes. This page owns "configurator voor maatkasten" (nl) and
// "fitted wardrobe configurator" (en). The angle no other page has: sloped ceilings and what goes inside the cabinet.
//
// Sources: every limit, number and rule is what our own demo does (src/components/configurator/cabinet/engine.js,
// texts in strings.ts): width 60 to 600 cm, height up to 340 cm, 3 placements, 4 ceilings, 23 interiors for a double
// module, 5 woods, a double module under the slope only without doors, the hinge under the slope on the high side.
// Example: between two walls, 320 cm wide, ceiling 250 cm, slope 110 cm wide, knee 120 cm, light oak: 5 doors,
// 18 shelves, 3 drawers and an example price of 1,916 euro.
//
// Dutch and English first, like the shutter page; the other languages follow once Google knows the page.

const dir = '/configurators/cabinets';
const img = (name: string) => `${dir}/${name}.jpg`;
const SYSTEMS = ['Odoo', 'Exact', 'Microsoft Dynamics', 'SAP', 'HubSpot', 'Salesforce', 'WooCommerce', 'Shopify'];

const nl: ProductPageCopy = {
  metaTitle: 'Configurator voor maatkasten en inbouwkasten',
  metaDescription: 'Laat klanten hun maatkast zelf tekenen in 3D, ook onder een schuin dak, met indeling, houtsoort en prijs. Voor kastenmakers en interieurbouwers.',
  serviceName: 'Configurator voor maatkasten',
  h1: 'Configurator voor maatkasten',
  heroSub:
    'Uw klant tekent zijn kast tussen twee muren of onder een schuin dak, deelt ze vanbinnen in en ziet meteen wat ze kost. U begint als kastenmaker of interieurbouwer aan een ontwerp dat past in plaats van aan een ruwe schets op papier.',
  heroCta: 'Toon ons uw kasten',
  heroDemoCta: 'Teken zelf een kast',
  heroImageAlt: 'Configurator voor maatkasten met een kast in lichte eik onder een schuin dak, met maten en prijs',
  demo: {
    title: 'Teken een kast onder een schuin dak',
    text: 'Kies vrijstaand, tegen een muur of tussen twee muren en zet het plafond schuin. Vul de kast met laden, planken of een kledinglift en vergelijk vijf houtsoorten. De prijzen zijn een voorbeeld.',
    button: 'Probeer het zelf',
    openLink: 'Open de demo in een nieuw tabblad',
  },
  painTitle: 'Waarom een maatkast zoveel tekenwerk vraagt',
  pains: [
    {
      title: 'Drie ontwerpen voor één opdracht',
      today: 'U tekent, past aan en tekent opnieuw. Daarna kiest de klant voor een ander of stelt hij uit.',
      solution: 'Uw klant probeert zelf varianten uit. U tekent pas als maat, indeling en budget duidelijk zijn.',
    },
    {
      title: 'De zolder is nooit recht',
      today: 'Een schuin dak, een lage zijmuur of een muur die niet haaks staat: standaard planners haken daar af.',
      solution: 'De lage kant en het schuine deel zijn gewone maten in de configurator. De kast volgt het dak.',
    },
    {
      title: 'Wat komt er vanbinnen?',
      today: 'Over laden, hangruimte en planken gaat het vaak pas na de offerte. Dan begint het rekenen opnieuw.',
      solution: 'De indeling kiest uw klant per module, met een tekening bij elke optie. De prijs beweegt mee.',
    },
    {
      title: 'Bezoekers zonder budget',
      today: 'U rijdt een uur voor iemand die de prijs van een bouwpakket in gedachten had.',
      solution: 'Een richtprijs op uw website zegt vooraf waar het over gaat. Wie daarna belt, weet dat al.',
    },
  ],
  featuresTitle: 'Een kast die klopt van dak tot plint',
  featuresText: 'De regels van uw atelier zitten achter elke knop. Uw klant merkt daar niets van, behalve dat het past.',
  features: [
    {
      title: 'Schuin links, rechts of aan beide kanten',
      text: 'Modules onder het dak worden vanzelf lager. Een deur draait er altijd naar de hoge kant, zodat ze het plafond niet raakt.',
      image: { src: img('slope'), alt: 'Open maatkast in lichte eik onder een schuin dak met hangruimte, legplanken en laden' },
    },
    { title: 'Past een lade nog?', text: 'Wordt de kast lager of smaller, dan verdwijnt wat er niet meer in kan. Uw klant leest meteen wat er in de plaats kwam.' },
    { title: 'Voorstel in één klik', text: 'Wie niet weet waar te beginnen, laat de configurator een indeling maken op basis van zijn maten. Daarna schuift hij zelf verder.' },
    {
      title: 'Drieëntwintig indelingen in beeld',
      text: 'Van een dubbele hangroede tot een schoenenrek of een kledinglift. U bepaalt welke u aanbiedt en vanaf welke breedte of hoogte.',
      image: { src: img('interior-nl'), alt: 'Keuzevenster van een dubbele module met tekeningen van hangroedes, planken en laden' },
    },
    {
      title: 'Hout dat op hout lijkt',
      text: 'Elke deur krijgt een doorlopende nerf op ware schaal. Zo ziet uw klant het verschil tussen lichte eik en notelaar op zijn hele wand.',
      image: { src: img('woods'), alt: 'Dezelfde kast in lichte eik, natuurlijke eik, grijze eik, notelaar en donkere eik' },
    },
    { title: 'Paslatten voor scheve muren', text: 'Staat de kast tegen een muur, dan komen de paslatten er vanzelf bij. Ze worden te groot geleverd, dus uw plaatser werkt ze ter plaatse af.' },
  ],
  custom: {
    title: 'Ook voor dressings, tv-meubels en keukenwanden',
    text: 'Werkt u met schuifdeuren, met lak in RAL kleuren of met een eigen corpus van 19 mm? Verkoopt u ook boekenkasten of een bureau in de wand? Uw platen, uw beslag en uw toeslagen komen in de configurator zoals u ze vandaag gebruikt.',
    cta: 'Bekijk wat het kost',
  },
  // One wardrobe, drawn in this demo: freestanding, 320 x 250 x 60 cm, walnut, example price 1,737 euro.
  documents: {
    title: 'Vier documenten uit één ontwerp',
    text: 'Dit is een vrijstaande kast in notelaar van 320 cm breed uit onze eigen demo. Prijs, onderdelen en zaagmaten komen uit hetzelfde model, dus ze spreken elkaar niet tegen. Op uw documenten staan uw logo, uw platen en uw beslag.',
    items: [
      { name: 'Offerte', src: img('doc-quote-classic-nl'), full: `${dir}/doc-quote-classic-full-nl.webp`, alt: 'Voorbeeld van een offerte voor een kast op maat in notelaar met klantgegevens, onderdelen, bedragen en een totaal van 1.737 euro' },
      { name: 'Technische tekening', src: img('doc-drawing-nl'), full: `${dir}/doc-drawing-full-nl.webp`, alt: 'Technische tekening van een kast van 3.200 mm breed met vooraanzicht, doorsnede en bovenaanzicht' },
      { name: 'Stuklijst', src: img('doc-parts-nl'), full: `${dir}/doc-parts-full-nl.webp`, alt: 'Stuklijst van een maatkast met positie, aantal, lengte, breedte en dikte van elk paneel' },
      { name: 'Zaaglijst', src: img('doc-cutting-nl'), full: `${dir}/doc-cutting-full-nl.webp`, alt: 'Zaagplan van een plaat van 2.800 bij 2.070 mm met genummerde kastonderdelen, 86% benut' },
    ],
  },
  integrationTitle: 'Van keuze naar plaatmateriaal',
  integrationText:
    'Elke kast bestaat achter de schermen uit losse onderdelen met een maat. Daar maken we op vraag een stuklijst en een zaaglijst van. Bestelling en klant kunnen door naar uw eigen pakket, zodra dat gegevens van buitenaf aanvaardt.',
  integrationSystems: SYSTEMS,
  ownerTitle: 'U houdt uw vakkennis',
  ownerText:
    'Hoe u een kast opbouwt en wat u ervoor rekent, hoort niet bij een platform waar ook uw concurrent op zit. Uw configurator is uw eigendom, broncode inbegrepen. Hosting en onderhoud doet semanu of een partner die u zelf kiest.',
  ownCase: {
    title: 'Eén zolderkamer, twee manieren van werken',
    text: 'Een koppel wil een kast onder het dak van de slaapkamer. Links staat hoe die vraag nu bij u binnenkomt, rechts wat onze eigen demo er na enkele minuten van maakt.',
    before: {
      title: 'Huidige manier van werken',
      quote: 'We zoeken een kast voor onze zolder. Ze is een dikke drie meter breed, aan één kant loopt het dak schuin.',
      rows: ['Hoe hoog is de lage kant?', 'Waar begint de schuinte?', 'Hoeveel hangruimte?', 'Welk hout en welk budget?'],
      result: 'U plant een bezoek in en tekent een eerste voorstel, zonder te weten of het budget klopt.',
    },
    after: {
      title: 'Aanvraag via configurator',
      entered: 2,
      rows: [
        { name: 'Type kast', value: 'Inbouwkast' },
        { name: 'Breedte kast', value: '320 cm' },
        { name: 'Plafond en lage kant', value: '250 en 120 cm' },
        { name: 'Schuin deel', value: '110 cm' },
        { name: 'Inhoud', value: '18 planken, 3 laden' },
        { name: 'Deuren', value: '5 in lichte eik' },
      ],
      result: 'Uw klant kent de richtprijs al. U komt langs om finaal op te meten. De finale offerte, stuklijst en technische tekening zijn in enkele seconden klaar.',
    },
    steps: [
      {
        title: 'De klant doet zelf het voorbereidende werk',
        text: 'Vier plafondvormen en drie plaatsingen volstaan voor de meeste kamers. Uw klant heeft enkel een rolmeter nodig.',
        image: { src: img('room-nl'), alt: 'Venster met de vraag waar de kast komt, met keuze tussen twee muren en een schuin plafond rechts' },
      },
      {
        title: 'De prijsofferte en werkvoorbereiding klaar in seconden',
        text: 'Romp, deuren, planken, laden en grepen staan elk op hun eigen lijn. Vraagt iemand waarom het zoveel is, dan ziet u het samen.',
        image: { src: img('price-nl'), alt: 'Prijsopbouw van een kast met aparte bedragen voor kastromp, deuren, legplanken en laden' },
      },
      {
        title: 'In de toonzaal: elke kast die er niet staat',
        text: 'U toont twee of drie kasten echt en de rest op een scherm. Een nokkamer met twee schuine kanten staat er in een minuut.',
        image: { src: img('both'), alt: 'Maatkast in notelaar in een kamer met een schuin dak aan beide kanten' },
      },
    ],
    link: 'Lees wat een configurator kost',
    href: '/blog/3d-configurator-cost',
  },
  faqTitle: 'Vragen van kastenmakers en interieurbouwers',
  faq: [
    {
      q: 'Kan een klant zijn schuine dak wel juist opmeten?',
      a: 'Meestal wel, want hij heeft maar vier maten nodig: de breedte, het plafond, de hoogte aan de lage kant en waar de schuinte begint. De tekening op het scherm toont waar elke maat zit. Voor de offerte volstaat dat. De juiste maten neemt u zelf op voor u gaat zagen.',
    },
    {
      q: 'Hoe breed en hoe hoog mag een kast zijn?',
      a: 'Dat bepaalt u. In onze demo gaat een kast van 60 tot 600 cm breed en tot 340 cm hoog, met modules van ongeveer 60 cm. In uw versie staan de maten van uw platen, uw scharnieren en uw machines. Een klant kan dus niets tekenen dat u niet kunt maken.',
    },
    {
      q: 'Wat als de klant een indeling wil die er niet bij staat?',
      a: 'Dan laat hij een nota achter bij zijn ontwerp, bijvoorbeeld voor een strijkplank of een stopcontact achter de kast. U krijgt zijn tekening en zijn vraag samen binnen. Komt dezelfde wens vaak terug, dan bouwen we ze als vaste keuze in en rekent ze voortaan gewoon mee.',
    },
    {
      q: 'Moet ik mijn prijzen online tonen?',
      a: 'Nee. U kiest zelf of bezoekers een bedrag zien, een prijsvork of pas een prijs nadat ze hun gegevens invulden. Veel kastenmakers tonen liever wel iets, omdat het gesprek dan over de kast gaat en niet over het budget. Achteraan ziet u altijd de volledige berekening.',
    },
    {
      q: 'Werkt de kastconfigurator ook op een smartphone?',
      a: 'Ja, de volledige demo werkt op een telefoon. De kast blijft groot in beeld en de knoppen staan onderaan, binnen het bereik van een duim. Dat telt, want wie een kast wil, staat vaak met de telefoon in de kamer zelf en geeft de maten daar meteen in.',
    },
    {
      q: 'Hoe komen mijn eigen houtsoorten en kleuren erin?',
      a: 'U bezorgt ons foto’s of digitale platen van uw leverancier. Wij maken er materialen van met de juiste schaal, zodat de nerf niet uitgerekt lijkt. Elke afwerking krijgt haar eigen prijsfactor. Nieuwe collectie volgend jaar? Een kleur toevoegen of schrappen is een kleine aanpassing.',
    },
  ],
  finalTitle: 'Welke kast maakt u het vaakst?',
  finalText: 'Bezorg ons de tekening en de prijs van één kast die u al plaatste. We overlopen samen hoe ze er als configurator uitziet en wat er nodig is.',
  finalCta: 'Leg het ons voor',
  finalSecondary: 'Zelf de prijs berekenen',
  tile: { title: 'Maatkasten en dressings', text: 'Kasten tussen muren of onder een schuin dak, met indeling per module, houtsoort en prijsopbouw.' },
  leavesGroup: { title: 'Meubel en interieur', text: 'Configureer tafels, bureaus en volledige interieurs op model, materiaal, kleur en afmetingen.' },
  footerName: 'Kastconfigurator',
};

const en: ProductPageCopy = {
  media: { video: `${dir}/loop-en.mp4`, poster: img('poster-en') },
  metaTitle: 'Fitted wardrobe configurator for furniture makers',
  metaDescription: 'Let customers draw their own fitted wardrobe in 3D, even under a sloped ceiling, with interior, wood and price. For cabinet makers and interior builders.',
  serviceName: 'Configurator for fitted wardrobes',
  h1: 'Configurator for fitted wardrobes',
  heroSub:
    'Your customer draws a wardrobe between two walls or under a sloped ceiling, plans the inside and sees at once what it costs. As a cabinet maker or interior builder you start from a design that fits instead of a rough sketch on paper.',
  heroCta: 'Show us your wardrobes',
  heroDemoCta: 'Draw one yourself',
  heroImageAlt: 'Fitted wardrobe configurator with a light oak wardrobe under a sloped ceiling, with sizes and price',
  demo: {
    title: 'Draw a wardrobe under a sloped ceiling',
    text: 'Choose freestanding, against one wall or between two walls and slope the ceiling. Fill the wardrobe with drawers, shelves or a wardrobe lift and compare five woods. The prices are an example.',
    button: 'Try it yourself',
    openLink: 'Open the demo in a new tab',
  },
  painTitle: 'Why a fitted wardrobe takes so much drawing',
  pains: [
    {
      title: 'Three designs for one order',
      today: 'You draw, change and draw again. Then the customer picks somebody else or puts it off.',
      solution: 'Customers try out variants themselves. You only draw once size, layout and budget are clear.',
    },
    {
      title: 'The attic is never square',
      today: 'A sloped ceiling, a low knee wall or a wall that is not straight: standard planners give up there.',
      solution: 'Knee height and sloped part are ordinary sizes in the configurator. The wardrobe follows the roof.',
    },
    {
      title: 'What goes inside?',
      today: 'Drawers, hanging space and shelves often come up after the quote. Then the sums start all over again.',
      solution: 'Customers choose the interior per module, with a drawing for every option. The price moves along.',
    },
    {
      title: 'Visits without a budget',
      today: 'You drive for an hour to somebody who had the price of a flat pack in mind.',
      solution: 'An indicative price on your website says beforehand what it is about. Whoever calls already knows.',
    },
  ],
  featuresTitle: 'A wardrobe that works from knee wall to plinth',
  featuresText: 'The rules of your workshop sit behind every button. Customers do not notice, except that it fits.',
  features: [
    {
      title: 'Sloped left, right or on both sides',
      text: 'Modules under the roof become lower by themselves. A door there always opens towards the high side, so it never hits the ceiling.',
      image: { src: img('slope'), alt: 'Open light oak wardrobe under a sloped ceiling with hanging space, shelves and drawers' },
    },
    { title: 'Is there still room for a drawer?', text: 'When the wardrobe gets lower or narrower, whatever no longer fits disappears. The customer reads straight away what took its place.' },
    { title: 'A proposal in one click', text: 'Customers who do not know where to start let the configurator make a layout for their sizes. From there they change it to their liking.' },
    {
      title: 'Twenty-three interiors to look at',
      text: 'From a double hanging rail to a shoe rack or a wardrobe lift. You decide which ones you offer and from which width or height.',
      image: { src: img('interior-en'), alt: 'Choice of interiors for a double module with drawings of rails, shelves and drawers' },
    },
    {
      title: 'Wood that looks like wood',
      text: 'Every door has a continuous grain at true scale. That shows the difference between light oak and walnut on a whole wall.',
      image: { src: img('woods'), alt: 'The same wardrobe in light oak, natural oak, grey oak, walnut and dark oak' },
    },
    { title: 'Filler strips for crooked walls', text: 'With a wardrobe against a wall, the filler strips are added by themselves. They are supplied oversized, so your fitter trims them on site.' },
  ],
  custom: {
    title: 'Walk in closets, media units and kitchen walls too',
    text: 'Do you work with sliding doors, with lacquer in RAL colours or with your own 19 mm carcass? Do you sell bookcases or a desk in the wall as well? Your boards, your fittings and your surcharges go into the configurator the way you use them today.',
    cta: 'See what it costs',
  },
  documents: {
    title: 'Four documents from one design',
    text: 'This is a freestanding walnut wardrobe, 320 cm wide, from our own demo. Price, parts and cutting sizes come from the same model, so they never contradict each other. Your documents carry your logo, your boards and your hardware.',
    items: [
      { name: 'Quote', src: img('doc-quote-classic-en'), full: `${dir}/doc-quote-classic-full-en.webp`, alt: 'Example quote for a made to measure walnut wardrobe with customer details, parts, amounts and a total of 1,737 euro' },
      { name: 'Technical drawing', src: img('doc-drawing-en'), full: `${dir}/doc-drawing-full-en.webp`, alt: 'Technical drawing of a wardrobe of 3,200 mm wide with front view, section and plan view' },
      { name: 'Parts list', src: img('doc-parts-en'), full: `${dir}/doc-parts-full-en.webp`, alt: 'Parts list of a fitted wardrobe with number, quantity, length, width and thickness of every panel' },
      { name: 'Cutting list', src: img('doc-cutting-en'), full: `${dir}/doc-cutting-full-en.webp`, alt: 'Cutting plan of a 2,800 by 2,070 mm board with numbered wardrobe parts, 86% used' },
    ],
  },
  integrationTitle: 'From choice to board material',
  integrationText:
    'Behind the scenes every wardrobe is made of separate parts with a size. On request we turn those into a parts list and a cutting list. Order and customer can go on to your own package, as soon as it accepts data from outside.',
  integrationSystems: SYSTEMS,
  ownerTitle: 'Your craft stays yours',
  ownerText:
    'How you build a wardrobe and what you charge for it does not belong on a platform your competitor uses as well. The configurator is your property, source code included. Hosting and upkeep are done by semanu or by a partner of your choice.',
  ownCase: {
    title: 'One attic bedroom, two ways of working',
    text: 'A couple wants a wardrobe under the roof of their bedroom. On the left is how that question reaches you now, on the right what our own demo makes of it in a few minutes.',
    before: {
      title: 'How you work today',
      quote: 'We need a wardrobe for our attic. It is just over three metres wide and the roof slopes on one side.',
      rows: ['How high is the knee wall?', 'Where does the slope start?', 'How much hanging space?', 'Which wood and what budget?'],
      result: 'You plan a visit and draw a first proposal, without knowing whether the budget is right.',
    },
    after: {
      title: 'Enquiry via the configurator',
      entered: 2,
      rows: [
        { name: 'Wardrobe type', value: 'Built in' },
        { name: 'Wardrobe width', value: '320 cm' },
        { name: 'Ceiling and knee', value: '250 and 120 cm' },
        { name: 'Sloped part', value: '110 cm' },
        { name: 'Inside', value: '18 shelves, 3 drawers' },
        { name: 'Doors', value: '5 in light oak' },
      ],
      result: 'The customer already knows the indicative price. You visit once for the final measurements. The final quote, parts list and technical drawing are ready in seconds.',
    },
    steps: [
      {
        title: 'The customer does the groundwork',
        text: 'Four ceiling shapes and three positions cover most rooms. All the customer needs is a tape measure.',
        image: { src: img('room-en'), alt: 'Panel asking where the wardrobe goes, with a choice between two walls and a ceiling sloped on the right' },
      },
      {
        title: 'Quote and work preparation ready in seconds',
        text: 'Carcass, doors, shelves, drawers and handles each have their own line. If somebody asks why it costs that much, you can look at it together.',
        image: { src: img('price-en'), alt: 'Price breakdown of a wardrobe with separate amounts for carcass, doors, shelves and drawers' },
      },
      {
        title: 'In the showroom: every wardrobe you have no room for',
        text: 'Two or three wardrobes stand there for real and the rest is on a screen. A loft room with two sloped sides takes a minute.',
        image: { src: img('both'), alt: 'Walnut wardrobe in a room with a ceiling that slopes on both sides' },
      },
    ],
    link: 'Read what a configurator costs',
    href: '/blog/3d-configurator-cost',
  },
  faqTitle: 'Questions from cabinet makers and interior builders',
  faq: [
    {
      q: 'Can customers measure their own sloped ceiling?',
      a: 'Usually yes, because they only need four sizes: the width, the ceiling, the knee height and where the slope starts. The drawing on the screen shows where each of them sits. That is enough for a quote. You take the exact sizes yourself before you start sawing.',
    },
    {
      q: 'How wide and how high can a wardrobe be?',
      a: 'You decide. In our demo a wardrobe runs from 60 to 600 cm wide and up to 340 cm high, with modules of about 60 cm. Your version has the limits of your boards, your hinges and your machines. That way nobody can draw something you are unable to make.',
    },
    {
      q: 'What if somebody wants an interior that is not listed?',
      a: 'Then they leave a note with their design, for example about an ironing board or a socket behind the wardrobe. You receive the drawing and the question together. If the same wish keeps coming back, we add it as a fixed choice and from then on it is simply part of the price.',
    },
    {
      q: 'Do I have to show my prices online?',
      a: 'No. You choose whether visitors see an amount, a price range or a price only after they have left their details. Many cabinet makers like to show something, because the talk is then about the wardrobe and not about the budget. Behind the scenes you always see the full calculation.',
    },
    {
      q: 'Does the wardrobe configurator work on a phone?',
      a: 'Yes, the complete demo works on a phone. The wardrobe stays large on the screen and the buttons are at the bottom, within reach of a thumb. That matters, because people who want a wardrobe are often standing in the room itself and enter the sizes right there.',
    },
    {
      q: 'How do my own woods and colours get in?',
      a: 'You send us photos or digital boards from your supplier. We turn them into materials at the right scale, so the grain does not look stretched. Every finish gets its own price factor. A new collection next year? Adding or removing a colour is a small change.',
    },
  ],
  finalTitle: 'Which wardrobe do you make most often?',
  finalText: 'Send us the drawing and the price of one wardrobe you have already fitted. Together we go through what it would look like as a configurator and what that takes.',
  finalCta: 'Put it to us',
  finalSecondary: 'Work out the price yourself',
  tile: { title: 'Fitted wardrobes', text: 'Wardrobes between walls or under a sloped ceiling, with interior per module, wood and price breakdown.' },
  leavesGroup: { title: 'Furniture and interior', text: 'Configure tables, desks and complete interiors by model, material, colour and dimensions.' },
  footerName: 'Wardrobe configurator',
};

export const CABINETS: ProductPage = {
  slug: 'fitted-wardrobes',
  approved: true, // Tom, 30 December 2026
  liveFrom: '2027-01-18',
  media: { video: `${dir}/loop.mp4`, poster: img('poster') },
  // Part of this site, in all five languages (src/app/[locale]/demo/cabinets).
  demo: { src: '/[locale]/demo/cabinets', posters: { wide: `${dir}/demo.webp`, phone: `${dir}/demo-phone.webp` } },
  copy: { nl, en },
};
