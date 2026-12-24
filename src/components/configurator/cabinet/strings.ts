// Texts of the live 3D cabinet configurator, per language of the site.

export type CabinetStrings = {
  /** Locale for amounts and dates. */
  intl: string;
  loading: string;
  noWebgl: string;
  viewer: string;
  placement: string;
  addModule: string;
  addFirst: string;
  material: string;
  module: string;
  overview: string;
  close: string;
  back: string;
  smaller: (name: string) => string;
  larger: (name: string) => string;
  min: (cm: number) => string;
  max: (cm: number) => string;
  width: string;
  height: string;
  depth: string;
  ceiling: string;
  flatPart: string;
  slantedPart: string;
  knee: string;
  slanted: (cm: number) => string;
  roomTitle: string;
  types: { vrij: string; half: string; ingebouwd: string };
  wallQuestion: string;
  wallSide: string;
  left: string;
  right: string;
  slopes: { geen: string; links: string; rechts: string; beide: string };
  empty: string;
  emptied: string;
  single: string;
  double: string;
  singleShort: string;
  doubleShort: string;
  oneDoor: string;
  twoDoors: string;
  noRoomForDouble: string;
  propose: string;
  proposed: string;
  pickInterior: (cm: number) => string;
  wide: (cm: number) => string;
  front: string;
  withDoors: string;
  door: string;
  doors: string;
  open: string;
  moveLeft: string;
  moveRight: string;
  flip: string;
  flipForced: string;
  remove: string;
  more: (n: number) => string;
  toTop: string;
  slopeDouble: string;
  slopeSplit: (n: number) => string;
  swapped: (from: string, n: number, to: string) => string;
  shrunk: string;
  priceEmpty: string;
  priceEmptyText: string;
  inclVat: string;
  order: string;
  sheetTitle: string;
  sheetText: string;
  breakdown: string;
  included: string;
  free: string;
  discount: string;
  delivery: string;
  from: (date: string) => string;
  firstName: string;
  lastName: string;
  email: string;
  emailHelp: string;
  note: string;
  notePlaceholder: string;
  needFirstName: string;
  needLastName: string;
  needEmail: string;
  sentTitle: string;
  sentText: string;
  sentCta: string;
  pieces: (n: number) => string;
  lines: Record<
    'carcass' | 'doors' | 'shelves' | 'rails' | 'lift' | 'drawers' | 'shoes' | 'handles' | 'back' | 'plinth' | 'side' | 'filler',
    string
  >;
  blackMetal: string;
  fillerText: string;
  finishes: Record<'eiklicht' | 'eik' | 'eikgrijs' | 'noten' | 'wenge', string>;
  interiors: Record<string, string>;
};

