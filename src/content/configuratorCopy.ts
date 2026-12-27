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
  /** Name of the i behind an answer, for screen readers. */
  info: string;
  familiesLabel: string;
  /** Under the counter; familiesCall opens the booking calendar. */
  familiesHelp: string;
  familiesCall: string;
  partsTitle: string;
  groups: Record<ConfGroup, string>;
  parts: Record<ConfPart, string>;
  /** Tile to type an option that is not in the list. */
  other: string;
  otherPlaceholder: string;
  otherAdd: string;
  otherRemove: string;
  onRequest: string;
  dealersLabel: string;
  /** The number is DEALERS_INCLUDED in src/lib/pricing/priceList.ts. */
  dealersInfo: string;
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
  families: string;
  priceLabel: string;
  priceVat: string;
  priceHosting: string;
  priceModels: string;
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
      fixed: { name: 'Vaste afmetingen', text: 'Uw klant kiest uit maten die u vooraf bepaalt, zoals 120, 160 of 200 cm.' },
      free: { name: 'Vrije afmetingen', text: 'Uw klant geeft zelf de maten in, tot op de millimeter.' },
    },
    modelsTitle: 'Hebt u al 3D-modellen van uw producten?',
    modelsYes: { name: 'Ja, wij hebben 3D-modellen', text: 'U bezorgt ons de bestanden, bijvoorbeeld STEP, OBJ of GLB.' },
    modelsNo: { name: 'Nee, nog niet', text: 'Wij maken de 3D-modellen voor u. Dit is een prijs op aanvraag.' },
    info: 'uitleg',
    familiesLabel: 'Hoeveel productfamilies hebt u?',
    familiesHelp: 'Niet zeker hoeveel productfamilies u hebt?', familiesCall: 'Boek een call met een van onze experten',
    partsTitle: 'Wat moet uw configurator kunnen?',
    groups: { documents: 'Documenten', plans: 'Plannen', sales: 'Verkoop en beheer' },
    parts: {
      quote: 'Prijsofferte als pdf', bom: 'Stuklijst', cutlist: 'Zaaglijst', drawing: 'Technische tekening', cad: 'CAD- of CNC-bestand',
      foundation: 'Funderingsplan', siteplan: 'Inplantingsplan', plumbing: 'Sanitair plan', electrical: 'Elektriciteitsplan',
      admin: 'Adminpaneel met projecten en versies', dealers: 'Dealermodule', ar: 'Bekijken in uw ruimte (AR)', shop: 'Online bestellen en betalen',
    },
    other: 'Iets anders', otherPlaceholder: 'Typ wat u nodig hebt', otherAdd: 'Toevoegen', otherRemove: 'Weglaten', onRequest: 'prijs op aanvraag',
    dealersLabel: 'Aantal dealers',
    dealersInfo: '5 dealers zijn inbegrepen. Extra dealers verhogen enkel het maandbedrag voor hosting en SLA.',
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
    families: 'productfamilies',
    priceLabel: 'Richtprijs', priceVat: 'exclusief btw',
    priceHosting: 'plus {price} per maand voor hosting en SLA',
    priceModels: 'exclusief het maken van 3D-modellen, prijs op aanvraag',
    formTitle: 'Offerte aanvragen',
    formText: 'Uw keuze gaat automatisch mee. U krijgt meteen een prijsraming in uw mailbox. Daarna bekijken wij uw product en bellen we u.',
    productField: 'Welk product wilt u laten configureren?',
    productPlaceholder: 'Bijvoorbeeld tuinkamers, trappen of kasten op maat',
    extra: 'Wat moet uw configurator zeker kunnen? (optioneel)',
    extraPlaceholder: 'Bijvoorbeeld: onze dealers willen hun eigen marge instellen.',
    okTitle: 'Bedankt voor uw aanvraag!',
    okText: 'We hebben uw keuze goed ontvangen. U vindt onze prijsraming binnen enkele minuten in uw mailbox. Daarna nemen we persoonlijk contact met u op.',
  },
  en: {
    cta: 'Calculate your price',
    title: 'Calculate the indicative price of your 3D configurator',
    sizeTitle: 'How does your customer choose the dimensions?',
    sizes: {
      fixed: { name: 'Fixed dimensions', text: 'Your customer picks from sizes you set in advance, such as 120, 160 or 200 cm.' },
      free: { name: 'Free dimensions', text: 'Your customer enters the dimensions, down to the millimetre.' },
    },
    modelsTitle: 'Do you already have 3D models of your products?',
    modelsYes: { name: 'Yes, we have 3D models', text: 'You send us the files, for example STEP, OBJ or GLB.' },
    modelsNo: { name: 'No, not yet', text: 'We make the 3D models for you. This price is on request.' },
    info: 'explanation',
    familiesLabel: 'How many product families do you have?',
    familiesHelp: 'Not sure how many product families you have?', familiesCall: 'Book a call with one of our experts',
    partsTitle: 'What should your configurator do?',
    groups: { documents: 'Documents', plans: 'Plans', sales: 'Sales and management' },
    parts: {
      quote: 'Quote as PDF', bom: 'Bill of materials', cutlist: 'Cutting list', drawing: 'Technical drawing', cad: 'CAD or CNC file',
      foundation: 'Foundation plan', siteplan: 'Site plan', plumbing: 'Plumbing plan', electrical: 'Electrical plan',
      admin: 'Admin panel with projects and versions', dealers: 'Dealer module', ar: 'View in your space (AR)', shop: 'Online ordering and payment',
    },
    other: 'Something else', otherPlaceholder: 'Type what you need', otherAdd: 'Add', otherRemove: 'Remove', onRequest: 'price on request',
    dealersLabel: 'Number of dealers',
    dealersInfo: '5 dealers are included. Extra dealers only raise the monthly amount for hosting and SLA.',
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
    families: 'product families',
    priceLabel: 'Indicative price', priceVat: 'excluding VAT',
    priceHosting: 'plus {price} per month for hosting and SLA',
    priceModels: 'excluding the making of 3D models, price on request',
    formTitle: 'Request a quote',
    formText: 'Your choices are sent along automatically. You receive a price estimate in your inbox right away. After that we look at your product and call you.',
    productField: 'Which product should customers configure?',
    productPlaceholder: 'For example garden rooms, stairs or made-to-measure cabinets',
    extra: 'What must your configurator be able to do? (optional)',
    extraPlaceholder: 'For example: our dealers want to set their own margin.',
    okTitle: 'Thank you for your request!',
    okText: 'We have received your choices. You will find our price estimate in your inbox within a few minutes. After that we contact you personally.',
  },
  de: {
    cta: 'Preis berechnen',
    title: 'Berechnen Sie den Richtpreis Ihres 3D\u2011Konfigurators',
    sizeTitle: 'Wie wählt Ihr Kunde die Abmessungen?',
    sizes: {
      fixed: { name: 'Feste Abmessungen', text: 'Ihr Kunde wählt aus Maßen, die Sie vorab festlegen, zum Beispiel 120, 160 oder 200 cm.' },
      free: { name: 'Freie Abmessungen', text: 'Ihr Kunde gibt die Maße selbst ein, auf den Millimeter genau.' },
    },
    modelsTitle: 'Haben Sie bereits 3D-Modelle Ihrer Produkte?',
    modelsYes: { name: 'Ja, wir haben 3D-Modelle', text: 'Sie senden uns die Dateien, zum Beispiel STEP, OBJ oder GLB.' },
    modelsNo: { name: 'Nein, noch nicht', text: 'Wir erstellen die 3D-Modelle für Sie. Den Preis dafür erhalten Sie auf Anfrage.' },
    info: 'Erklärung',
    familiesLabel: 'Wie viele Produktfamilien haben Sie?',
    familiesHelp: 'Nicht sicher, wie viele Produktfamilien Sie haben?', familiesCall: 'Buchen Sie ein Gespräch mit einem unserer Experten',
    partsTitle: 'Was soll Ihr Konfigurator können?',
    groups: { documents: 'Dokumente', plans: 'Pläne', sales: 'Verkauf und Verwaltung' },
    parts: {
      quote: 'Angebot als PDF', bom: 'Stückliste', cutlist: 'Zuschnittliste', drawing: 'Technische Zeichnung', cad: 'CAD- oder CNC-Datei',
      foundation: 'Fundamentplan', siteplan: 'Lageplan', plumbing: 'Sanitärplan', electrical: 'Elektroplan',
      admin: 'Adminbereich mit Projekten und Versionen', dealers: 'Händlermodul', ar: 'Im eigenen Raum ansehen (AR)', shop: 'Online bestellen und bezahlen',
    },
    other: 'Etwas anderes', otherPlaceholder: 'Was brauchen Sie?', otherAdd: 'Hinzufügen', otherRemove: 'Entfernen', onRequest: 'Preis auf Anfrage',
    dealersLabel: 'Anzahl Händler',
    dealersInfo: '5 Händler sind inbegriffen. Weitere Händler erhöhen nur den Monatsbetrag für Hosting und SLA.',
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
    families: 'Produktfamilien',
    priceLabel: 'Richtpreis', priceVat: 'zuzüglich MwSt.',
    priceHosting: 'plus {price} pro Monat für Hosting und SLA',
    priceModels: 'ohne die Erstellung von 3D-Modellen, Preis auf Anfrage',
    formTitle: 'Angebot anfragen',
    formText: 'Ihre Auswahl wird automatisch mitgeschickt. Sie erhalten sofort eine Kostenschätzung per E-Mail. Danach sehen wir uns Ihr Produkt an und rufen Sie an.',
    productField: 'Welches Produkt soll konfigurierbar sein?',
    productPlaceholder: 'Zum Beispiel Gartenzimmer, Treppen oder Schränke nach Maß',
    extra: 'Was muss Ihr Konfigurator unbedingt können? (optional)',
    extraPlaceholder: 'Zum Beispiel: Unsere Händler möchten ihre eigene Marge einstellen.',
    okTitle: 'Vielen Dank für Ihre Anfrage!',
    okText: 'Wir haben Ihre Auswahl erhalten. Unsere Kostenschätzung finden Sie in wenigen Minuten in Ihrem Postfach. Danach melden wir uns persönlich bei Ihnen.',
  },
  fr: {
    cta: 'Calculez votre prix',
    title: 'Calculez le prix indicatif de votre configurateur 3D',
    sizeTitle: 'Comment votre client choisit-il les dimensions ?',
    sizes: {
      fixed: { name: 'Dimensions fixes', text: 'Votre client choisit parmi des tailles que vous définissez à l’avance, par exemple 120, 160 ou 200 cm.' },
      free: { name: 'Dimensions libres', text: 'Votre client saisit lui-même les dimensions, au millimètre près.' },
    },
    modelsTitle: 'Avez-vous déjà des modèles 3D de vos produits ?',
    modelsYes: { name: 'Oui, nous avons des modèles 3D', text: 'Vous nous envoyez les fichiers, par exemple STEP, OBJ ou GLB.' },
    modelsNo: { name: 'Non, pas encore', text: 'Nous créons les modèles 3D pour vous. Ce prix est sur demande.' },
    info: 'explication',
    familiesLabel: 'Combien de familles de produits avez-vous ?',
    familiesHelp: 'Vous ne savez pas combien de familles de produits vous avez ?', familiesCall: 'Réservez un appel avec l’un de nos experts',
    partsTitle: 'Que doit faire votre configurateur ?',
    groups: { documents: 'Documents', plans: 'Plans', sales: 'Vente et gestion' },
    parts: {
      quote: 'Devis en PDF', bom: 'Nomenclature', cutlist: 'Liste de découpe', drawing: 'Dessin technique', cad: 'Fichier CAO ou CNC',
      foundation: 'Plan de fondation', siteplan: 'Plan d’implantation', plumbing: 'Plan sanitaire', electrical: 'Plan électrique',
      admin: 'Espace d’administration avec projets et versions', dealers: 'Module revendeurs', ar: 'Voir dans votre espace (AR)', shop: 'Commande et paiement en ligne',
    },
    other: 'Autre chose', otherPlaceholder: 'Indiquez votre besoin', otherAdd: 'Ajouter', otherRemove: 'Retirer', onRequest: 'prix sur demande',
    dealersLabel: 'Nombre de revendeurs',
    dealersInfo: '5 revendeurs sont inclus. Les revendeurs supplémentaires augmentent uniquement le montant mensuel pour l’hébergement et le SLA.',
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
    families: 'familles de produits',
    priceLabel: 'Prix indicatif', priceVat: 'hors TVA',
    priceHosting: 'plus {price} par mois pour l’hébergement et le SLA',
    priceModels: 'hors création des modèles 3D, prix sur demande',
    formTitle: 'Demander un devis',
    formText: 'Vos choix sont envoyés automatiquement. Vous recevez aussitôt une estimation de prix par e-mail. Ensuite, nous étudions votre produit et nous vous appelons.',
    productField: 'Quel produit voulez-vous rendre configurable ?',
    productPlaceholder: 'Par exemple des pièces de jardin, des escaliers ou des armoires sur mesure',
    extra: 'Que doit absolument faire votre configurateur ? (facultatif)',
    extraPlaceholder: 'Par exemple : nos revendeurs veulent fixer leur propre marge.',
    okTitle: 'Merci pour votre demande !',
    okText: 'Nous avons bien reçu vos choix. Vous trouverez notre estimation de prix dans votre boîte mail d’ici quelques minutes. Ensuite, nous vous contacterons personnellement.',
  },
  es: {
    cta: 'Calcule su precio',
    title: 'Calcule el precio orientativo de su configurador 3D',
    sizeTitle: '¿Cómo elige su cliente las medidas?',
    sizes: {
      fixed: { name: 'Medidas fijas', text: 'Su cliente elige entre medidas que usted define de antemano, por ejemplo 120, 160 o 200 cm.' },
      free: { name: 'Medidas libres', text: 'Su cliente introduce las medidas, al milímetro.' },
    },
    modelsTitle: '¿Ya tiene modelos 3D de sus productos?',
    modelsYes: { name: 'Sí, tenemos modelos 3D', text: 'Usted nos envía los archivos, por ejemplo STEP, OBJ o GLB.' },
    modelsNo: { name: 'No, todavía no', text: 'Creamos los modelos 3D para usted. Este precio es a consultar.' },
    info: 'explicación',
    familiesLabel: '¿Cuántas familias de productos tiene?',
    familiesHelp: '¿No sabe cuántas familias de productos tiene?', familiesCall: 'Reserve una llamada con uno de nuestros expertos',
    partsTitle: '¿Qué debe hacer su configurador?',
    groups: { documents: 'Documentos', plans: 'Planos', sales: 'Venta y gestión' },
    parts: {
      quote: 'Presupuesto en PDF', bom: 'Lista de materiales', cutlist: 'Lista de corte', drawing: 'Plano técnico', cad: 'Archivo CAD o CNC',
      foundation: 'Plano de cimentación', siteplan: 'Plano de emplazamiento', plumbing: 'Plano de fontanería', electrical: 'Plano eléctrico',
      admin: 'Panel de administración con proyectos y versiones', dealers: 'Módulo de distribuidores', ar: 'Ver en su espacio (AR)', shop: 'Pedido y pago en línea',
    },
    other: 'Otra cosa', otherPlaceholder: 'Escriba lo que necesita', otherAdd: 'Añadir', otherRemove: 'Quitar', onRequest: 'precio a consultar',
    dealersLabel: 'Número de distribuidores',
    dealersInfo: '5 distribuidores están incluidos. Los distribuidores adicionales solo aumentan el importe mensual de alojamiento y SLA.',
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
    families: 'familias de productos',
    priceLabel: 'Precio orientativo', priceVat: 'sin IVA',
    priceHosting: 'más {price} al mes por alojamiento y SLA',
    priceModels: 'sin incluir la creación de modelos 3D, precio a consultar',
    formTitle: 'Solicitar presupuesto',
    formText: 'Sus opciones se envían automáticamente. Recibirá enseguida una estimación de precio por correo. Después estudiamos su producto y le llamamos.',
    productField: '¿Qué producto quiere hacer configurable?',
    productPlaceholder: 'Por ejemplo cuartos de jardín, escaleras o armarios a medida',
    extra: '¿Qué debe hacer sin falta su configurador? (opcional)',
    extraPlaceholder: 'Por ejemplo: nuestros distribuidores quieren fijar su propio margen.',
    okTitle: '¡Gracias por su solicitud!',
    okText: 'Hemos recibido sus opciones. Encontrará nuestra estimación de precio en su correo en unos minutos. Después nos pondremos en contacto con usted personalmente.',
  },
};

export const getConfCopy = (locale: string): ConfCopy => CONFIGURATOR_COPY[locale as keyof typeof CONFIGURATOR_COPY] ?? CONFIGURATOR_COPY.en;
