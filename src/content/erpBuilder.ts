// Modules of the ERP builder on /services/custom-erp: the visitor picks what
// the company needs and asks for a quote. The
// modules follow the course of an order. Also holds the note text for OPS.

export type ErpModule = {
  id: string;
  name: string;
  text: string;
  /** Core of the module, always in the base price. */
  included: string[];
  /** Optional parts; each one adds to the price. */
  parts: string[];
};
export type ErpPhase = { title: string; modules: ErpModule[] };

export type ErpBuilderCopy = {
  title: string;
  text: string;
  phases: ErpPhase[];
  /** Step names, short enough for a phone. */
  steps: [string, string, string];
  partsTitle: string;
  included: string;
  partsText: string;
  hostingTitle: string;
  hostingText: string;
  hostingOptions: { id: ErpHosting; name: string; text: string }[];
  /** "{price}" is the monthly amount. */
  perMonth: string;
  noMonthly: string;
  next: string;
  back: string;
  skipToForm: string;
  priceLabel: string;
  /** "{low}" and "{high}" are amounts. */
  priceRange: string;
  priceOnce: string;
  priceHosting: string;
  priceDisclaimer: string;
  /** Accessible name of the bin on a card or slot, with {module}. */
  removeLabel: string;
  /** Shown on the card for a moment right after adding it. */
  added: string;
  customPart: string;
  summaryTitle: string;
  /** "{module}" is replaced by the module the suggestion fits with. */
  suggest: string;
  priceNote: string;
  countOne: string;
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
  noteHosting: string;
  notePrice: string;
  noteAll: string;
  noteAllBut: string;
};

export type ErpSelection = Record<string, string[]>;
export type ErpHosting = 'semanu' | 'self';
export type ErpAnswers = { users: string; make: string; software: string; extra: string; hosting?: string; price?: string };

/*
 * Indicative price. Amounts are in euro, excluding VAT.
 * A module has a base price (medium or heavy) and every part adds to it. The
 * range is wide while only the module is known and narrows once parts are
 * chosen. Parts are listed by position, so the amounts hold in every language.
 */
const MODULE_MEDIUM = 2500;
const MODULE_HEAVY = 4000;
const HEAVY_MODULES = ['quotes', 'dealers', 'drawings', 'production', 'planning', 'installation'];
const PART = 285; // about 3 hours
const PART_HEAVY = 760; // about 8 hours: integrations, scanning, generated drawings
const HEAVY_PARTS: Record<string, number[]> = {
  crm: [1],
  quotes: [1, 4],
  dealers: [0, 2, 3],
  documents: [1, 5],
  drawings: [0, 1, 2, 3, 4, 5, 7],
  purchasing: [1, 4],
  stock: [3],
  production: [1, 2],
  planning: [2, 3],
  installation: [0, 5],
  service: [4],
  quality: [2, 3],
  time: [2, 6],
  invoicing: [1, 2, 4, 5],
  reporting: [2, 4],
};
/** Parts that are a project of their own: the product configurator. */
const OWN_PRICE: Record<string, Record<number, number>> = { quotes: { 0: 2500 } };
const SPREAD_OPEN = 1.5;
const SPREAD_DETAILED = 1.25;

/** Hosting, maintenance and SLA by SEMANU, per month. */
export const ERP_HOSTING_MONTHLY = 195;

/** Low and high end for the selection, rounded to 100; null with nothing chosen. */
export function erpPrice(phases: ErpPhase[], selection: ErpSelection): { low: number; high: number } | null {
  let low = 0;
  let high = 0;
  for (const m of phases.flatMap((p) => p.modules)) {
    const picked = selection[m.id];
    if (!picked) continue;
    let amount = HEAVY_MODULES.includes(m.id) ? MODULE_HEAVY : MODULE_MEDIUM;
    m.parts.forEach((part, i) => {
      if (!picked.includes(part)) return;
      amount += OWN_PRICE[m.id]?.[i] ?? (HEAVY_PARTS[m.id]?.includes(i) ? PART_HEAVY : PART);
    });
    low += amount;
    high += amount * (picked.length ? SPREAD_DETAILED : SPREAD_OPEN);
  }
  const round = (n: number) => Math.round(n / 100) * 100;
  return low ? { low: round(low), high: round(high) } : null;
}