const nl: CabinetStrings = {
  intl: 'nl-BE',
  loading: 'Je kast wordt klaargezet',
  noWebgl: 'Het 3D voorbeeld kon niet laden op dit toestel.',
  viewer: '3D voorbeeld van je kast',
  placement: 'Plaatsing',
  addModule: 'Module toevoegen',
  addFirst: 'Voeg je eerste module toe',
  material: 'Materiaal van de kast',
  module: 'Module',
  overview: 'Overzicht en bestelling',
  close: 'Sluiten',
  back: 'Terug',
  smaller: (n) => `${n} kleiner`,
  larger: (n) => `${n} groter`,
  min: (cm) => `De minimale waarde is ${cm} cm`,
  max: (cm) => `De maximale waarde is ${cm} cm`,
  width: 'Breedte',
  height: 'Hoogte',
  depth: 'Diepte',
  ceiling: 'Plafond',
  flatPart: 'Recht deel',
  slantedPart: 'Schuin deel',
  knee: 'Knie',
  slanted: (cm) => `schuin ${cm} cm`,
  roomTitle: 'Waar komt je kast?',
  types: { vrij: 'Vrijstaand', half: 'Tegen 1 muur', ingebouwd: 'Tussen 2 muren' },
  wallQuestion: 'Aan welke kant staat de muur?',
  wallSide: 'Muurzijde',
  left: 'Links',
  right: 'Rechts',
  slopes: { geen: 'Recht', links: 'Schuin links', rechts: 'Schuin rechts', beide: 'Beide kanten' },
  empty: 'Kast leegmaken',
  emptied: 'Alle modules zijn gewist.',
  single: 'Enkele module',
  double: 'Dubbele module',
  singleShort: 'Enkel',
  doubleShort: 'Dubbel',
  oneDoor: '1 deur',
  twoDoors: '2 deuren',
  noRoomForDouble: 'Voor een dubbele module is er geen plaats meer.',
  propose: 'Laat ons een voorstel maken',
  proposed: 'Nieuw voorstel gemaakt op basis van je maten.',
  pickInterior: (cm) => `${cm} cm breed. Kies wat erin komt.`,
  wide: (cm) => `${cm} cm breed`,
  front: 'Voorkant',
  withDoors: 'Met deuren',
  door: 'Deur',
  doors: 'Deuren',
  open: 'Open',
  moveLeft: 'Naar links',
  moveRight: 'Naar rechts',
  flip: 'Draairichting omkeren',
  flipForced: 'Onder een schuinte draait de deur altijd naar de hoge kant',
  remove: 'Module verwijderen',
  more: (n) => `Nog ${n} ${n === 1 ? 'optie' : 'opties'}`,
  toTop: 'Terug naar boven',
  slopeDouble: 'Onder de schuine kant kan een dubbele module alleen open, zonder deuren. Anders zou een deur tegen het plafond slaan.',
  slopeSplit: (n) => `Module ${n} staat onder de schuine kant en werd opgesplitst in twee enkele modules.`,
  swapped: (from, n, to) => `${from} past niet meer in module ${n}, we maakten er ${to.toLowerCase()} van.`,
  shrunk: 'Je kast werd smaller, daarom vielen de laatste modules weg.',
  priceEmpty: 'Je prijs volgt',
  priceEmptyText: 'Voeg een module toe',
  inclVat: 'incl. btw',
  order: 'Bestellen',
  sheetTitle: 'Jouw kast',
  sheetText: 'Voor we produceren, krijg je een tekening om goed te keuren.',
  breakdown: 'Prijsopbouw',
  included: 'Inbegrepen',
  free: 'Gratis',
  discount: 'Volumekorting',
  delivery: 'Levering',
  from: (d) => `vanaf ${d}`,
  firstName: 'Voornaam',
  lastName: 'Naam',
  email: 'E-mail',
  emailHelp: 'Dit is een demo: je gegevens worden niet verstuurd of bewaard.',
  note: 'Notitie',
  notePlaceholder: 'Bijvoorbeeld een stopcontact achter de kast',
  needFirstName: 'Vul je voornaam in',
  needLastName: 'Vul je naam in',
  needEmail: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.be',
  sentTitle: 'Zo eenvoudig bestelt uw klant.',
  sentText: 'Dit is een demo, er is niets verstuurd. In uw eigen configurator komt deze bestelling meteen bij u binnen, met tekening en stuklijst.',
  sentCta: 'Ik wil ook een configurator',
  pieces: (n) => (n === 1 ? '1 stuk' : `${n} stuks`),
  lines: { carcass: 'Kastromp', doors: 'Deuren', shelves: 'Legplanken', rails: 'Hangroedes', lift: 'Kledinglift', drawers: 'Laden', shoes: 'Schoenenplanken', handles: 'Grepen', back: 'Rugwand', plinth: 'Plint', side: 'Afgewerkte zijkant', filler: 'Paslatten' },
  blackMetal: 'Mat zwart',
  fillerText: 'Te groot geleverd',
  finishes: { eiklicht: 'Eik licht', eik: 'Eik natuur', eikgrijs: 'Eik grijs', noten: 'Notelaar', wenge: 'Donkere eik' },
  interiors: {
    planken: 'Legplanken', hang: 'Hangroede', hang2: 'Twee planken en hangroede', hang3: 'Drie planken en hangroede', hang2b: 'Hangroede met bodemvak',
    dubbel: 'Dubbele hangroede', hang2d1: 'Hangroede en één lade', hang1d1o: 'Hangroede, lade en vak', hangd2: 'Hangroede en twee laden', ladenhang: 'Hangroede en drie laden',
    pd1: 'Planken en één lade', pd1o: 'Planken, lade en vak', pd2: 'Planken en twee laden', pd2o: 'Planken, twee laden en vak', laden: 'Planken en drie laden', pd4: 'Planken en vier laden',
    lift: 'Kledinglift en planken', liftd2: 'Kledinglift en twee laden', liftd2o: 'Kledinglift, laden en vak', liftd3: 'Kledinglift en drie laden',
    split: 'Hangvak met plankenkolom', schoenen: 'Schoenenrek', leeg: 'Leeg vak', techniek: 'Techniekkast',
  },
};

