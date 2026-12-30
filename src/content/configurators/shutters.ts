import type { ProductPage, ProductPageCopy } from './types';

// Configurator for roller shutters and screens. This page owns "configurator voor rolluiken en screens" (nl)
// and "roller shutter configurator for manufacturers" (en). The angle no other page has: from the opening in
// the wall to the cutting list. The blog configurator-to-production owns the general story of that.
//
// Sources: every limit, size and part is what our own demo calculates (semanu-configurators/demos/rolluiken-engine,
// modA.js for the limits, modD.js for the parts). Example: surface mounted shutter, opening 1800 x 1600 mm, box
// 165 mm, 42 aluminium slats of 1834 mm, motor 15 Nm. The cutting list on the image is the one of a project with
// that shutter, one of 1200 x 1300 mm and a zip screen of 1500 x 1400 mm. The demo shows no prices.
//
// Dutch and English first (Tom, 29 December 2026); the other languages follow once Google knows the page.

const dir = '/configurators/shutters';
const img = (name: string) => `${dir}/${name}.jpg`;
const SYSTEMS = ['Odoo', 'Exact', 'Microsoft Dynamics', 'SAP', 'HubSpot', 'Salesforce', 'WooCommerce', 'Shopify'];

const nl: ProductPageCopy = {
  metaTitle: 'Configurator voor rolluiken en screens op maat',
  metaDescription: 'Van dagmaat tot stuklijst en zaaglijst: laat klanten en dealers rolluiken en screens samenstellen in 3D. Voor fabrikanten en installateurs van zonwering.',
  serviceName: 'Configurator voor rolluiken en screens',
  h1: 'Configurator voor rolluiken en screens',
  heroSub:
    'Uw klant of dealer geeft de dagmaat in en ziet zijn voorzetrolluik, inbouwrolluik of zip screen meteen in 3D op de gevel. U krijgt een aanvraag waarin kast, lamellen, doek en motor al berekend zijn.',
  heroCta: 'Bespreek uw gamma',
  heroDemoCta: 'Stel er zelf een samen',
  heroImageAlt: 'Configurator voor rolluiken en screens met een wit voorzetrolluik op een bakstenen gevel',
  demo: {
    title: 'Van dagmaat naar rolluik in zes stappen',
    text: 'Kies een gevel, geef breedte en hoogte in en vergelijk een rolluik met een zip screen. Snijd de muur door om te zien waar de kast zit. Dit is onze eigen demo, zonder prijzen.',
    button: 'Probeer het zelf',
    openLink: 'Open de demo in een nieuw tabblad',
  },
  painTitle: 'Waar het misloopt tussen aanvraag en plaatsing',
  pains: [
    {
      title: 'Dagmaat of kadermaat?',
      today: 'De ene klant meet het raam, de andere de opening. Uw binnendienst moet telkens navragen wat er bedoeld is.',
      solution: 'De configurator toont in 3D van waar tot waar u meet en rekent daarna zelf verder.',
    },
    {
      title: 'De kast past niet',
      today: 'Pas op de werf blijkt dat een raam naar buiten opendraait of dat de spouw geen inbouwkast toelaat.',
      solution: 'Die vraag komt vooraf. Een systeem dat niet kan, blijft zichtbaar met de reden erbij.',
    },
    {
      title: 'Te breed voor de lamel',
      today: 'Een verkoper belooft pvc maar de gekozen breedte geeft doorbuiging. Dat wordt een klacht of een dure omruiling.',
      solution: 'Uw grenzen per lamel, doek en bediening zitten in de configurator. In de demo stopt pvc bij 170 cm.',
    },
    {
      title: 'Drie keer dezelfde maten overtypen',
      today: 'Van de mail naar de offerte, van de offerte naar de bestelbon en dan nog eens naar de zaag.',
      solution: 'De dagmaat wordt één keer ingegeven. Alle andere maten volgen daaruit.',
    },
  ],
  featuresTitle: 'Wat uw klant kiest en wat u eruit haalt',
  featuresText: 'Vooraan een eenvoudige keuze, achteraan de berekening die uw werkplaats nodig heeft.',
  features: [
    {
      title: 'Doorsnede van de muur',
      text: 'Uw klant ziet het verschil tussen een voorzetrolluik en een inbouwrolluik zonder technische uitleg. Kast, isolatie en latei staan benoemd in beeld.',
      image: { src: img('section-nl'), alt: 'Doorsnede van een inbouwrolluik met gevel, isolatie, kast, opgerolde lamellen en stalen latei' },
    },
    { title: 'Heel het huis in één project', text: 'Woonkamer, keuken en slaapkamer komen samen in één aanvraag. Een gelijk raam dupliceert uw klant met één klik.' },
    { title: 'Motor volgens het gewicht', text: 'De configurator weegt het pantser en kiest daar een motor bij. Een lint verdwijnt als het te zwaar wordt om op te trekken.' },
    {
      title: 'Kleur op de eigen gevel',
      text: 'Baksteen, crepi of hout: de kast en de lamellen verschijnen op een gevel die op die van uw klant lijkt. Zo kiest hij sneller tussen antraciet en wit.',
      image: { src: img('facades-2'), alt: 'Vier rolluiken in wit, antraciet, zwart en brons op rode baksteen, crepi, hout en donkere baksteen' },
    },
    {
      title: 'Tekening, stuklijst en zaaglijst',
      text: 'Alle maten volgen uit de dagmaat. Uw technieker kijkt na in plaats van te tekenen en uw werkplaats kan meteen verder.',
      docs: [
        { name: 'Technische tekening', src: img('drawing-3-nl'), alt: 'Technische tekening van een voorzetrolluik met een dagmaat van 1.800 bij 1.600 mm en de as en opgerolde lamellen in een kast van 165 mm' },
        { name: 'Stuklijst', src: img('parts-nl'), alt: 'Stuklijst van een rolluik met kast, geleiders, as, 42 lamellen, eindlat en motor van 15 Nm' },
        { name: 'Zaaglijst', src: img('cutting-list-nl'), alt: 'Zaaglijst met de profielen van een project per staaf van 6.000 mm' },
      ],
    },
    { title: 'Insectenhor en zonnepaneel', text: 'Opties die uw klant vaak te laat vraagt, komen vanzelf aan bod. U beslist bij welk systeem ze mogelijk zijn.' },
  ],
  custom: {
    title: 'Uw systemen, uw maten, uw merk',
    text: 'Verkoopt u ook uitvalschermen, pergola’s of horren? Werkt u met een eigen kastprofiel of een prijslijst per dealer? Dat bouwen we mee in. Elke dealer kan de configurator in zijn eigen kleuren krijgen, met zijn aanvragen apart.',
    cta: 'Bereken wat het kost',
  },
  integrationTitle: 'Van aanvraag naar bestelbon in uw eigen systeem',
  integrationText:
    'Elke aanvraag bevat de keuzes en de berekende onderdelen. Die sturen we door naar het pakket waarin u offertes, bestellingen of voorraad beheert, als het een koppeling heeft. Tot dan volstaat een Excelbestand.',
  integrationSystems: SYSTEMS,
  ownerTitle: 'U bent eigenaar, ook van de rekenregels',
  ownerText:
    'Aftrekmaten, grenzen en prijzen zijn de kennis van uw bedrijf. Daarom wordt u eigenaar van uw configurator en krijgt u de volledige broncode. Kies zelf of semanu hem host of uw eigen IT partner.',
  ownCase: {
    title: 'Van vage mail naar volledige aanvraag',
    text: 'Een klant zoekt een rolluik voor een raam van 180 op 160 cm. U ziet wat u weet na zijn mail en wat u weet na onze demo. Die rekent met richtwaarden, uw versie met de fiche van uw leverancier.',
    before: {
      title: 'Per mail: vier open vragen',
      quote: 'Hallo, wat kost een rolluik voor een raam van ongeveer 1m80? We zijn aan het renoveren.',
      rows: ['Hoe hoog is het raam?', 'Kast op de gevel of in de muur?', 'Aluminium of pvc?', 'Is er stroom in de buurt?'],
      result: 'Uw verkoper belt terug of rijdt langs voor hij kan beginnen te rekenen.',
    },
    after: {
      title: 'Via de configurator: alles berekend',
      rows: [
        { name: 'Dagmaat', value: '1.800 x 1.600 mm' },
        { name: 'Systeem', value: 'Voorzetrolluik' },
        { name: 'Kast', value: '165 mm' },
        { name: 'Lamellen', value: '42 x 1.834 mm' },
        { name: 'Motor', value: '15 Nm' },
      ],
      result: 'Uw monteur meet nog één keer na en de bestelling kan vertrekken.',
    },
    steps: [
      {
        title: 'Binnendienst: geen giswerk over maten',
        text: 'Breedte, hoogte, type raam en draairichting staan in elke aanvraag. Wat uw klant vergeet, vraagt de configurator zelf.',
        image: { src: img('dimensions-nl'), alt: 'Stap in de configurator waarin de klant raam, deur of schuifraam kiest en 180 op 160 cm ingeeft' },
      },
      {
        title: 'Werkplaats: zagen met minder afval',
        text: 'De zaaglijst verdeelt alle profielen van een project over staven van zes meter. Bij elke staaf staat hoeveel er overblijft.',
        image: { src: img('cutting-list-nl'), alt: 'Zaaglijst van een project met kast, geleiders, as en eindlat per staaf van 6.000 mm en de rest per staaf' },
      },
      {
        title: 'Digitale toonzaal: een screen uitleggen in tien seconden',
        text: 'Draai het beeld een kwartslag en uw klant ziet hoe het doek in de kast rolt. Dat lukt op een tablet ook bij hem thuis.',
        image: { src: img('zip-nl'), alt: 'Doorsnede van een zip screen met kast en opgerold doek tegen de gevel' },
      },
    ],
    link: 'Lees hoe een offerte een zaaglijst wordt',
    href: '/blog/configurator-to-production',
  },
  faqTitle: 'Wat fabrikanten en installateurs ons vragen',
  faq: [
    {
      q: 'Van wie komen de aftrekmaten en toeslagen?',
      a: 'Van u of van uw leverancier. In onze demo staan richtwaarden. Voor uw versie nemen we de technische fiches van uw kasten, geleiders en lamellen en zetten we elke aftrek om in een regel. Voor de livegang rekenen we samen een reeks bestaande bestellingen na, zodat u ziet dat de uitkomst klopt.',
    },
    {
      q: 'Moet er nog iemand ter plaatse opmeten?',
      a: 'Ja, dat raden we altijd aan. De klant geeft een benadering in en die volstaat voor een offerte. Voor u bestelt of zaagt, meet uw technieker de opening na en past hij de maat aan in hetzelfde project. De kast, de lamellen, de stuklijst en de tekening worden dan vanzelf opnieuw berekend.',
    },
    {
      q: 'Kunnen onze dealers met de rolluikconfigurator werken?',
      a: 'Ja, met de module voor dealers krijgt elke dealer een eigen toegang, een eigen logo en een eigen prijslijst of korting. U ziet welke aanvraag van wie komt. De dealer verkoopt zo alleen wat u echt kunt maken en u hoeft zijn bestelbon niet meer op fouten na te lezen.',
    },
    {
      q: 'Kan de configurator ook een prijs tonen?',
      a: 'Ja, als u dat wilt. We koppelen uw prijslijst aan het systeem, de oppervlakte, de lamel, het doek en de bediening. U kiest of een bezoeker een richtprijs ziet, enkel uw dealer of niemand. Onze demo toont bewust geen prijs, omdat elke fabrikant anders rekent.',
    },
    {
      q: 'Wat met koppelrolluiken en brede raampartijen?',
      a: 'Wordt een opening te breed voor één pantser, dan stelt de configurator een koppelrolluik voor met een middengeleider. Uw klant kiest daarna één motor of twee aparte motoren. Vanaf welke breedte dat gebeurt, legt u zelf vast per lamel, want dat verschilt van leverancier tot leverancier.',
    },
    {
      q: 'Welke bestanden krijgt onze werkplaats?',
      a: 'Een productiefiche per project, een stuklijst en een zaaglijst voor Excel en een tekening met maatlijnen per element. Hebt u een zaagmachine of een ERP die een eigen formaat vraagt, dan maken we dat formaat erbij. U kiest zelf welke van die documenten u nodig hebt en betaalt enkel daarvoor.',
    },
  ],
  finalTitle: 'Stuur ons de fiche van één rolluik',
  finalText: 'Met één technische fiche en uw prijslijst tonen we in een gesprek van een half uur wat uw configurator zou berekenen.',
  finalCta: 'Kies een moment',
  finalSecondary: 'Naar de rekentool',
  tile: { title: 'Rolluiken en screens', text: 'Van dagmaat tot kast, lamellen, doek en motor, met stuklijst en zaaglijst voor de werkplaats.' },
  leavesGroup: { title: 'Zonwering en buitenleven', text: 'Stel pergola’s, zonneschermen en buitenstructuren samen op maat, stof, kleur en montageoptie.' },
  footerName: 'Rolluikconfigurator',
};