/** €9.000, with the thousands separator of the page language. */
export const euro = (n: number, locale: string) => `€${n.toLocaleString(locale === 'nl' ? 'nl-BE' : locale)}`;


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
    [copy.noteHosting, answers.hosting],
    [copy.notePrice, answers.price],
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
      const rest = m.parts.filter((p) => !parts.includes(p));
      // With most parts ticked, naming the missing ones is shorter; a lead holds 4000 characters.
      const list = !rest.length ? copy.noteAll : rest.length < parts.length ? `${copy.noteAllBut} ${rest.join(', ')}` : parts.join(', ');
      return `- ${m.name}${parts.length ? `: ${list}` : ''}`;
    }),
    facts.length ? `\n${facts.join('\n')}` : '',
    answers.extra.trim() ? `\n${copy.noteExtra}:\n${answers.extra.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export const ERP_BUILDER_NL: ErpBuilderCopy = {
  title: 'Stel uw ERP samen',
  text: 'Kies wat uw bedrijf nodig heeft. Alles komt samen in één dashboard en elke module bouwen we rond uw manier van werken.',
  phases: [
    {
      title: 'Verkopen',
      modules: [
        {
          id: 'crm',
          name: 'CRM',
          text: 'Elke klant en elke aanvraag op één plaats.',
          included: ['Klanten en contacten', 'Taken en herinneringen'],
          parts: ['Leads en opvolging', 'Mails in het dossier', 'Aanvragen van uw website', 'Agenda en bezoekverslagen', 'Historiek per klant'],
        },
        {
          id: 'quotes',
          name: 'Offerte',
          text: 'Uw klant of verkoper stelt het product samen en de prijs klopt meteen (CPQ).',
          included: ['Voorcalculatie', 'Versies en historiek'],
          parts: ['Productconfigurator', 'Prijslogica en marges', 'Kortingen en goedkeuring', 'Varianten', 'Online ondertekenen', 'Automatische opvolging', 'Orderbevestiging', 'Meerdere talen'],
        },
        {
          id: 'portal',
          name: 'Klantenportaal',
          text: 'Uw klant volgt zelf zijn bestelling.',
          included: ['Status van de bestelling', 'Documenten'],
          parts: ['Goedkeuringen', 'Meldingen', 'Facturen en betalingen', 'Nabestellen', 'Service aanvragen', 'Berichten'],
        },
        {
          id: 'dealers',
          name: 'Dealers en webshop',
          text: 'Uw dealers en webshop bestellen rechtstreeks in uw systeem.',
          included: ['Prijzen per dealer', 'Zelf bestellen'],
          parts: ['Koppeling met uw webshop', 'Commissies', 'Bestellingen via EDI', 'Dealers maken zelf offertes', 'Huisstijl per dealer', 'Voorraad en levertijd tonen'],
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
          included: ['Stuklijst', 'Leverbon'],
          parts: ['Zaaglijst', 'Nesting', 'Picklijst', 'Bestelbon', 'Laadlijst', 'CAD en DXF bestanden', 'Handleidingen', 'Etiketten en barcodes'],
        },
        {
          id: 'drawings',
          name: 'Tekeningen',
          text: 'Technische tekeningen en de voorbereiding van uw plannen, uit dezelfde gegevens.',
          included: ['Technische tekening', 'Revisiebeheer'],
          parts: ['Stuklijst uit CAD inlezen', 'Gevelaanzichten', 'Inplantingsplan', 'Funderingsplan', 'Elektriciteits- en sanitair plan', 'Voorbereiding vergunningsdossier', 'Goedkeuring door de klant', 'STEP en 3D-bestanden'],
        },
        {
          id: 'purchasing',
          name: 'Aankoop',
          text: 'U bestelt wat de stuklijst vraagt.',
          included: ['Leveranciers en prijzen', 'Levertermijnen'],
          parts: ['Bestelvoorstel uit de stuklijst', 'Materiaalbehoefte (MRP)', 'Uitbesteed werk', 'Prijsaanvragen', 'Controle van aankoopfacturen', 'Goedkeuring van bestellingen', 'Raamcontracten'],
        },
        {
          id: 'stock',
          name: 'Voorraad',
          text: 'U weet wat er ligt en voor welk project het bedoeld is.',
          included: ['Voorraad per locatie', 'Inventaris'],
          parts: ['Minimumvoorraad', 'Reservatie per project', 'Ontvangst en deelleveringen', 'Scannen', 'Interne verplaatsingen', 'Voorraadwaarde', 'Consignatie'],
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
          included: ['Werkorders', 'Voortgang per order'],
          parts: ['Status per werkpost', 'Scannen op de vloer', 'Koppeling met CNC-machines', 'Onderhoud van machines', 'Restmateriaal', 'Werkinstructies op scherm', 'Uren per bewerking', 'Uitval en herwerk'],
        },
        {
          id: 'planning',
          name: 'Planning',
          text: 'Productie, levering en ploegen in één kalender.',
          included: ['Productieplanning', 'Leverdatum voor de klant'],
          parts: ['Plaatsingsplanning', 'Ploegen en voertuigen', 'Transport en ritten', 'Capaciteit', 'Afwezigheden', 'Mijlpalen per project', 'Waarschuwing bij vertraging'],
        },
        {
          id: 'installation',
          name: 'Plaatsing',
          text: 'Uw plaatsers hebben alles bij zich op hun telefoon.',
          included: ['Werfapp', "Foto's"],
          parts: ['Opmeting ter plaatse', 'Tekeningen op de werf', 'Meerwerk noteren', 'Opleverbon met handtekening', 'Restpunten', 'Werken zonder internet', 'Gereedschap en materieel'],
        },
        {
          id: 'service',
          name: 'Service',
          text: 'Na de oplevering blijft het dossier gewoon doorlopen.',
          included: ['Meldingen van klanten', 'Herstellingen'],
          parts: ['Onderhoudscontracten', 'Garantie', 'Wisselstukken', 'Planning van techniekers', 'Werkbon op de telefoon', 'Historiek per toestel'],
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
          included: ['Keuringen', 'Afwijkingen en klachten'],
          parts: ['Lot- en serienummers', 'Materiaalcertificaten', 'CE en prestatieverklaring', 'Digitaal productpaspoort', 'Checklists per stap', 'IJking van meetmiddelen', 'ISO-documenten en audits'],
        },
        {
          id: 'time',
          name: 'Tijdregistratie',
          text: 'Uren per project, naast het budget dat u voorzag.',
          included: ['Uren per project', 'Verlof en ziekte'],
          parts: ['Budget per project', 'Onderaannemers', 'Export naar loonverwerking', 'In- en uitklokken', 'Uren goedkeuren', 'Overuren', 'Aanwezigheid op de werf (Checkinatwork)'],
        },
        {
          id: 'invoicing',
          name: 'Facturatie',
          text: 'De factuur vertrekt vanuit hetzelfde dossier.',
          included: ['Voorschotten en schijven', 'Herinneringen'],
          parts: ['Meerwerk', 'Peppol', 'Online betalen', 'Abonnementen', 'Koppeling met uw boekhouding', 'Vorderingsstaten', "Creditnota's", 'Meerdere munten en btw-regels'],
        },
        {
          id: 'reporting',
          name: 'Rapportage',
          text: 'U ziet per project en per maand waar u geld verdient.',
          included: ['Marge per project', 'Nacalculatie'],
          parts: ['Slaagkans van offertes', 'Op tijd geleverd (OTIF)', 'Benutting van machines (OEE)', 'Betaaltermijn van klanten (DSO)', 'Cashflowprognose', 'Orderportefeuille', 'Doorlooptijd', 'Export naar Excel'],
        },
      ],
    },
  ],
  steps: ['Modules', 'Onderdelen', 'Hosting en SLA'],
  partsTitle: 'Wat moet elke module kunnen?',
  included: 'Inbegrepen',
  partsText: 'De basis is inbegrepen. Duid aan wat u extra nodig hebt. Hoe meer u aanduidt, hoe preciezer uw richtprijs wordt.',
  hostingTitle: 'Wie zorgt voor hosting en onderhoud?',
  hostingText: 'U wordt in beide gevallen eigenaar van uw software. Later wisselen kan ook.',
  hostingOptions: [
    { id: 'semanu', name: 'SEMANU regelt het', text: 'Hosting in de EU, back-ups, beveiligingsupdates, onderhoud en een SLA.' },
    { id: 'self', name: 'Wij regelen het zelf', text: 'U host het systeem in uw eigen omgeving en zorgt zelf voor het onderhoud.' },
  ],
  perMonth: '{price} per maand',
  noMonthly: 'Geen maandbedrag',
  next: 'Volgende',
  back: 'Vorige stap',
  skipToForm: 'Meteen een offerte aanvragen',
  priceLabel: 'Richtprijs',
  priceRange: '{low} tot {high}',
  priceOnce: 'eenmalig, exclusief btw',
  priceHosting: 'plus {price} per maand voor hosting en SLA',
  priceDisclaimer: 'Dit is een raming. U krijgt altijd een offerte op maat.',
  removeLabel: '{module} weglaten',
  added: 'Toegevoegd',
  customPart: 'Plus wat uw bedrijf nog nodig heeft',
  summaryTitle: 'Uw systeem',
  suggest: 'Sluit aan bij {module}:',
  priceNote: 'Starten kan vanaf €2.500 eenmalig, exclusief btw. Kies een module en u ziet meteen uw richtprijs.',
  countOne: 'module gekozen',
  count: 'modules gekozen',
  baseTitle: 'Dit kan in elke module',
  base: ['Op maat van uw processen', 'AI die aanvragen analyseert', 'Automatische meldingen', 'Rechten per gebruiker', 'Volledige audit trail: wie deed wat en wanneer', 'Koppeling met uw bestaande software'],
  openForm: 'Offerte aanvragen',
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
  noteHosting: 'Hosting en SLA',
  notePrice: 'Getoonde richtprijs',
  noteAll: 'alle onderdelen',
  noteAllBut: 'alles behalve',
};