const en: CabinetStrings = {
  intl: 'en-IE',
  loading: 'Setting up your wardrobe',
  noWebgl: 'The 3D preview could not load on this device.',
  viewer: '3D preview of your wardrobe',
  placement: 'Placement',
  addModule: 'Add a module',
  addFirst: 'Add your first module',
  material: 'Wardrobe material',
  module: 'Module',
  overview: 'Overview and order',
  close: 'Close',
  back: 'Back',
  smaller: (n) => `Decrease ${n.toLowerCase()}`,
  larger: (n) => `Increase ${n.toLowerCase()}`,
  min: (cm) => `The minimum is ${cm} cm`,
  max: (cm) => `The maximum is ${cm} cm`,
  width: 'Width',
  height: 'Height',
  depth: 'Depth',
  ceiling: 'Ceiling',
  flatPart: 'Flat part',
  slantedPart: 'Sloped part',
  knee: 'Knee wall',
  slanted: (cm) => `slope ${cm} cm`,
  roomTitle: 'Where will your wardrobe go?',
  types: { vrij: 'Freestanding', half: 'Against 1 wall', ingebouwd: 'Between 2 walls' },
  wallQuestion: 'Which side is the wall on?',
  wallSide: 'Wall side',
  left: 'Left',
  right: 'Right',
  slopes: { geen: 'Flat', links: 'Sloped left', rechts: 'Sloped right', beide: 'Both sides' },
  empty: 'Clear the wardrobe',
  emptied: 'All modules have been removed.',
  single: 'Single module',
  double: 'Double module',
  singleShort: 'Single',
  doubleShort: 'Double',
  oneDoor: '1 door',
  twoDoors: '2 doors',
  noRoomForDouble: 'There is no room left for a double module.',
  propose: 'Suggest a layout for me',
  proposed: 'New layout based on your dimensions.',
  pickInterior: (cm) => `${cm} cm wide. Choose what goes inside.`,
  wide: (cm) => `${cm} cm wide`,
  front: 'Front',
  withDoors: 'With doors',
  door: 'Door',
  doors: 'Doors',
  open: 'Open',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  flip: 'Reverse door swing',
  flipForced: 'Under a slope the door always opens towards the high side',
  remove: 'Remove module',
  more: (n) => `${n} more ${n === 1 ? 'option' : 'options'}`,
  toTop: 'Back to top',
  slopeDouble: 'Under the slope a double module can only be open, without doors. Otherwise a door would hit the ceiling.',
  slopeSplit: (n) => `Module ${n} is under the slope and was split into two single modules.`,
  swapped: (from, n, to) => `${from} no longer fits in module ${n}, so we changed it to ${to.toLowerCase()}.`,
  shrunk: 'Your wardrobe became narrower, so the last modules were removed.',
  priceEmpty: 'Your price will follow',
  priceEmptyText: 'Add a module',
  inclVat: 'incl. VAT',
  order: 'Order',
  sheetTitle: 'Your wardrobe',
  sheetText: 'Before we start production, you receive a drawing to approve.',
  breakdown: 'Price breakdown',
  included: 'Included',
  free: 'Free',
  discount: 'Volume discount',
  delivery: 'Delivery',
  from: (d) => `from ${d}`,
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Email',
  emailHelp: 'This is a demo: your details are not sent or stored.',
  note: 'Note',
  notePlaceholder: 'For example a power socket behind the wardrobe',
  needFirstName: 'Enter your first name',
  needLastName: 'Enter your last name',
  needEmail: 'Enter a valid email address, for example name@company.com',
  sentTitle: 'Ordering is this easy for your customer.',
  sentText: 'This is a demo, nothing has been sent. In your own configurator this order reaches you straight away, with a drawing and a parts list.',
  sentCta: 'I want a configurator too',
  pieces: (n) => (n === 1 ? '1 piece' : `${n} pieces`),
  lines: { carcass: 'Carcass', doors: 'Doors', shelves: 'Shelves', rails: 'Hanging rails', lift: 'Wardrobe lift', drawers: 'Drawers', shoes: 'Shoe shelves', handles: 'Handles', back: 'Back panel', plinth: 'Plinth', side: 'Finished side panel', filler: 'Filler strips' },
  blackMetal: 'Matt black',
  fillerText: 'Supplied oversized',
  finishes: { eiklicht: 'Light oak', eik: 'Natural oak', eikgrijs: 'Grey oak', noten: 'Walnut', wenge: 'Dark oak' },
  interiors: {
    planken: 'Shelves', hang: 'Hanging rail', hang2: 'Two shelves and rail', hang3: 'Three shelves and rail', hang2b: 'Rail with bottom shelf',
    dubbel: 'Double hanging rail', hang2d1: 'Rail and one drawer', hang1d1o: 'Rail, drawer and niche', hangd2: 'Rail and two drawers', ladenhang: 'Rail and three drawers',
    pd1: 'Shelves and one drawer', pd1o: 'Shelves, drawer and niche', pd2: 'Shelves and two drawers', pd2o: 'Shelves, two drawers and niche', laden: 'Shelves and three drawers', pd4: 'Shelves and four drawers',
    lift: 'Wardrobe lift and shelves', liftd2: 'Wardrobe lift and two drawers', liftd2o: 'Wardrobe lift, drawers and niche', liftd3: 'Wardrobe lift and three drawers',
    split: 'Hanging space and shelf column', schoenen: 'Shoe rack', leeg: 'Empty compartment', techniek: 'Utility cabinet',
  },
};