const en: ProductPageCopy = {
  media: { video: `${dir}/loop-en.mp4`, poster: img('poster-en') },
  metaTitle: 'Roller shutter and screen configurator for makers',
  metaDescription: 'From the opening in the wall to parts list and cutting list: let customers and dealers design roller shutters and zip screens in 3D. For makers and installers.',
  serviceName: 'Configurator for roller shutters and screens',
  h1: 'Configurator for roller shutters and screens',
  heroSub:
    'Your customer or dealer enters the size of the opening and sees a surface mounted shutter, a built in shutter or a zip screen on the wall in 3D. You receive an enquiry in which box, slats, fabric and motor are already worked out.',
  heroCta: 'Discuss your range',
  heroDemoCta: 'Design one yourself',
  heroImageAlt: 'Configurator for roller shutters and screens with a white surface mounted shutter on a brick wall',
  demo: {
    title: 'From opening to roller shutter in six steps',
    text: 'Pick a facade, enter width and height and compare a shutter with a zip screen. Cut through the wall to see where the box sits. This is our own demo, without prices.',
    button: 'Try it yourself',
    openLink: 'Open the demo in a new tab',
  },
  painTitle: 'Where things go wrong between enquiry and installation',
  pains: [
    {
      title: 'Which size did they measure?',
      today: 'One customer measures the window, the next one the opening. Your office has to ask every time.',
      solution: 'The configurator shows in 3D where to measure from and to, then does the rest of the maths.',
    },
    {
      title: 'The box does not fit',
      today: 'Only on site does it turn out that a window opens outwards or that the cavity has no room for a built in box.',
      solution: 'That question comes first. A system that is not possible stays visible, with the reason next to it.',
    },
    {
      title: 'Too wide for the slat',
      today: 'A salesperson promises PVC but it sags at the chosen width. That becomes a complaint or an expensive replacement.',
      solution: 'Your limits per slat, fabric and control are built in. In the demo, PVC stops at 170 cm.',
    },
    {
      title: 'Typing the same sizes three times',
      today: 'From the email to the quote, from the quote to the order and then once more to the saw.',
      solution: 'The opening is entered once. Every other size follows from it.',
    },
  ],
  featuresTitle: 'What your customer chooses and what you get out of it',
  featuresText: 'A simple choice at the front, the calculation your workshop needs at the back.',
  features: [
    {
      title: 'A section through the wall',
      text: 'Customers see the difference between a surface mounted and a built in shutter without a technical lecture. Box, insulation and lintel are named in the picture.',
      image: { src: img('section-en'), alt: 'Section of a built in roller shutter with facade, insulation, box, rolled up slats and steel lintel' },
    },
    { title: 'The whole house in one project', text: 'Living room, kitchen and bedroom go into one enquiry. An identical window is duplicated with one click.' },
    { title: 'A motor to match the weight', text: 'The configurator weighs the curtain and picks a motor for it. A manual strap disappears once it gets too heavy to pull.' },
    {
      title: 'Colour on their own facade',
      text: 'Brick, render or timber: box and slats appear on a wall that looks like the customer’s own. That makes choosing between anthracite and white a lot faster.',
      image: { src: img('facades-2'), alt: 'Four roller shutters in white, anthracite, black and bronze on red brick, render, timber and dark brick' },
    },
    {
      title: 'Drawing, parts list and cutting list',
      text: 'Every size follows from the opening. Your technician checks instead of draws and your workshop can start right away.',
      docs: [
        { name: 'Technical drawing', src: img('drawing-3-en'), alt: 'Technical drawing of a surface mounted shutter for an opening of 1,800 by 1,600 mm with the shaft and rolled slats in a 165 mm box' },
        { name: 'Parts list', src: img('parts-en'), alt: 'Parts list of a roller shutter with box, guide rails, shaft, 42 slats, bottom slat and 15 Nm motor' },
        { name: 'Cutting list', src: img('cutting-list-en'), alt: 'Cutting list with the profiles of a project per 6,000 mm bar' },
      ],
    },
    { title: 'Insect screen and solar panel', text: 'Options that customers often ask for too late now come up by themselves. You decide for which system they are possible.' },
  ],
  custom: {
    title: 'Your systems, your sizes, your brand',
    text: 'Do you sell awnings, pergolas or fly screens as well? Do you have your own box profile or a price list per dealer? We build that in. Every dealer can have the configurator in their own colours, with their enquiries kept apart.',
    cta: 'Work out the cost',
  },
  integrationTitle: 'From enquiry to order in your own system',
  integrationText:
    'Every enquiry holds the choices and the calculated parts. We pass those on to the package in which you manage quotes, orders or stock, if it can be connected. Until then an Excel file will do.',
  integrationSystems: SYSTEMS,
  ownerTitle: 'You own it, including the calculation rules',
  ownerText:
    'Deductions, limits and prices are what your company knows best. That is why you become the owner of your configurator and receive the complete source code. You choose whether semanu hosts it or your own IT partner.',
  ownCase: {
    title: 'From a vague email to a complete enquiry',
    text: 'A customer needs a roller shutter for a window of 180 by 160 cm. Here is what you know after his email and what you know after our demo. It works with guide values, your version with your supplier’s data sheet.',
    before: {
      title: 'By email: four open questions',
      quote: 'Hello, how much is a roller shutter for a window of about 1.80 m? We are renovating.',
      rows: ['How high is the window?', 'Box on the wall or inside it?', 'Aluminium or PVC?', 'Is there power nearby?'],
      result: 'Your salesperson calls back or drives over before the maths can even start.',
    },
    after: {
      title: 'Configurator: everything calculated',
      rows: [
        { name: 'Opening', value: '1,800 x 1,600 mm' },
        { name: 'System', value: 'Surface mounted' },
        { name: 'Box', value: '165 mm' },
        { name: 'Slats', value: '42 x 1,834 mm' },
        { name: 'Motor', value: '15 Nm' },
      ],
      result: 'Your fitter measures once more and the order can go out.',
    },
    steps: [
      {
        title: 'Office: no guessing about sizes',
        text: 'Width, height, type of window and opening direction are in every enquiry. What the customer forgets, the configurator asks.',
        image: { src: img('dimensions-en'), alt: 'Step in the configurator where the customer picks window, door or sliding door and enters 180 by 160 cm' },
      },
      {
        title: 'Workshop: sawing with less waste',
        text: 'The cutting list spreads all profiles of a project over six metre bars. For every bar it states how much is left.',
        image: { src: img('cutting-list-en'), alt: 'Cutting list of a project with box, guide rails, shaft and bottom slat per 6,000 mm bar and what is left' },
      },
      {
        title: 'Digital showroom: explaining a screen in ten seconds',
        text: 'Turn the view a quarter and the customer sees how the fabric rolls into the box. On a tablet that works at their home as well.',
        image: { src: img('zip-en'), alt: 'Section of a zip screen with box and rolled up fabric against the facade' },
      },
    ],
    link: 'Read how a quote becomes a cutting list',
    href: '/blog/configurator-to-production',
  },
  faqTitle: 'What manufacturers and installers ask us',
  faq: [
    {
      q: 'Where do the deductions and allowances come from?',
      a: 'From you or from your supplier. Our demo uses guide values. For your version we take the data sheets of your boxes, guide rails and slats and turn every deduction into a rule. Before going live we run a series of past orders through it together, so you can see that the result is right.',
    },
    {
      q: 'Does somebody still have to measure on site?',
      a: 'Yes, we always recommend it. The customer enters an estimate and that is enough for a quote. Before you order or saw, your technician measures the opening and corrects the size in the same project. The box, the slats, the parts list and the drawing are then recalculated by themselves.',
    },
    {
      q: 'Can our dealers work with the shutter configurator?',
      a: 'Yes, with the dealer module every dealer gets their own access, their own logo and their own price list or discount. You see which enquiry comes from whom. Dealers can only sell what you can really make and you no longer have to check their order forms for mistakes.',
    },
    {
      q: 'Can the configurator show a price as well?',
      a: 'Yes, if you want it to. We link your price list to the system, the surface area, the slat, the fabric and the control. You choose whether a visitor sees an indicative price, only your dealer does or nobody. Our demo deliberately shows no price, because every manufacturer calculates differently.',
    },
    {
      q: 'What about coupled shutters and wide window walls?',
      a: 'If an opening is too wide for one curtain, the configurator suggests a coupled shutter with a centre guide rail. The customer then picks one motor or two separate motors. You set the width at which that happens for each slat yourself, because it differs from supplier to supplier.',
    },
    {
      q: 'Which files does our workshop receive?',
      a: 'A production sheet per project, a parts list and a cutting list for Excel and a drawing with dimensions per element. If your saw or your ERP needs its own format, we add that format. You choose which of those documents you need and only pay for those.',
    },
  ],
  finalTitle: 'Send us the data sheet of one shutter',
  finalText: 'With one data sheet and your price list we can show you in a half hour call what your configurator would calculate.',
  finalCta: 'Pick a time',
  finalSecondary: 'To the price calculator',
  tile: { title: 'Roller shutters and screens', text: 'From the opening to box, slats, fabric and motor, with a parts list and cutting list for the workshop.' },
  leavesGroup: { title: 'Sun shading and outdoor living', text: 'Compose pergolas, awnings and outdoor structures by size, fabric, colour and mounting option.' },
  footerName: 'Shutter configurator',
};

export const SHUTTERS: ProductPage = {
  slug: 'roller-shutters-screens',
  approved: false, // on staging only until Tom approves; planned for 18 January 2027
  media: { video: `${dir}/loop.mp4`, poster: img('poster') },
  // Our own demo without a brand (semanu-ops/configurators/shutters builds semanu-ops/www/rolluikconfigurator-418).
  demo: { src: '/rolluikconfigurator-418/', posters: { wide: `${dir}/demo.webp`, phone: `${dir}/demo-phone.webp` } },
  copy: { nl, en },
};
