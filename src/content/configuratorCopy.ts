// Texts of the 3D configurator price builder in the five site languages.
import type { ConfGroup, ConfPart, ConfSize } from './configuratorBuilder';

type Option = { name: string; text: string };
export type ConfCopy = {
  cta: string;
  title: string;
  sizeTitle: string;
  sizes: Record<ConfSize, Option>;
  modelsTitle: string;
  modelsYes: Option;
  modelsNo: Option;
  /** Shown instead of the models question with free sizes. */
  modelsFree: string;
  familiesLabel: string;
  familiesHint: string;
  productsLabel: string;
  productsHint: string;
  partsTitle: string;
  included: string;
  includedItems: string[];
  groups: Record<ConfGroup, string>;
  parts: Record<ConfPart, string>;
  dealersLabel: string;
  languages: string;
  integrations: string;
  less: string;
  more: string;
  hostingTitle: string;
  hostingText: string;
  hostYes: Option;
  hostNo: Option;
  perMonth: string;
  noMonthly: string;
  next: string;
  back: string;
  openForm: string;
  summaryTitle: string;
  start: string;
  product: string;
  products: string;
  families: string;
  priceLabel: string;
  priceOnce: string;
  priceHosting: string;
  priceModels: string;
  /** Says that the amount is an estimate. */
  indicative: string;
  formTitle: string;
  formText: string;
  productField: string;
  productPlaceholder: string;
  extra: string;
  extraPlaceholder: string;
  okTitle: string;
  okText: string;
};