const de: CabinetStrings = {
  intl: 'de-DE',
  loading: 'Ihr Schrank wird vorbereitet',
  noWebgl: 'Die 3D-Vorschau konnte auf diesem Gerät nicht geladen werden.',
  viewer: '3D-Vorschau Ihres Schranks',
  placement: 'Standort',
  addModule: 'Modul hinzufügen',
  addFirst: 'Erstes Modul hinzufügen',
  material: 'Material des Schranks',
  module: 'Modul',
  overview: 'Übersicht und Bestellung',
  close: 'Schließen',
  back: 'Zurück',
  smaller: (n) => `${n} verkleinern`,
  larger: (n) => `${n} vergrößern`,
  min: (cm) => `Der Mindestwert beträgt ${cm} cm`,
  max: (cm) => `Der Höchstwert beträgt ${cm} cm`,
  width: 'Breite',
  height: 'Höhe',
  depth: 'Tiefe',
  ceiling: 'Decke',
  flatPart: 'Gerader Teil',
  slantedPart: 'Schräger Teil',
  knee: 'Kniestock',
  slanted: (cm) => `Schräge ${cm} cm`,
  roomTitle: 'Wo steht Ihr Schrank?',
  types: { vrij: 'Freistehend', half: 'An 1 Wand', ingebouwd: 'Zwischen 2 Wänden' },
  wallQuestion: 'Auf welcher Seite ist die Wand?',
  wallSide: 'Wandseite',
  left: 'Links',
  right: 'Rechts',
  slopes: { geen: 'Gerade', links: 'Schräge links', rechts: 'Schräge rechts', beide: 'Beide Seiten' },
  empty: 'Schrank leeren',
  emptied: 'Alle Module wurden entfernt.',
  single: 'Einzelmodul',
  double: 'Doppelmodul',
  singleShort: 'Einzeln',
  doubleShort: 'Doppelt',
  oneDoor: '1 Tür',
  twoDoors: '2 Türen',
  noRoomForDouble: 'Für ein Doppelmodul ist kein Platz mehr.',
  propose: 'Vorschlag erstellen lassen',
  proposed: 'Neuer Vorschlag auf Basis Ihrer Maße.',
  pickInterior: (cm) => `${cm} cm breit. Wählen Sie die Einteilung.`,
  wide: (cm) => `${cm} cm breit`,
  front: 'Front',
  withDoors: 'Mit Türen',
  door: 'Tür',
  doors: 'Türen',
  open: 'Offen',
  moveLeft: 'Nach links',
  moveRight: 'Nach rechts',
  flip: 'Anschlag wechseln',
  flipForced: 'Unter einer Schräge öffnet die Tür immer zur hohen Seite',
  remove: 'Modul entfernen',
  more: (n) => `${n} weitere ${n === 1 ? 'Option' : 'Optionen'}`,
  toTop: 'Zurück nach oben',
  slopeDouble: 'Unter der Schräge ist ein Doppelmodul nur offen möglich, ohne Türen. Sonst würde eine Tür an die Decke stoßen.',
  slopeSplit: (n) => `Modul ${n} steht unter der Schräge und wurde in zwei Einzelmodule geteilt.`,
  swapped: (from, n, to) => `„${from}“ passt nicht mehr in Modul ${n} und wurde durch „${to}“ ersetzt.`,
  shrunk: 'Ihr Schrank ist schmaler geworden, deshalb sind die letzten Module entfallen.',
  priceEmpty: 'Ihr Preis folgt',
  priceEmptyText: 'Fügen Sie ein Modul hinzu',
  inclVat: 'inkl. MwSt.',
  order: 'Bestellen',
  sheetTitle: 'Ihr Schrank',
  sheetText: 'Vor der Produktion erhalten Sie eine Zeichnung zur Freigabe.',
  breakdown: 'Preisaufstellung',
  included: 'Inbegriffen',
  free: 'Kostenlos',
  discount: 'Mengenrabatt',
  delivery: 'Lieferung',
  from: (d) => `ab ${d}`,
  firstName: 'Vorname',
  lastName: 'Nachname',
  email: 'E-Mail',
  emailHelp: 'Dies ist eine Demo: Ihre Daten werden weder gesendet noch gespeichert.',
  note: 'Notiz',
  notePlaceholder: 'Zum Beispiel eine Steckdose hinter dem Schrank',
  needFirstName: 'Geben Sie Ihren Vornamen ein',
  needLastName: 'Geben Sie Ihren Nachnamen ein',
  needEmail: 'Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@firma.de',
  sentTitle: 'So einfach bestellt Ihr Kunde.',
  sentText: 'Dies ist eine Demo, es wurde nichts gesendet. In Ihrem eigenen Konfigurator geht diese Bestellung sofort bei Ihnen ein, mit Zeichnung und Stückliste.',
  sentCta: 'Ich möchte auch einen Konfigurator',
  pieces: (n) => `${n} Stück`,
  lines: { carcass: 'Korpus', doors: 'Türen', shelves: 'Einlegeböden', rails: 'Kleiderstangen', lift: 'Kleiderlift', drawers: 'Schubladen', shoes: 'Schuhböden', handles: 'Griffe', back: 'Rückwand', plinth: 'Sockel', side: 'Sichtseite', filler: 'Passleisten' },
  blackMetal: 'Mattschwarz',
  fillerText: 'Mit Übermaß geliefert',
  finishes: { eiklicht: 'Eiche hell', eik: 'Eiche natur', eikgrijs: 'Eiche grau', noten: 'Nussbaum', wenge: 'Eiche dunkel' },
  interiors: {
    planken: 'Einlegeböden', hang: 'Kleiderstange', hang2: 'Zwei Böden und Kleiderstange', hang3: 'Drei Böden und Kleiderstange', hang2b: 'Kleiderstange mit Bodenfach',
    dubbel: 'Doppelte Kleiderstange', hang2d1: 'Kleiderstange und eine Schublade', hang1d1o: 'Kleiderstange, Schublade und Fach', hangd2: 'Kleiderstange und zwei Schubladen', ladenhang: 'Kleiderstange und drei Schubladen',
    pd1: 'Böden und eine Schublade', pd1o: 'Böden, Schublade und Fach', pd2: 'Böden und zwei Schubladen', pd2o: 'Böden, zwei Schubladen und Fach', laden: 'Böden und drei Schubladen', pd4: 'Böden und vier Schubladen',
    lift: 'Kleiderlift und Böden', liftd2: 'Kleiderlift und zwei Schubladen', liftd2o: 'Kleiderlift, Schubladen und Fach', liftd3: 'Kleiderlift und drei Schubladen',
    split: 'Hängefach mit Regalteil', schoenen: 'Schuhregal', leeg: 'Leeres Fach', techniek: 'Technikschrank',
  },
};

