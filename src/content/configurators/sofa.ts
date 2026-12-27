import { SOFA_TRANSLATIONS } from './sofaCopy';
import type { ProductPage } from './types';

// 3D configurator for sofas. This page owns "3D-configurator voor sofa's" and
// "sofa/zitbank samenstellen in 3D". The general page owns "3D-productconfigurator
// laten bouwen", the blog 3d-configurator-cost owns "wat kost een 3D-configurator".
//
// Sources: the shapes, fabrics, dimensions and example prices are those of our own
// demo (semanu-ops/configurators/sofa). The systems are the ones on the general
// configurator page (confirmed by Tom, December 2026), the case is that same demo and the
// optional parts are the ones of the price calculator (configuratorCopy.ts).
export const SOFA: ProductPage = {
  slug: 'sofa',
  approved: true, // Tom, 27 December 2026
  media: { video: '/configurators/sofa/loop.mp4', poster: '/configurators/sofa/poster.jpg' },
  // Our own demo without a brand (semanu-ops/www/zetelconfigurator-765).
  demo: {
    src: '/zetelconfigurator-765/',
    marker: '#app',
    posters: { wide: '/configurators/sofa/demo.webp', phone: '/configurators/sofa/demo-phone.webp' },
  },
  copy: {
    nl: {
      metaTitle: '3D-configurator voor sofa’s en zitbanken',
      metaDescription:
        'Laat klanten hun sofa zelf samenstellen in 3D, met opstelling, stof, afmetingen en richtprijs. Voor meubelmerken, fabrikanten en retailers.',
      serviceName: '3D-configurator voor sofa’s',
      h1: '3D\u2011configurator voor sofa’s',
      heroSub:
        'Met een 3D-configurator voor sofa’s stelt uw klant op uw website zelf zijn zitbank samen en ziet hij meteen een richtprijs. Als meubelmerk, fabrikant of retailer krijgt u aanvragen waarin opstelling, stof en afmetingen al vastliggen.',
      heroCta: 'Plan een demo',
      heroDemoCta: 'Probeer hem zelf',
      heroImageAlt: '3D-configurator voor sofa’s met vijf opstellingen, vijf stoffen, afmetingen en een richtprijs',
      // 62%: median share of phone sessions of 85 home and furniture shops, Littledata, 21 Sep to 19 Dec 2026.
      // Not our own clients' numbers: our terms (article 18) keep those for the client.
      // 40%: "over 40%" more for a self-designed T-shirt than for the same design ready-made (6.85 against 4.75 euro,
      // study 2, 114 students). Franke, Schreier and Kaiser, Management Science 56(1), 2010. Not about sofas: say so.
      // Conversion figures for 3D (Shopify, Threekit, Cylindo) come from sellers of such software: not used.
      facts: {
        title: 'Een nieuw verkoopkanaal op al uw platformen',
        items: [
          { value: '62%', label: 'van de bezoeken aan webshops voor wonen en meubelen komt van een smartphone' },
          { value: '1', label: 'oplossing voor smartphone, tablet, computer en het scherm in uw winkel, zonder app' },
          { value: '40%', label: 'meer zijn klanten bereid te betalen voor een product dat ze zelf hebben ontworpen' },
        ],
        notes: [
          { text: '62%: mediaan van 85 webshops, september tot december 2026.', label: 'Bron: Littledata', href: 'https://www.littledata.io/benchmarks/mobile-traffic-share' },
          { text: '40%: experiment met T-shirts, vergeleken met hetzelfde ontwerp kant-en-klaar.', label: 'Bron: Management Science, 2010', href: 'https://doi.org/10.1287/mnsc.1090.1077' },
        ],
      },
      demo: {
        title: 'Stel zelf een sofa samen',
        text: 'Kies een opstelling, zet de longchair of de hoek links of rechts en wissel van stof. De afmetingen in centimeter en de richtprijs passen zich meteen aan. Het is een demo zonder merk, met voorbeeldprijzen.',
        button: 'Start de demo',
        frameTitle: 'Demo van de 3D-configurator voor sofa’s',
        openLink: 'Open de demo in een nieuw tabblad',
      },
      painTitle: 'Waarom sofa’s verkopen zoveel uitleg vraagt',
      pains: [
        {
          title: 'Een stofstaal is klein',
          today: 'Uw klant houdt een staaltje vast en moet zich de hele hoekbank voorstellen.',
          solution: 'In 3D ziet hij de stof op de volledige sofa, in de opstelling die hij gekozen heeft.',
        },
        {
          title: 'Links of rechts?',
          today: 'Een longchair aan de verkeerde kant valt soms pas bij de levering op.',
          solution: 'Uw klant draait de sofa rond en ziet voor hij bestelt aan welke kant de longchair staat.',
        },
        {
          title: 'Te veel combinaties voor foto’s',
          today: 'Elke nieuwe stof of opstelling vraagt weer een foto of een render.',
          solution: 'U voegt een stof één keer toe en ze werkt op elk element van uw collectie.',
        },
        {
          title: 'Realtime prijzen',
          today: 'Elementen, stofgroep en opties bepalen samen de prijs. Nu wacht uw klant op een mail van uw verkoper.',
          solution: 'De configurator rekent met uw prijsregels en past de prijs bij elke keuze meteen aan.',
        },
      ],
      featuresTitle: 'Wat uw sofaconfigurator kan',
      featuresText: 'Kies de onderdelen die bij uw collectie passen. Wat er niet bij staat, maken we op maat.',
      features: [
        {
          title: 'Modulair samenstellen',
          text: 'Uw klant combineert zitelementen, hoeken en longchairs. Wat u niet maakt, kan hij ook niet kiezen.',
          image: { src: '/configurators/sofa/layouts-full.jpg', alt: 'Sofa met twee longchairs in linnen, 420 bij 190 cm' },
        },
        { title: 'Offerte als pdf', text: 'Klant en verkoper krijgen dezelfde samenstelling op papier, met maten, stof en prijs.' },
        { title: 'Stuklijst voor het atelier', text: 'De gekozen elementen, poten en stof komen op een stuklijst voor aankoop en productie.' },
        {
          title: 'Stoffen met structuur',
          text: 'Elke stof krijgt haar eigen textuur en haar eigen stofgroep. Kiest uw klant een duurdere stof, dan past de prijs zich aan.',
          image: { src: '/configurators/sofa/fabric-swatch.jpg', alt: 'Lap chenille van dichtbij, met zichtbare weefstructuur en een omgeslagen hoek' },
        },
        {
          title: 'Afmetingen in beeld',
          text: 'Breedte en diepte staan bij de sofa zelf. Uw klant weet dus of ze in zijn woonkamer past.',
          image: { src: '/configurators/sofa/dimensions-full.jpg', alt: 'Sofa in U-vorm in wol met de afmetingen 390 bij 305 cm' },
        },
        { title: 'Bekijken in de woonkamer', text: 'Met AR zet uw klant de sofa via zijn smartphone op ware grootte in de kamer.' },
      ],
      custom: {
        title: 'Bereken uw configurator op maat',
        text: 'Wij bouwen uw configurator rond uw collectie, uw prijsregels en uw huisstijl. Wilt u een functie die hier niet staat, zoals een keuze voor poten en kussens, een eigen kortingsregel of een prijslijst per dealer? Dan maken we ze voor u.',
        cta: 'Bereken uw richtprijs',
      },
      integrationTitle: 'Past in uw webshop en uw ERP',
      integrationText:
        'De configurator draait in uw bestaande website of webshop. Samenstelling, prijs en klantgegevens gaan via een koppeling naar uw ERP, PIM of CRM, zolang dat systeem een koppeling toelaat.',
      integrationSystems: ['Shopify', 'WooCommerce', 'Odoo', 'Exact', 'Microsoft Dynamics', 'SAP', 'HubSpot', 'Salesforce'],
      ownerTitle: 'De sofaconfigurator is van u',
      ownerText:
        'De configurator die wij voor u bouwen is van u, met de volledige broncode. U host hem zelf of laat de hosting en het onderhoud aan semanu over.',
      // What it brings the company, with our own demo as example: no sofa client to show yet. Seven glb files in
      // semanu-ops/configurators/sofa/src/assets; a new fabric adds eight sofas (five shapes, three left and right).
      ownCase: {
        title: 'Wat levert een sofaconfigurator u op?',
        text: 'Dezelfde klant wil dezelfde sofa. De ene keer vraagt hij ze per mail, de andere keer stelt hij ze eerst zelf samen. Het voorbeeld komt uit onze eigen demo op deze pagina, met voorbeeldprijzen.',
        before: {
          title: 'Aanvraag per mail',
          quote: 'Dag, hebben jullie die grote sofa ook in een ruwe witte stof? En wat kost ze dan?',
          rows: ['Welke sofa bedoelt hij?', 'Longchair links of rechts?', 'Hoe groot mag ze zijn?', 'Welke stof is dat precies?'],
          result: 'Uw verkoper stelt eerst vier vragen en zoekt dan de prijs op.',
        },
        after: {
          title: 'Aanvraag uit de configurator',
          rows: [
            { name: 'Opstelling', value: 'Longchair rechts' },
            { name: 'Stof', value: 'Bouclé' },
            { name: 'Afmetingen', value: '320 x 190 cm' },
            { name: 'Richtprijs', value: '€4.296' },
          ],
          result: 'Uw verkoper kan meteen een offerte maken.',
        },
        steps: [
          {
            title: 'Verkoop: meer tijd voor advies',
            text: 'Uw klant kent de richtprijs al voor hij contact opneemt. Uw verkoper praat dus over zitcomfort en levering in plaats van over maten en prijslijsten.',
            image: { src: '/configurators/sofa/poster.jpg', alt: 'De sofaconfigurator met opstellingen, stoffen, afmetingen en richtprijs' },
          },
          {
            title: 'Atelier: maken wat verkocht is',
            text: 'Een sofa die u niet maakt, kan niemand samenstellen. De gekozen elementen gaan naar de stuklijst. Niemand typt ze nog over uit een mail.',
            image: { src: '/configurators/sofa/elements.jpg', alt: 'De zeven losse 3D-elementen van de sofa: twee hoeken, drie zitelementen en twee longchairs' },
          },
          {
            title: 'Collectie: nieuwe stof zonder fotoshoot',
            text: 'In de demo vormen zeven elementen en vijf stoffen samen veertig sofa’s. Eén scan van een nieuwe stof voegt er meteen acht toe.',
            image: { src: '/configurators/sofa/swatches.jpg', alt: 'Vijf stofstalen naast elkaar: wol, fluweel, linnen, bouclé en chenille' },
          },
        ],
        link: 'Bekijk wat we voor klanten bouwden',
        href: '/references',
      },
      faqTitle: 'Veelgestelde vragen over een sofaconfigurator',
      faq: [
        {
          q: 'Kan een klant onmogelijke combinaties van elementen kiezen?',
          a: 'Nee, de configurator toont alleen combinaties die u ook echt maakt. Vooraf leggen we samen vast welke zitelementen, hoeken en longchairs op elkaar aansluiten en wat links of rechts kan. Die regels zitten in de configurator, zodat uw verkoper een samenstelling niet meer op haalbaarheid moet nakijken.',
        },
        {
          q: 'Kunnen jullie de sofaconfigurator aanpassen aan onze wensen?',
          a: 'Ja, u krijgt een configurator op maat. We bouwen hem rond uw collectie, uw prijsregels en uw huisstijl. Hebt u een functie nodig die niet op deze pagina staat, dan maken we die voor u. Ook als uw configurator al online staat, voegen we nieuwe functies toe. U kent vooraf de prijs.',
        },
        {
          q: 'Hoe rekent de configurator met stofgroepen?',
          a: 'Elke stof hangt aan een stofgroep en elke stofgroep heeft per element een eigen prijs of toeslag. Kiest uw klant een andere stof, dan rekent de configurator de volledige sofa opnieuw uit. U bezorgt ons uw prijslijst en wij zetten uw regels om. Wijzigt een prijs, dan past u die aan.',
        },
        {
          q: 'Hebben we 3D-modellen van onze sofa’s nodig?',
          a: 'Nee, dat hoeft niet. Hebt u al 3D-modellen, bijvoorbeeld in STEP, OBJ of GLB, dan gebruiken we die. Hebt u ze niet, dan maken wij ze aan de hand van uw tekeningen en foto’s. Daarvoor krijgt u een aparte prijs. We werken per element, zodat één model in meerdere opstellingen terugkomt.',
        },
        {
          q: 'Hoe komen onze eigen stoffen in de configurator?',
          a: 'Via een scherpe foto of scan van elke stof. Daarvan maken we een textuur die zich over de hele sofa herhaalt, met de structuur van bijvoorbeeld bouclé of chenille. Een kleur op een scherm wijkt altijd wat af van de echte stof. Een staal opsturen blijft dus een goed idee.',
        },
        {
          q: 'Werkt de sofaconfigurator ook in de winkel?',
          a: 'Ja, dezelfde configurator werkt op een computer, een tablet en een smartphone. In de winkel stelt de verkoper de sofa samen met de klant op een tablet of een groot scherm. Thuis kan de klant op uw website zelf verder kijken. Zo hoeft niet elke opstelling in uw showroom te staan.',
        },
        {
          q: 'Wat bepaalt de prijs van een sofaconfigurator?',
          a: 'Vooral de afmetingen en de onderdelen die u kiest. Een sofa uit vaste elementen kost minder dan een sofa waarvan de klant elke maat vrij ingeeft. Een stuklijst, AR of een koppeling met uw ERP komt daarbij. Met de calculator op onze algemene pagina over 3D-configuratoren ziet u meteen een richtprijs.',
        },
      ],
      finalTitle: 'Begin met één sofa uit uw collectie',
      finalText: 'Toon ons één model en de stoffen die erbij horen. In een gesprek van 30 minuten bekijken we wat uw configurator moet kunnen.',
      finalCta: 'Plan een demo',
      finalSecondary: 'Bereken uw richtprijs',
      tile: { title: 'Sofa’s', text: 'Laat klanten opstelling, stof en longchair kiezen en toon meteen de afmetingen en de richtprijs.' },
      leavesGroup: {
        title: 'Meubel en interieur',
        text: 'Configureer tafels, kasten en volledige interieurs op model, materiaal, kleur en afmetingen.',
      },
      footerName: 'Sofaconfigurator',
    },
    ...SOFA_TRANSLATIONS,
  },
};