export const CONFIGURATOR_COPY: Record<'nl' | 'en' | 'de' | 'fr' | 'es', ConfCopy> = {
  nl: {
    cta: 'Bereken uw prijs',
    title: 'Bereken de richtprijs van uw 3D\u2011configurator',
    sizeTitle: 'Hoe kiest uw klant de afmetingen?',
    sizes: {
      fixed: { name: 'Vaste afmetingen', text: 'Uw klant kiest uit maten die u vooraf bepaalt, zoals 120, 160 of 200 cm. Kleuren, materialen en opties blijven vrij te kiezen.' },
      free: { name: 'Vrije afmetingen', text: 'Uw klant geeft zelf de maten in, tot op de millimeter. Het 3D-model, de prijs, de stuklijst en de tekeningen rekenen mee. Dat vraagt meer werk en daarom ligt de prijs hoger.' },
    },
    modelsTitle: 'Hebt u al 3D-modellen van uw producten?',
    modelsYes: { name: 'Ja, wij hebben 3D-modellen', text: 'U bezorgt ons de bestanden, bijvoorbeeld STEP, OBJ of GLB.' },
    modelsNo: { name: 'Nee, nog niet', text: 'Wij kunnen de 3D-modellen voor u maken. Dat is een prijs op aanvraag, want die hangt af van uw producten.' },
    modelsFree: 'Bij vrije afmetingen bouwen wij het 3D-model zelf op, zodat het kan meerekenen. Uw tekeningen of een voorbeeldmodel zijn ons vertrekpunt.',
    familiesLabel: 'Hoeveel productfamilies hebt u?',
    familiesHint: 'Een familie is een productgroep met een eigen opbouw, zoals tuinkamers of carports.',
    productsLabel: 'Hoeveel modellen wilt u in totaal aanbieden?',
    productsHint: 'Binnen de familie tuinkamers zijn een plat dak en een zadeldak bijvoorbeeld twee modellen. Kleuren en opties tellen niet mee.',
    partsTitle: 'Wat moet uw configurator kunnen?',
    included: 'Inbegrepen',
    includedItems: ['3D-weergave', 'Prijs tijdens het samenstellen', 'Productieregels', 'Offerteaanvraag per mail', 'Twee talen'],
    groups: { documents: 'Documenten', plans: 'Plannen', sales: 'Verkoop en beheer' },
    parts: {
      quote: 'Prijsofferte als pdf', bom: 'Stuklijst', cutlist: 'Zaaglijst', drawing: 'Technische tekening', cad: 'CAD- of CNC-bestand',
      foundation: 'Funderingsplan', siteplan: 'Inplantingsplan', plumbing: 'Sanitair plan', electrical: 'Elektriciteitsplan',
      admin: 'Adminpaneel met projecten en versies', dealers: 'Dealermodule', ar: 'Bekijken in uw ruimte (AR)', shop: 'Online bestellen en betalen',
    },
    dealersLabel: 'Aantal dealers',
    languages: 'Extra talen',
    integrations: 'Koppelingen met webshop, CRM of ERP',
    less: 'Minder', more: 'Meer',
    hostingTitle: 'Wenst u een SLA, onderhoud en serverhosting via SEMANU?',
    hostingText: 'U wordt in beide gevallen eigenaar van uw configurator. Later wisselen kan ook.',
    hostYes: { name: 'Ja, SEMANU regelt het', text: 'Hosting in de EU, back-ups, beveiligingsupdates, onderhoud en een SLA.' },
    hostNo: { name: 'Nee, wij regelen het zelf', text: 'U host de configurator in uw eigen omgeving en zorgt zelf voor het onderhoud.' },
    perMonth: '{price} per maand', noMonthly: 'Geen maandbedrag',
    next: 'Volgende', back: 'Vorige', openForm: 'Offerte aanvragen',
    summaryTitle: 'Uw configurator',
    start: 'Kies hoe uw klant de afmetingen bepaalt. Daarna ziet u meteen uw richtprijs.',
    product: 'model', products: 'modellen', families: 'productfamilies',
    priceLabel: 'Richtprijs', priceOnce: 'eenmalig, exclusief btw',
    priceHosting: 'plus {price} per maand voor hosting en SLA',
    priceModels: 'exclusief het maken van 3D-modellen, prijs op aanvraag',
    indicative: 'Dit is een richtprijs. De definitieve prijs staat in uw offerte.',
    formTitle: 'Offerte aanvragen',
    formText: 'Uw keuze gaat automatisch mee. Wij bekijken uw product en maken daarna een offerte op maat.',
    productField: 'Welk product wilt u laten configureren?',
    productPlaceholder: 'Bijvoorbeeld tuinkamers, trappen of kasten op maat',
    extra: 'Wat moet uw configurator zeker kunnen? (optioneel)',
    extraPlaceholder: 'Bijvoorbeeld: onze dealers willen hun eigen marge instellen.',
    okTitle: 'Bedankt voor uw aanvraag!',
    okText: 'We hebben uw keuze goed ontvangen en nemen persoonlijk contact met u op.',
  },
  en: {
    cta: 'Calculate your price',
    title: 'Calculate the indicative price of your 3D configurator',
    sizeTitle: 'How does your customer choose the dimensions?',
    sizes: {
      fixed: { name: 'Fixed dimensions', text: 'Your customer picks from sizes you set in advance, such as 120, 160 or 200 cm. Colours, materials and options stay free to choose.' },
      free: { name: 'Free dimensions', text: 'Your customer enters the dimensions, down to the millimetre. The 3D model, the price, the bill of materials and the drawings follow. That takes more work, which is why the price is higher.' },
    },
    modelsTitle: 'Do you already have 3D models of your products?',
    modelsYes: { name: 'Yes, we have 3D models', text: 'You send us the files, for example STEP, OBJ or GLB.' },
    modelsNo: { name: 'No, not yet', text: 'We can make the 3D models for you. That price is on request, because it depends on your products.' },
    modelsFree: 'With free dimensions we build the 3D model ourselves so it can follow every size. Your drawings or a sample model are our starting point.',
    familiesLabel: 'How many product families do you have?',
    familiesHint: 'A family is a product group with its own structure, such as garden rooms or carports.',
    productsLabel: 'How many models do you want to offer in total?',
    productsHint: 'Within garden rooms, for example, a flat roof and a gable roof are two models. Colours and options do not count.',
    partsTitle: 'What should your configurator do?',
    included: 'Included',
    includedItems: ['3D view', 'Price while configuring', 'Production rules', 'Quote request by email', 'Two languages'],
    groups: { documents: 'Documents', plans: 'Plans', sales: 'Sales and management' },
    parts: {
      quote: 'Quote as PDF', bom: 'Bill of materials', cutlist: 'Cutting list', drawing: 'Technical drawing', cad: 'CAD or CNC file',
      foundation: 'Foundation plan', siteplan: 'Site plan', plumbing: 'Plumbing plan', electrical: 'Electrical plan',
      admin: 'Admin panel with projects and versions', dealers: 'Dealer module', ar: 'View in your space (AR)', shop: 'Online ordering and payment',
    },
    dealersLabel: 'Number of dealers',
    languages: 'Extra languages',
    integrations: 'Integrations with webshop, CRM or ERP',
    less: 'Fewer', more: 'More',
    hostingTitle: 'Would you like SEMANU to handle the SLA, maintenance and hosting?',
    hostingText: 'Either way you own your configurator. You can switch later.',
    hostYes: { name: 'Yes, SEMANU takes care of it', text: 'Hosting in the EU, backups, security updates, maintenance and an SLA.' },
    hostNo: { name: 'No, we do it ourselves', text: 'You host the configurator in your own environment and look after the maintenance.' },
    perMonth: '{price} per month', noMonthly: 'No monthly fee',
    next: 'Next', back: 'Back', openForm: 'Request a quote',
    summaryTitle: 'Your configurator',
    start: 'Choose how your customer sets the dimensions. You then see your indicative price straight away.',
    product: 'model', products: 'models', families: 'product families',
    priceLabel: 'Indicative price', priceOnce: 'one-off, excluding VAT',
    priceHosting: 'plus {price} per month for hosting and SLA',
    priceModels: 'excluding the making of 3D models, price on request',
    indicative: 'This is an indicative price. The final price is in your quote.',
    formTitle: 'Request a quote',
    formText: 'Your choices are sent along automatically. We look at your product and then prepare a tailored quote.',
    productField: 'Which product should customers configure?',
    productPlaceholder: 'For example garden rooms, stairs or made-to-measure cabinets',
    extra: 'What must your configurator be able to do? (optional)',
    extraPlaceholder: 'For example: our dealers want to set their own margin.',
    okTitle: 'Thank you for your request!',
    okText: 'We have received your choices and will contact you personally.',
  },
  de: {
    cta: 'Preis berechnen',
    title: 'Berechnen Sie den Richtpreis Ihres 3D\u2011Konfigurators',
    sizeTitle: 'Wie wählt Ihr Kunde die Abmessungen?',
    sizes: {
      fixed: { name: 'Feste Abmessungen', text: 'Ihr Kunde wählt aus Maßen, die Sie vorab festlegen, zum Beispiel 120, 160 oder 200 cm. Farben, Materialien und Optionen bleiben frei wählbar.' },
      free: { name: 'Freie Abmessungen', text: 'Ihr Kunde gibt die Maße selbst ein, auf den Millimeter genau. 3D-Modell, Preis, Stückliste und Zeichnungen rechnen mit. Das bedeutet mehr Arbeit und deshalb ist der Preis höher.' },
    },
    modelsTitle: 'Haben Sie bereits 3D-Modelle Ihrer Produkte?',
    modelsYes: { name: 'Ja, wir haben 3D-Modelle', text: 'Sie senden uns die Dateien, zum Beispiel STEP, OBJ oder GLB.' },
    modelsNo: { name: 'Nein, noch nicht', text: 'Wir können die 3D-Modelle für Sie erstellen. Der Preis dafür gilt auf Anfrage, denn er hängt von Ihren Produkten ab.' },
    modelsFree: 'Bei freien Abmessungen bauen wir das 3D-Modell selbst auf, damit es mitrechnen kann. Ihre Zeichnungen oder ein Beispielmodell sind unser Ausgangspunkt.',
    familiesLabel: 'Wie viele Produktfamilien haben Sie?',
    familiesHint: 'Eine Familie ist eine Produktgruppe mit eigenem Aufbau, zum Beispiel Gartenzimmer oder Carports.',
    productsLabel: 'Wie viele Modelle möchten Sie insgesamt anbieten?',
    productsHint: 'Bei Gartenzimmern sind zum Beispiel ein Flachdach und ein Satteldach zwei Modelle. Farben und Optionen zählen nicht mit.',
    partsTitle: 'Was soll Ihr Konfigurator können?',
    included: 'Inbegriffen',
    includedItems: ['3D-Ansicht', 'Preis beim Zusammenstellen', 'Produktionsregeln', 'Angebotsanfrage per E-Mail', 'Zwei Sprachen'],
    groups: { documents: 'Dokumente', plans: 'Pläne', sales: 'Verkauf und Verwaltung' },
    parts: {
      quote: 'Angebot als PDF', bom: 'Stückliste', cutlist: 'Zuschnittliste', drawing: 'Technische Zeichnung', cad: 'CAD- oder CNC-Datei',
      foundation: 'Fundamentplan', siteplan: 'Lageplan', plumbing: 'Sanitärplan', electrical: 'Elektroplan',
      admin: 'Adminbereich mit Projekten und Versionen', dealers: 'Händlermodul', ar: 'Im eigenen Raum ansehen (AR)', shop: 'Online bestellen und bezahlen',
    },
    dealersLabel: 'Anzahl Händler',
    languages: 'Weitere Sprachen',
    integrations: 'Schnittstellen zu Webshop, CRM oder ERP',
    less: 'Weniger', more: 'Mehr',
    hostingTitle: 'Wünschen Sie SLA, Wartung und Serverhosting über SEMANU?',
    hostingText: 'In beiden Fällen gehört der Konfigurator Ihnen. Ein späterer Wechsel ist möglich.',
    hostYes: { name: 'Ja, SEMANU übernimmt das', text: 'Hosting in der EU, Backups, Sicherheitsupdates, Wartung und ein SLA.' },
    hostNo: { name: 'Nein, wir machen das selbst', text: 'Sie hosten den Konfigurator in Ihrer eigenen Umgebung und kümmern sich selbst um die Wartung.' },
    perMonth: '{price} pro Monat', noMonthly: 'Kein Monatsbetrag',
    next: 'Weiter', back: 'Zurück', openForm: 'Angebot anfragen',
    summaryTitle: 'Ihr Konfigurator',
    start: 'Wählen Sie, wie Ihr Kunde die Abmessungen bestimmt. Danach sehen Sie sofort Ihren Richtpreis.',
    product: 'Modell', products: 'Modelle', families: 'Produktfamilien',
    priceLabel: 'Richtpreis', priceOnce: 'einmalig, zuzüglich MwSt.',
    priceHosting: 'plus {price} pro Monat für Hosting und SLA',
    priceModels: 'ohne die Erstellung von 3D-Modellen, Preis auf Anfrage',
    indicative: 'Das ist ein Richtpreis. Der endgültige Preis steht in Ihrem Angebot.',
    formTitle: 'Angebot anfragen',
    formText: 'Ihre Auswahl wird automatisch mitgesendet. Wir sehen uns Ihr Produkt an und erstellen danach ein passendes Angebot.',
    productField: 'Welches Produkt soll konfigurierbar sein?',
    productPlaceholder: 'Zum Beispiel Gartenzimmer, Treppen oder Schränke nach Maß',
    extra: 'Was muss Ihr Konfigurator unbedingt können? (optional)',
    extraPlaceholder: 'Zum Beispiel: Unsere Händler möchten ihre eigene Marge einstellen.',
    okTitle: 'Vielen Dank für Ihre Anfrage!',
    okText: 'Wir haben Ihre Auswahl erhalten und melden uns persönlich bei Ihnen.',
  },
  fr: {
    cta: 'Calculez votre prix',
    title: 'Calculez le prix indicatif de votre configurateur 3D',
    sizeTitle: 'Comment votre client choisit-il les dimensions ?',
    sizes: {
      fixed: { name: 'Dimensions fixes', text: 'Votre client choisit parmi des tailles que vous définissez à l’avance, par exemple 120, 160 ou 200 cm. Les couleurs, les matériaux et les options restent libres.' },
      free: { name: 'Dimensions libres', text: 'Votre client saisit lui-même les dimensions, au millimètre près. Le modèle 3D, le prix, la nomenclature et les dessins s’adaptent. Cela demande plus de travail, d’où un prix plus élevé.' },
    },
    modelsTitle: 'Avez-vous déjà des modèles 3D de vos produits ?',
    modelsYes: { name: 'Oui, nous avons des modèles 3D', text: 'Vous nous envoyez les fichiers, par exemple STEP, OBJ ou GLB.' },
    modelsNo: { name: 'Non, pas encore', text: 'Nous pouvons créer les modèles 3D pour vous. Ce prix est sur demande, car il dépend de vos produits.' },
    modelsFree: 'Avec des dimensions libres, nous construisons nous-mêmes le modèle 3D pour qu’il suive chaque mesure. Vos dessins ou un modèle d’exemple servent de point de départ.',
    familiesLabel: 'Combien de familles de produits avez-vous ?',
    familiesHint: 'Une famille est un groupe de produits avec sa propre structure, comme les pièces de jardin ou les carports.',
    productsLabel: 'Combien de modèles voulez-vous proposer au total ?',
    productsHint: 'Pour les pièces de jardin, un toit plat et un toit à deux pans sont par exemple deux modèles. Les couleurs et les options ne comptent pas.',
    partsTitle: 'Que doit faire votre configurateur ?',
    included: 'Inclus',
    includedItems: ['Vue 3D', 'Prix pendant la configuration', 'Règles de production', 'Demande de devis par e-mail', 'Deux langues'],
    groups: { documents: 'Documents', plans: 'Plans', sales: 'Vente et gestion' },
    parts: {
      quote: 'Devis en PDF', bom: 'Nomenclature', cutlist: 'Liste de découpe', drawing: 'Dessin technique', cad: 'Fichier CAO ou CNC',
      foundation: 'Plan de fondation', siteplan: 'Plan d’implantation', plumbing: 'Plan sanitaire', electrical: 'Plan électrique',
      admin: 'Espace d’administration avec projets et versions', dealers: 'Module revendeurs', ar: 'Voir dans votre espace (AR)', shop: 'Commande et paiement en ligne',
    },
    dealersLabel: 'Nombre de revendeurs',
    languages: 'Langues supplémentaires',
    integrations: 'Connexions avec webshop, CRM ou ERP',
    less: 'Moins', more: 'Plus',
    hostingTitle: 'Souhaitez-vous confier le SLA, la maintenance et l’hébergement à SEMANU ?',
    hostingText: 'Dans les deux cas, le configurateur vous appartient. Vous pouvez changer plus tard.',
    hostYes: { name: 'Oui, SEMANU s’en occupe', text: 'Hébergement dans l’UE, sauvegardes, mises à jour de sécurité, maintenance et un SLA.' },
    hostNo: { name: 'Non, nous le faisons nous-mêmes', text: 'Vous hébergez le configurateur dans votre propre environnement et assurez la maintenance.' },
    perMonth: '{price} par mois', noMonthly: 'Aucun montant mensuel',
    next: 'Suivant', back: 'Précédent', openForm: 'Demander un devis',
    summaryTitle: 'Votre configurateur',
    start: 'Choisissez comment votre client fixe les dimensions. Vous voyez ensuite aussitôt votre prix indicatif.',
    product: 'modèle', products: 'modèles', families: 'familles de produits',
    priceLabel: 'Prix indicatif', priceOnce: 'en une fois, hors TVA',
    priceHosting: 'plus {price} par mois pour l’hébergement et le SLA',
    priceModels: 'hors création des modèles 3D, prix sur demande',
    indicative: 'Ceci est un prix indicatif. Le prix définitif figure dans votre devis.',
    formTitle: 'Demander un devis',
    formText: 'Vos choix sont envoyés automatiquement. Nous étudions votre produit et préparons ensuite un devis adapté.',
    productField: 'Quel produit voulez-vous rendre configurable ?',
    productPlaceholder: 'Par exemple des pièces de jardin, des escaliers ou des armoires sur mesure',
    extra: 'Que doit absolument faire votre configurateur ? (facultatif)',
    extraPlaceholder: 'Par exemple : nos revendeurs veulent fixer leur propre marge.',
    okTitle: 'Merci pour votre demande !',
    okText: 'Nous avons bien reçu vos choix et vous contactons personnellement.',
  },
  es: {
    cta: 'Calcule su precio',
    title: 'Calcule el precio orientativo de su configurador 3D',
    sizeTitle: '¿Cómo elige su cliente las medidas?',
    sizes: {
      fixed: { name: 'Medidas fijas', text: 'Su cliente elige entre medidas que usted define de antemano, por ejemplo 120, 160 o 200 cm. Los colores, los materiales y las opciones siguen siendo libres.' },
      free: { name: 'Medidas libres', text: 'Su cliente introduce las medidas, al milímetro. El modelo 3D, el precio, la lista de materiales y los planos se adaptan. Eso requiere más trabajo y por eso el precio es más alto.' },
    },
    modelsTitle: '¿Ya tiene modelos 3D de sus productos?',
    modelsYes: { name: 'Sí, tenemos modelos 3D', text: 'Usted nos envía los archivos, por ejemplo STEP, OBJ o GLB.' },
    modelsNo: { name: 'No, todavía no', text: 'Podemos crear los modelos 3D para usted. Ese precio es a consultar, porque depende de sus productos.' },
    modelsFree: 'Con medidas libres construimos nosotros el modelo 3D para que siga cada medida. Sus planos o un modelo de ejemplo son nuestro punto de partida.',
    familiesLabel: '¿Cuántas familias de productos tiene?',
    familiesHint: 'Una familia es un grupo de productos con su propia estructura, como cuartos de jardín o carports.',
    productsLabel: '¿Cuántos modelos quiere ofrecer en total?',
    productsHint: 'En los cuartos de jardín, por ejemplo, una cubierta plana y una a dos aguas son dos modelos. Los colores y las opciones no cuentan.',
    partsTitle: '¿Qué debe hacer su configurador?',
    included: 'Incluido',
    includedItems: ['Vista 3D', 'Precio al configurar', 'Reglas de producción', 'Solicitud de presupuesto por correo', 'Dos idiomas'],
    groups: { documents: 'Documentos', plans: 'Planos', sales: 'Venta y gestión' },
    parts: {
      quote: 'Presupuesto en PDF', bom: 'Lista de materiales', cutlist: 'Lista de corte', drawing: 'Plano técnico', cad: 'Archivo CAD o CNC',
      foundation: 'Plano de cimentación', siteplan: 'Plano de emplazamiento', plumbing: 'Plano de fontanería', electrical: 'Plano eléctrico',
      admin: 'Panel de administración con proyectos y versiones', dealers: 'Módulo de distribuidores', ar: 'Ver en su espacio (AR)', shop: 'Pedido y pago en línea',
    },
    dealersLabel: 'Número de distribuidores',
    languages: 'Idiomas adicionales',
    integrations: 'Conexiones con tienda en línea, CRM o ERP',
    less: 'Menos', more: 'Más',
    hostingTitle: '¿Desea que SEMANU se ocupe del SLA, el mantenimiento y el alojamiento?',
    hostingText: 'En ambos casos el configurador es suyo. Puede cambiar más adelante.',
    hostYes: { name: 'Sí, SEMANU se ocupa', text: 'Alojamiento en la UE, copias de seguridad, actualizaciones de seguridad, mantenimiento y un SLA.' },
    hostNo: { name: 'No, lo hacemos nosotros', text: 'Usted aloja el configurador en su propio entorno y se encarga del mantenimiento.' },
    perMonth: '{price} al mes', noMonthly: 'Sin cuota mensual',
    next: 'Siguiente', back: 'Anterior', openForm: 'Solicitar presupuesto',
    summaryTitle: 'Su configurador',
    start: 'Elija cómo define su cliente las medidas. Después verá al instante su precio orientativo.',
    product: 'modelo', products: 'modelos', families: 'familias de productos',
    priceLabel: 'Precio orientativo', priceOnce: 'pago único, sin IVA',
    priceHosting: 'más {price} al mes por alojamiento y SLA',
    priceModels: 'sin incluir la creación de modelos 3D, precio a consultar',
    indicative: 'Este es un precio orientativo. El precio definitivo figura en su presupuesto.',
    formTitle: 'Solicitar presupuesto',
    formText: 'Sus elecciones se envían automáticamente. Estudiamos su producto y preparamos después un presupuesto a medida.',
    productField: '¿Qué producto quiere hacer configurable?',
    productPlaceholder: 'Por ejemplo cuartos de jardín, escaleras o armarios a medida',
    extra: '¿Qué debe hacer sin falta su configurador? (opcional)',
    extraPlaceholder: 'Por ejemplo: nuestros distribuidores quieren fijar su propio margen.',
    okTitle: '¡Gracias por su solicitud!',
    okText: 'Hemos recibido sus elecciones y nos pondremos en contacto con usted personalmente.',
  },
};

export const getConfCopy = (locale: string): ConfCopy => CONFIGURATOR_COPY[locale as keyof typeof CONFIGURATOR_COPY] ?? CONFIGURATOR_COPY.en;