const fr: CabinetStrings = {
  intl: 'fr-BE',
  loading: 'Votre dressing se prépare',
  noWebgl: "L'aperçu 3D n'a pas pu se charger sur cet appareil.",
  viewer: 'Aperçu 3D de votre dressing',
  placement: 'Emplacement',
  addModule: 'Ajouter un module',
  addFirst: 'Ajoutez votre premier module',
  material: 'Matériau du dressing',
  module: 'Module',
  overview: 'Récapitulatif et commande',
  close: 'Fermer',
  back: 'Retour',
  smaller: (n) => `Réduire : ${n.toLowerCase()}`,
  larger: (n) => `Augmenter : ${n.toLowerCase()}`,
  min: (cm) => `La valeur minimale est de ${cm} cm`,
  max: (cm) => `La valeur maximale est de ${cm} cm`,
  width: 'Largeur',
  height: 'Hauteur',
  depth: 'Profondeur',
  ceiling: 'Plafond',
  flatPart: 'Partie droite',
  slantedPart: 'Partie en pente',
  knee: 'Pied-droit',
  slanted: (cm) => `pente ${cm} cm`,
  roomTitle: 'Où placer votre dressing ?',
  types: { vrij: 'Autoportant', half: 'Contre 1 mur', ingebouwd: 'Entre 2 murs' },
  wallQuestion: 'De quel côté se trouve le mur ?',
  wallSide: 'Côté du mur',
  left: 'Gauche',
  right: 'Droite',
  slopes: { geen: 'Droit', links: 'Pente à gauche', rechts: 'Pente à droite', beide: 'Des deux côtés' },
  empty: 'Vider le dressing',
  emptied: 'Tous les modules ont été supprimés.',
  single: 'Module simple',
  double: 'Module double',
  singleShort: 'Simple',
  doubleShort: 'Double',
  oneDoor: '1 porte',
  twoDoors: '2 portes',
  noRoomForDouble: "Il n'y a plus de place pour un module double.",
  propose: 'Proposez-moi un aménagement',
  proposed: 'Nouvelle proposition selon vos dimensions.',
  pickInterior: (cm) => `${cm} cm de large. Choisissez l'aménagement.`,
  wide: (cm) => `${cm} cm de large`,
  front: 'Façade',
  withDoors: 'Avec portes',
  door: 'Porte',
  doors: 'Portes',
  open: 'Ouvert',
  moveLeft: 'Vers la gauche',
  moveRight: 'Vers la droite',
  flip: "Inverser le sens d'ouverture",
  flipForced: "Sous une pente, la porte s'ouvre toujours vers le côté haut",
  remove: 'Supprimer le module',
  more: (n) => `Encore ${n} ${n === 1 ? 'option' : 'options'}`,
  toTop: 'Retour en haut',
  slopeDouble: 'Sous la pente, un module double ne peut être qu’ouvert, sans portes. Sinon, une porte heurterait le plafond.',
  slopeSplit: (n) => `Le module ${n} se trouve sous la pente et a été divisé en deux modules simples.`,
  swapped: (from, n, to) => `« ${from} » ne rentre plus dans le module ${n} et a été remplacé par « ${to} ».`,
  shrunk: 'Votre dressing est devenu plus étroit, les derniers modules ont donc été retirés.',
  priceEmpty: 'Votre prix suivra',
  priceEmptyText: 'Ajoutez un module',
  inclVat: 'TVA comprise',
  order: 'Commander',
  sheetTitle: 'Votre dressing',
  sheetText: 'Avant la production, vous recevez un plan à approuver.',
  breakdown: 'Détail du prix',
  included: 'Compris',
  free: 'Gratuit',
  discount: 'Remise sur volume',
  delivery: 'Livraison',
  from: (d) => `à partir du ${d}`,
  firstName: 'Prénom',
  lastName: 'Nom',
  email: 'E-mail',
  emailHelp: 'Ceci est une démo : vos données ne sont ni envoyées ni conservées.',
  note: 'Remarque',
  notePlaceholder: 'Par exemple une prise derrière le dressing',
  needFirstName: 'Indiquez votre prénom',
  needLastName: 'Indiquez votre nom',
  needEmail: 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.be',
  sentTitle: 'Votre client commande aussi facilement.',
  sentText: "Ceci est une démo, rien n'a été envoyé. Dans votre propre configurateur, cette commande vous parvient aussitôt, avec le plan et la nomenclature.",
  sentCta: 'Je veux aussi un configurateur',
  pieces: (n) => (n === 1 ? '1 pièce' : `${n} pièces`),
  lines: { carcass: 'Caisson', doors: 'Portes', shelves: 'Étagères', rails: 'Tringles', lift: 'Tringle relevable', drawers: 'Tiroirs', shoes: 'Étagères à chaussures', handles: 'Poignées', back: 'Panneau arrière', plinth: 'Plinthe', side: 'Côté apparent', filler: 'Tasseaux de finition' },
  blackMetal: 'Noir mat',
  fillerText: 'Livrés plus grands',
  finishes: { eiklicht: 'Chêne clair', eik: 'Chêne naturel', eikgrijs: 'Chêne gris', noten: 'Noyer', wenge: 'Chêne foncé' },
  interiors: {
    planken: 'Étagères', hang: 'Tringle', hang2: 'Deux étagères et tringle', hang3: 'Trois étagères et tringle', hang2b: 'Tringle et étagère basse',
    dubbel: 'Double tringle', hang2d1: 'Tringle et un tiroir', hang1d1o: 'Tringle, tiroir et niche', hangd2: 'Tringle et deux tiroirs', ladenhang: 'Tringle et trois tiroirs',
    pd1: 'Étagères et un tiroir', pd1o: 'Étagères, tiroir et niche', pd2: 'Étagères et deux tiroirs', pd2o: 'Étagères, deux tiroirs et niche', laden: 'Étagères et trois tiroirs', pd4: 'Étagères et quatre tiroirs',
    lift: 'Tringle relevable et étagères', liftd2: 'Tringle relevable et deux tiroirs', liftd2o: 'Tringle relevable, tiroirs et niche', liftd3: 'Tringle relevable et trois tiroirs',
    split: "Penderie et colonne d'étagères", schoenen: 'Range-chaussures', leeg: 'Compartiment vide', techniek: 'Placard technique',
  },
};

