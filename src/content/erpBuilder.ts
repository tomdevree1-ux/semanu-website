// Modules of the ERP builder on /services/custom-erp: the visitor picks what
// the company needs, sees a sample dashboard grow and asks for a quote. The
// modules follow the course of an order. Also holds the note text for OPS.

export type ErpModule = {
  id: string;
  name: string;
  text: string;
  parts: string[];
  /** Sample figure on the dashboard preview. */
  sample: { value: string; label: string };
};
export type ErpPhase = { title: string; modules: ErpModule[] };

export type ErpBuilderCopy = {
  title: string;
  text: string;
  phases: ErpPhase[];
  /** Ready-made starting points; the first one is on when the page opens. */
  presetsTitle: string;
  presets: { name: string; modules: string[] }[];
  panelHint: string;
  addModule: string;
  removeModule: string;
  customPart: string;
  previewCompany: string;
  previewTitle: string;
  previewHome: string;
  previewEmpty: string;
  previewNote: string;
  /** One sample order: every step belongs to a module, so gaps are visible. */
  orderTitle: string;
  orderSteps: { module: string; label: string }[];
  orderCount: string;
  orderMissing: string;
  /** "{module}" is replaced by the module the suggestion fits with. */
  suggest: string;
  priceNote: string;
  count: string;
  baseTitle: string;
  base: string[];
  openForm: string;
  formTitle: string;
  formText: string;
  users: string;
  userOptions: string[];
  make: string;
  makeOptions: string[];
  software: string;
  softwarePlaceholder: string;
  extra: string;
  extraPlaceholder: string;
  submit: string;
  needModule: string;
  okTitle: string;
  okText: string;
  noteTitle: string;
  noteUsers: string;
  noteMake: string;
  noteSoftware: string;
  noteExtra: string;
};

export type ErpSelection = Record<string, string[]>;
export type ErpAnswers = { users: string; make: string; software: string; extra: string };

/** Modules that lean on each other, in order of preference (any language). */
const ERP_PAIRS: Record<string, string[]> = {
  crm: ['quotes'],
  quotes: ['documents', 'crm'],
  dealers: ['quotes', 'portal'],
  portal: ['service'],
  documents: ['drawings', 'purchasing'],
  drawings: ['documents'],
  purchasing: ['stock'],
  stock: ['purchasing'],
  production: ['planning', 'quality', 'stock'],
  planning: ['production', 'installation'],
  installation: ['service', 'planning'],
  service: ['portal'],
  quality: ['production'],
  time: ['reporting'],
  invoicing: ['reporting'],
  reporting: ['time'],
};

/** One module that fits the selection, looking at the last opened module first. */
export function erpSuggestion(selection: ErpSelection, active: string): { from: string; to: string } | null {
  for (const from of [active, ...Object.keys(selection)]) {
    if (!selection[from]) continue;
    const to = ERP_PAIRS[from]?.find((id) => !selection[id]);
    if (to) return { from, to };
  }
  return null;
}

