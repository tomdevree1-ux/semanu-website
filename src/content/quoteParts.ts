import type { ConfPart } from './configuratorBuilder';
import type { QuoteLang } from '@/lib/quote/input';

// What each part of a configurator does, in one or two sentences (Tom, 27 December 2026).
// Generic on purpose: the details differ per client and are agreed in the analysis. These
// texts also go into the specifications of the order form, so never promise a number, a
// format or a term here.

export type PartTexts = {
  families: string;
  logic: string;
  languages: string;
  integrations: string;
  /** Under an article line that settles something on request and has no text of its own. */
  settles: { models: string; migration: string; reporting: string };
  /** After an item on request: it is not in the total yet. */
  onTop: string;
  /** After an item that was on request and has a price now. */
  inTotal: string;
  parts: Record<ConfPart, string>;
};

export const PART_TEXTS: Record<QuoteLang, PartTexts> = {
  nl: {
    onTop: 'De prijs krijgt u op aanvraag en komt nog bij het totaal hieronder.',
    inTotal: 'Deze prijs zit in het totaal hieronder.',
    families: 'We leggen samen vast welke modellen, materialen en kleuren uw klant kan kiezen en welke combinaties mogelijk zijn.',
    logic: 'De prijs rekent mee met elke keuze van uw klant, volgens uw prijslijst en uw regels.',
    languages: 'Uw klant kiest zelf in welke taal hij de configurator gebruikt.',
    integrations: 'Gegevens gaan automatisch naar uw andere software. U hoeft ze niet meer over te typen.',
    settles: {
      models: 'Wij maken de 3D-modellen aan de hand van uw tekeningen en foto’s.',
      migration: 'Wij zetten de afgesproken gegevens uit uw huidige systeem over en controleren het resultaat samen met u.',
      reporting: 'Overzichten met de cijfers die we samen hebben vastgelegd.',
    },
    parts: {
      quote: 'Uw klant en/of uw verkoper krijgt de samenstelling op papier, met keuzes, afmetingen en prijs, in uw huisstijl.',
      bom: 'Alle onderdelen en aantallen van de gekozen samenstelling, voor aankoop en productie.',
      cutlist: 'De stukken die gezaagd moeten worden, met hun afmetingen en aantallen.',
      drawing: 'Een tekening met maten van de gekozen samenstelling, voor uw werkvoorbereiding.',
      cad: 'Een bestand voor uw tekenprogramma of uw machine, in een formaat dat we samen afspreken.',
      foundation: 'Een plan dat toont waar de fundering komt, met de maten.',
      siteplan: 'Een plan dat toont waar het product op het perceel komt, als voorbereiding om eenvoudig een bouwvergunning aan te vragen.',
      plumbing: 'Een plan met de plaats van de aansluitingen voor water en afvoer.',
      electrical: 'Een plan met de plaats van stopcontacten, schakelaars en lichtpunten.',
      admin: 'Uw team vindt elk project terug, met alle versies en de gegevens van de klant.',
      dealers: 'Elke dealer heeft een eigen login en maakt zelf samenstellingen en offertes voor zijn klanten.',
      ar: 'Uw klant zet het product via zijn smartphone of tablet op ware grootte in zijn eigen ruimte, op toestellen die dat ondersteunen.',
      shop: 'Uw klant bestelt en betaalt meteen wat hij heeft samengesteld.',
    },
  },
  en: {
    onTop: 'The price is on request and comes on top of the total below.',
    inTotal: 'This price is part of the total below.',
    families: 'Together we decide which models, materials and colours your customer can choose and which combinations are possible.',
    logic: 'The price follows every choice your customer makes, based on your price list and your rules.',
    languages: 'Your customer chooses the language of the configurator.',
    integrations: 'Data goes to your other software automatically. You no longer have to retype it.',
    settles: {
      models: 'We make the 3D models from your drawings and photos.',
      migration: 'We move the agreed data from your current system and check the result together with you.',
      reporting: 'Overviews with the figures we agreed on together.',
    },
    parts: {
      quote: 'Your customer and/or your salesperson gets the design on paper, with choices, dimensions and price, in your house style.',
      bom: 'All parts and quantities of the chosen design, for purchasing and production.',
      cutlist: 'The pieces that have to be cut, with their dimensions and quantities.',
      drawing: 'A dimensioned drawing of the chosen design, for your work preparation.',
      cad: 'A file for your drawing software or your machine, in a format we agree on together.',
      foundation: 'A plan that shows where the foundation goes, with dimensions.',
      siteplan: 'A plan that shows where the product stands on the plot, as preparation for an easy building permit application.',
      plumbing: 'A plan with the position of the water and drain connections.',
      electrical: 'A plan with the position of sockets, switches and lights.',
      admin: 'Your team finds every project, with all versions and the details of the customer.',
      dealers: 'Every dealer has a login and makes designs and quotes for their own customers.',
      ar: 'Your customer places the product at full size in their own space with a smartphone or tablet, on devices that support it.',
      shop: 'Your customer orders and pays for the design straight away.',
    },
  },
  de: {
    onTop: 'Der Preis ist auf Anfrage und kommt zum Gesamtbetrag unten noch hinzu.',
    inTotal: 'Dieser Preis ist im Gesamtbetrag unten enthalten.',
    families: 'Gemeinsam legen wir fest, welche Modelle, Materialien und Farben Ihr Kunde wählen kann und welche Kombinationen möglich sind.',
    logic: 'Der Preis rechnet bei jeder Auswahl Ihres Kunden mit, nach Ihrer Preisliste und Ihren Regeln.',
    languages: 'Ihr Kunde wählt selbst, in welcher Sprache er den Konfigurator nutzt.',
    integrations: 'Daten gehen automatisch an Ihre andere Software. Sie müssen sie nicht mehr abtippen.',
    settles: {
      models: 'Wir erstellen die 3D-Modelle anhand Ihrer Zeichnungen und Fotos.',
      migration: 'Wir übertragen die vereinbarten Daten aus Ihrem heutigen System und prüfen das Ergebnis gemeinsam mit Ihnen.',
      reporting: 'Übersichten mit den Zahlen, die wir gemeinsam festgelegt haben.',
    },
    parts: {
      quote: 'Ihr Kunde und/oder Ihr Verkäufer erhält die Zusammenstellung auf Papier, mit Auswahl, Abmessungen und Preis, in Ihrem Design.',
      bom: 'Alle Teile und Mengen der gewählten Zusammenstellung, für Einkauf und Produktion.',
      cutlist: 'Die Teile, die zugeschnitten werden, mit Abmessungen und Stückzahlen.',
      drawing: 'Eine bemaßte Zeichnung der gewählten Zusammenstellung, für Ihre Arbeitsvorbereitung.',
      cad: 'Eine Datei für Ihr Zeichenprogramm oder Ihre Maschine, in einem Format, das wir gemeinsam festlegen.',
      foundation: 'Ein Plan, der zeigt, wo das Fundament liegt, mit Maßen.',
      siteplan: 'Ein Plan, der zeigt, wo das Produkt auf dem Grundstück steht, als Vorbereitung für einen einfachen Bauantrag.',
      plumbing: 'Ein Plan mit der Lage der Anschlüsse für Wasser und Abwasser.',
      electrical: 'Ein Plan mit der Lage von Steckdosen, Schaltern und Leuchten.',
      admin: 'Ihr Team findet jedes Projekt wieder, mit allen Versionen und den Daten des Kunden.',
      dealers: 'Jeder Händler hat einen eigenen Zugang und erstellt selbst Zusammenstellungen und Angebote für seine Kunden.',
      ar: 'Ihr Kunde stellt das Produkt per Smartphone oder Tablet in Originalgröße in seinen eigenen Raum, auf Geräten, die das unterstützen.',
      shop: 'Ihr Kunde bestellt und bezahlt seine Zusammenstellung sofort.',
    },
  },
  fr: {
    onTop: 'Le prix est sur demande et s’ajoute au total ci-dessous.',
    inTotal: 'Ce prix est compris dans le total ci-dessous.',
    families: 'Nous définissons ensemble les modèles, les matériaux et les couleurs au choix de votre client et les combinaisons possibles.',
    logic: 'Le prix suit chaque choix de votre client, selon votre liste de prix et vos règles.',
    languages: 'Votre client choisit lui-même la langue du configurateur.',
    integrations: 'Les données partent automatiquement vers vos autres logiciels. Vous ne devez plus les ressaisir.',
    settles: {
      models: 'Nous réalisons les modèles 3D à partir de vos dessins et de vos photos.',
      migration: 'Nous transférons les données convenues depuis votre système actuel et vérifions le résultat avec vous.',
      reporting: 'Des tableaux avec les chiffres que nous avons définis ensemble.',
    },
    parts: {
      quote: 'Votre client et/ou votre vendeur reçoit la composition sur papier, avec les choix, les dimensions et le prix, dans votre style.',
      bom: 'Toutes les pièces et les quantités de la composition choisie, pour l’achat et la production.',
      cutlist: 'Les pièces à découper, avec leurs dimensions et leurs quantités.',
      drawing: 'Un dessin coté de la composition choisie, pour votre préparation du travail.',
      cad: 'Un fichier pour votre logiciel de dessin ou votre machine, dans un format que nous fixons ensemble.',
      foundation: 'Un plan qui montre l’emplacement de la fondation, avec les dimensions.',
      siteplan: 'Un plan qui montre l’emplacement du produit sur le terrain, pour préparer facilement la demande de permis de construire.',
      plumbing: 'Un plan avec l’emplacement des raccordements d’eau et d’évacuation.',
      electrical: 'Un plan avec l’emplacement des prises, des interrupteurs et des points lumineux.',
      admin: 'Votre équipe retrouve chaque projet, avec toutes les versions et les données du client.',
      dealers: 'Chaque revendeur a son propre accès et crée lui-même des compositions et des devis pour ses clients.',
      ar: 'Votre client place le produit en taille réelle dans son propre espace avec son smartphone ou sa tablette, sur les appareils compatibles.',
      shop: 'Votre client commande et paie aussitôt sa composition.',
    },
  },
  es: {
    onTop: 'El precio es a consultar y se suma al total de abajo.',
    inTotal: 'Este precio está incluido en el total de abajo.',
    families: 'Definimos juntos qué modelos, materiales y colores puede elegir su cliente y qué combinaciones son posibles.',
    logic: 'El precio se calcula con cada elección de su cliente, según su lista de precios y sus reglas.',
    languages: 'Su cliente elige en qué idioma usa el configurador.',
    integrations: 'Los datos pasan automáticamente a sus otros programas. Ya no hace falta volver a teclearlos.',
    settles: {
      models: 'Creamos los modelos 3D a partir de sus planos y fotos.',
      migration: 'Trasladamos los datos acordados desde su sistema actual y comprobamos el resultado con usted.',
      reporting: 'Informes con las cifras que hemos definido juntos.',
    },
    parts: {
      quote: 'Su cliente y/o su vendedor recibe la composición en papel, con opciones, medidas y precio, con su imagen de marca.',
      bom: 'Todas las piezas y cantidades de la composición elegida, para compras y producción.',
      cutlist: 'Las piezas que hay que cortar, con sus medidas y cantidades.',
      drawing: 'Un plano acotado de la composición elegida, para su preparación del trabajo.',
      cad: 'Un archivo para su programa de dibujo o su máquina, en un formato que acordamos juntos.',
      foundation: 'Un plano que muestra dónde va la cimentación, con medidas.',
      siteplan: 'Un plano que muestra dónde se coloca el producto en la parcela, como preparación para solicitar fácilmente la licencia de obra.',
      plumbing: 'Un plano con la posición de las tomas de agua y los desagües.',
      electrical: 'Un plano con la posición de enchufes, interruptores y puntos de luz.',
      admin: 'Su equipo encuentra cada proyecto, con todas las versiones y los datos del cliente.',
      dealers: 'Cada distribuidor tiene su propio acceso y crea composiciones y presupuestos para sus clientes.',
      ar: 'Su cliente coloca el producto a tamaño real en su propio espacio con su móvil o tableta, en dispositivos compatibles.',
      shop: 'Su cliente pide y paga al momento lo que ha compuesto.',
    },
  },
};