const es: CabinetStrings = {
  intl: 'es-ES',
  loading: 'Preparando su armario',
  noWebgl: 'La vista 3D no se ha podido cargar en este dispositivo.',
  viewer: 'Vista 3D de su armario',
  placement: 'Ubicación',
  addModule: 'Añadir un módulo',
  addFirst: 'Añada su primer módulo',
  material: 'Material del armario',
  module: 'Módulo',
  overview: 'Resumen y pedido',
  close: 'Cerrar',
  back: 'Volver',
  smaller: (n) => `Reducir ${n.toLowerCase()}`,
  larger: (n) => `Aumentar ${n.toLowerCase()}`,
  min: (cm) => `El valor mínimo es ${cm} cm`,
  max: (cm) => `El valor máximo es ${cm} cm`,
  width: 'Ancho',
  height: 'Alto',
  depth: 'Fondo',
  ceiling: 'Techo',
  flatPart: 'Parte recta',
  slantedPart: 'Parte inclinada',
  knee: 'Pared baja',
  slanted: (cm) => `inclinación ${cm} cm`,
  roomTitle: '¿Dónde irá su armario?',
  types: { vrij: 'Independiente', half: 'Contra 1 pared', ingebouwd: 'Entre 2 paredes' },
  wallQuestion: '¿En qué lado está la pared?',
  wallSide: 'Lado de la pared',
  left: 'Izquierda',
  right: 'Derecha',
  slopes: { geen: 'Recto', links: 'Inclinado a la izquierda', rechts: 'Inclinado a la derecha', beide: 'Ambos lados' },
  empty: 'Vaciar el armario',
  emptied: 'Se han eliminado todos los módulos.',
  single: 'Módulo simple',
  double: 'Módulo doble',
  singleShort: 'Simple',
  doubleShort: 'Doble',
  oneDoor: '1 puerta',
  twoDoors: '2 puertas',
  noRoomForDouble: 'Ya no hay espacio para un módulo doble.',
  propose: 'Propónganme una distribución',
  proposed: 'Nueva propuesta según sus medidas.',
  pickInterior: (cm) => `${cm} cm de ancho. Elija la distribución.`,
  wide: (cm) => `${cm} cm de ancho`,
  front: 'Frente',
  withDoors: 'Con puertas',
  door: 'Puerta',
  doors: 'Puertas',
  open: 'Abierto',
  moveLeft: 'Mover a la izquierda',
  moveRight: 'Mover a la derecha',
  flip: 'Invertir la apertura',
  flipForced: 'Bajo una inclinación, la puerta siempre se abre hacia el lado alto',
  remove: 'Eliminar módulo',
  more: (n) => `${n} ${n === 1 ? 'opción más' : 'opciones más'}`,
  toTop: 'Volver arriba',
  slopeDouble: 'Bajo la inclinación, un módulo doble solo puede ser abierto, sin puertas. De lo contrario, una puerta golpearía el techo.',
  slopeSplit: (n) => `El módulo ${n} está bajo la inclinación y se ha dividido en dos módulos simples.`,
  swapped: (from, n, to) => `«${from}» ya no cabe en el módulo ${n} y se ha sustituido por «${to}».`,
  shrunk: 'Su armario es ahora más estrecho, por eso se han eliminado los últimos módulos.',
  priceEmpty: 'Su precio aparecerá aquí',
  priceEmptyText: 'Añada un módulo',
  inclVat: 'IVA incl.',
  order: 'Pedir',
  sheetTitle: 'Su armario',
  sheetText: 'Antes de fabricar, recibirá un plano para su aprobación.',
  breakdown: 'Desglose del precio',
  included: 'Incluido',
  free: 'Gratis',
  discount: 'Descuento por volumen',
  delivery: 'Entrega',
  from: (d) => `a partir del ${d}`,
  firstName: 'Nombre',
  lastName: 'Apellidos',
  email: 'Correo electrónico',
  emailHelp: 'Esto es una demo: sus datos no se envían ni se guardan.',
  note: 'Nota',
  notePlaceholder: 'Por ejemplo, un enchufe detrás del armario',
  needFirstName: 'Introduzca su nombre',
  needLastName: 'Introduzca sus apellidos',
  needEmail: 'Introduzca un correo válido, por ejemplo nombre@empresa.es',
  sentTitle: 'Así de fácil hace el pedido su cliente.',
  sentText: 'Esto es una demo, no se ha enviado nada. En su propio configurador, este pedido le llega al instante, con el plano y la lista de piezas.',
  sentCta: 'Yo también quiero un configurador',
  pieces: (n) => (n === 1 ? '1 pieza' : `${n} piezas`),
  lines: { carcass: 'Estructura', doors: 'Puertas', shelves: 'Estantes', rails: 'Barras para colgar', lift: 'Barra abatible', drawers: 'Cajones', shoes: 'Estantes para zapatos', handles: 'Tiradores', back: 'Panel trasero', plinth: 'Zócalo', side: 'Lateral acabado', filler: 'Listones de ajuste' },
  blackMetal: 'Negro mate',
  fillerText: 'Se entregan más grandes',
  finishes: { eiklicht: 'Roble claro', eik: 'Roble natural', eikgrijs: 'Roble gris', noten: 'Nogal', wenge: 'Roble oscuro' },
  interiors: {
    planken: 'Estantes', hang: 'Barra para colgar', hang2: 'Dos estantes y barra', hang3: 'Tres estantes y barra', hang2b: 'Barra con hueco inferior',
    dubbel: 'Doble barra', hang2d1: 'Barra y un cajón', hang1d1o: 'Barra, cajón y hueco', hangd2: 'Barra y dos cajones', ladenhang: 'Barra y tres cajones',
    pd1: 'Estantes y un cajón', pd1o: 'Estantes, cajón y hueco', pd2: 'Estantes y dos cajones', pd2o: 'Estantes, dos cajones y hueco', laden: 'Estantes y tres cajones', pd4: 'Estantes y cuatro cajones',
    lift: 'Barra abatible y estantes', liftd2: 'Barra abatible y dos cajones', liftd2o: 'Barra abatible, cajones y hueco', liftd3: 'Barra abatible y tres cajones',
    split: 'Colgador y columna de estantes', schoenen: 'Zapatero', leeg: 'Compartimento vacío', techniek: 'Armario técnico',
  },
};

export const CABINET_STRINGS: Record<string, CabinetStrings> = { nl, en, de, fr, es };