/** The selection as readable text for the lead card in OPS. */
export function erpNote(copy: ErpBuilderCopy, selection: ErpSelection, answers: ErpAnswers): string {
  const modules = copy.phases.flatMap((p) => p.modules).filter((m) => selection[m.id]);
  const facts = [
    [copy.noteUsers, answers.users],
    [copy.noteMake, answers.make],
    [copy.noteSoftware, answers.software.trim()],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`);
  return [
    `${copy.noteTitle} (${modules.length})`,
    ...modules.map((m) => {
      const parts = m.parts.filter((p) => selection[m.id].includes(p));
      return `- ${m.name}${parts.length ? `: ${parts.join(', ')}` : ''}`;
    }),
    facts.length ? `\n${facts.join('\n')}` : '',
    answers.extra.trim() ? `\n${copy.noteExtra}:\n${answers.extra.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export const ERP_BUILDER_NL: ErpBuilderCopy = {
  title: 'Eén dashboard voor uw hele bedrijf',
  text: 'Kies wat u nodig hebt en zie uw systeem groeien. Dit zijn voorbeelden: elke module bouwen we rond uw manier van werken.',
  phases: [
    {
      title: 'Verkopen',
      modules: [
        {
          id: 'crm',
          name: 'CRM',
          text: 'Elke klant en elke aanvraag op één plaats.',
          parts: ['Klanten en contacten', 'Leads en opvolging', 'Mails in het dossier', 'Taken en herinneringen'],
          sample: { value: '12', label: 'open aanvragen' },
        },
        {
          id: 'quotes',
          name: 'Offerte',
          text: 'Uw klant of verkoper stelt het product samen en de prijs klopt meteen (CPQ).',
          parts: ['Productconfigurator', 'Voorcalculatie', 'Prijslogica en marges', 'Kortingen en goedkeuring', 'Varianten', 'Online ondertekenen', 'Automatische opvolging'],
          sample: { value: '€ 184.000', label: 'aan open offertes' },
        },
        {
          id: 'portal',
          name: 'Klantenportaal',
          text: 'Uw klant volgt zelf zijn bestelling.',
          parts: ['Status van de bestelling', 'Documenten', 'Goedkeuringen', 'Meldingen'],
          sample: { value: '8', label: 'wachten op de klant' },
        },
        {
          id: 'dealers',
          name: 'Dealers en webshop',
          text: 'Uw dealers en webshop bestellen rechtstreeks in uw systeem.',
          parts: ['Prijzen per dealer', 'Zelf bestellen', 'Koppeling met uw webshop', 'Commissies', 'Bestellingen via EDI'],
          sample: { value: '9', label: 'nieuwe dealerbestellingen' },
        },
      ],
    },
    {
      title: 'Voorbereiden',
      modules: [
        {
          id: 'documents',
          name: 'Documenten',
          text: 'De goedgekeurde offerte wordt vanzelf een stuklijst en een zaaglijst.',
          parts: ['Stuklijst', 'Zaaglijst', 'Nesting', 'Picklijst', 'Bestelbon', 'Leverbon', 'Laadlijst', 'CAD en DXF bestanden', 'Handleidingen'],
          sample: { value: '5', label: 'stuklijsten klaar' },
        },
        {
          id: 'drawings',
          name: 'Tekeningen',
          text: 'Technische tekeningen en de voorbereiding van uw plannen, uit dezelfde gegevens.',
          parts: ['Technische tekening', 'Stuklijst uit CAD inlezen', 'Gevelaanzichten', 'Inplantingsplan', 'Funderingsplan', 'Elektriciteitsplan', 'Sanitair plan', 'Voorbereiding vergunningsdossier', 'Revisiebeheer'],
          sample: { value: '3', label: 'tekeningen te keuren' },
        },
        {
          id: 'purchasing',
          name: 'Aankoop',
          text: 'U bestelt wat de stuklijst vraagt.',
          parts: ['Bestelvoorstel uit de stuklijst', 'Materiaalbehoefte (MRP)', 'Uitbesteed werk', 'Leveranciers en prijzen', 'Prijsaanvragen', 'Levertermijnen', 'Controle van aankoopfacturen'],
          sample: { value: '7', label: 'bestellingen onderweg' },
        },
        {
          id: 'stock',
          name: 'Voorraad',
          text: 'U weet wat er ligt en voor welk project het bedoeld is.',
          parts: ['Voorraad per locatie', 'Minimumvoorraad', 'Reservatie per project', 'Ontvangst en deelleveringen', 'Scannen', 'Inventaris'],
          sample: { value: '4', label: 'artikels onder minimum' },
        },
      ],
    },
    {
      title: 'Uitvoeren',
      modules: [
        {
          id: 'production',
          name: 'Productie',
          text: 'Iedereen ziet wat er vandaag op de vloer ligt en wat er morgen komt.',
          parts: ['Werkorders', 'Status per werkpost', 'Scannen op de vloer', 'Koppeling met CNC machines', 'Onderhoud van machines', 'Restmateriaal'],
          sample: { value: '17', label: 'werkorders op de vloer' },
        },
        {
          id: 'planning',
          name: 'Planning',
          text: 'Productie, levering en ploegen in één kalender.',
          parts: ['Productieplanning', 'Plaatsingsplanning', 'Ploegen en voertuigen', 'Transport en ritten', 'Capaciteit', 'Leverdatum voor de klant'],
          sample: { value: '96%', label: 'op tijd geleverd' },
        },
        {
          id: 'installation',
          name: 'Plaatsing',
          text: 'Uw plaatsers hebben alles bij zich op hun telefoon.',
          parts: ['Werfapp', 'Tekeningen op de werf', "Foto's", 'Meerwerk noteren', 'Opleverbon met handtekening'],
          sample: { value: '6', label: 'plaatsingen deze week' },
        },
        {
          id: 'service',
          name: 'Service',
          text: 'Na de oplevering blijft het dossier gewoon doorlopen.',
          parts: ['Meldingen van klanten', 'Herstellingen', 'Onderhoudscontracten', 'Garantie', 'Wisselstukken'],
          sample: { value: '2', label: 'open meldingen' },
        },
      ],
    },
    {
      title: 'Opvolgen',
      modules: [
        {
          id: 'quality',
          name: 'Kwaliteit',
          text: 'U toont voor elk stuk waar het vandaan komt en dat het gekeurd is.',
          parts: ['Keuringen', 'Afwijkingen en klachten', 'Lot en serienummers', 'Materiaalcertificaten', 'CE en prestatieverklaring', 'Digitaal productpaspoort'],
          sample: { value: '1', label: 'afwijking te bekijken' },
        },
        {
          id: 'time',
          name: 'Tijdregistratie',
          text: 'Uren per project, naast het budget dat u voorzag.',
          parts: ['Uren per project', 'Verlof en ziekte', 'Budget per project', 'Onderaannemers', 'Export naar loonverwerking'],
          sample: { value: '82%', label: 'van het urenbudget gebruikt' },
        },
        {
          id: 'invoicing',
          name: 'Facturatie',
          text: 'De factuur vertrekt vanuit hetzelfde dossier.',
          parts: ['Voorschotten en schijven', 'Meerwerk', 'Peppol', 'Online betalen', 'Herinneringen', 'Abonnementen', 'Koppeling met uw boekhouding'],
          sample: { value: '€ 42.500', label: 'nog te ontvangen' },
        },
        {
          id: 'reporting',
          name: 'Rapportage',
          text: 'U ziet per project en per maand waar u geld verdient.',
          parts: ['Marge per project', 'Nacalculatie', 'Slaagkans van offertes', 'Op tijd geleverd (OTIF)', 'Benutting van machines (OEE)', 'Betaaltermijn van klanten (DSO)', 'Cashflowprognose'],
          sample: { value: '31%', label: 'marge deze maand' },
        },
      ],
    },
  ],
  presetsTitle: 'Waar wilt u beginnen?',
  presets: [
    { name: 'Van aanvraag tot factuur', modules: ['crm', 'quotes', 'documents', 'purchasing', 'production', 'planning', 'invoicing'] },
    { name: 'Sneller offertes maken', modules: ['crm', 'quotes', 'documents'] },
    { name: 'Grip op de werkplaats', modules: ['documents', 'stock', 'production', 'planning', 'quality'] },
    { name: 'Alles in één systeem', modules: ['crm', 'quotes', 'portal', 'dealers', 'documents', 'drawings', 'purchasing', 'stock', 'production', 'planning', 'installation', 'service', 'quality', 'time', 'invoicing', 'reporting'] },
  ],
  panelHint: 'Duid aan wat voor u telt.',
  addModule: 'Module toevoegen',
  removeModule: 'Module weglaten',
  customPart: 'Plus wat uw bedrijf nog nodig heeft',
  previewCompany: 'Uw bedrijf',
  previewTitle: 'Vandaag in uw bedrijf',
  previewHome: 'Dashboard',
  previewEmpty: 'Kies een module om te beginnen.',
  previewNote: 'De bestelling en de cijfers zijn een voorbeeld.',
  orderTitle: 'Bestelling 2417, poort op maat',
  orderSteps: [
    { module: 'crm', label: 'Aanvraag binnen' },
    { module: 'quotes', label: 'Offerte ondertekend' },
    { module: 'documents', label: 'Stuklijst klaar' },
    { module: 'purchasing', label: 'Materiaal besteld' },
    { module: 'production', label: 'Productie klaar' },
    { module: 'quality', label: 'Gekeurd' },
    { module: 'installation', label: 'Geplaatst' },
    { module: 'invoicing', label: 'Factuur verstuurd' },
  ],
  orderCount: 'stappen in uw systeem',
  orderMissing: 'nog apart',
  suggest: 'Sluit aan bij {module}:',
  priceNote: 'Starten kan vanaf €2.500 eenmalig, exclusief btw. Uw offerte hangt af van de modules die u kiest.',
  count: 'modules gekozen',
  baseTitle: 'Dit kan in elke module',
  base: ['Een eigen scherm per functie', 'AI die aanvragen leest en werk klaarzet', 'Automatische meldingen', 'Rechten per gebruiker', 'Koppelingen met uw bestaande software'],
  openForm: 'Vraag een offerte aan',
  formTitle: 'Offerte aanvragen',
  formText: 'Uw keuze gaat automatisch mee. Wij bellen u om uw manier van werken te begrijpen en maken daarna een offerte op maat.',
  users: 'Met hoeveel mensen zult u ermee werken?',
  userOptions: ['1 tot 5', '6 tot 20', '21 tot 50', 'Meer dan 50'],
  make: 'Hoe produceert u?',
  makeOptions: ['Op maat', 'In serie', 'Allebei'],
  software: 'Welke software gebruikt u vandaag? (optioneel)',
  softwarePlaceholder: 'Bijvoorbeeld Excel, een boekhoudpakket of een tekenprogramma',
  extra: 'Wat moet uw systeem zeker kunnen? (optioneel)',
  extraPlaceholder: 'Bijvoorbeeld: onze plaatsers willen de tekeningen op hun telefoon zien.',
  submit: 'Offerte aanvragen',
  needModule: 'Kies minstens één module.',
  okTitle: 'Bedankt voor uw aanvraag!',
  okText: 'We hebben uw keuze goed ontvangen en nemen persoonlijk contact met u op.',
  noteTitle: 'Offerteaanvraag ERP op maat, gekozen modules',
  noteUsers: 'Aantal gebruikers',
  noteMake: 'Productie',
  noteSoftware: 'Huidige software',
  noteExtra: 'Wat het systeem zeker moet kunnen',
};
