import { CONF_START, confFacts, confPrice, type ConfChoice } from './configuratorBuilder';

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
  phases: ErpPhase[];
  partsTitle: string;
  included: string;
  hostingTitle: string;
  hostingText: string;
  hostingOptions: { id: ErpHosting; name: string; text: string }[];
  /** "{price}" is the monthly amount. */
  perMonth: string;
  noMonthly: string;
  next: string;
  back: string;
  priceLabel: string;
  priceOnce: string;
  priceHosting: string;
  /** Accessible name of the bin on a card or slot, with {module}. */
  removeLabel: string;
  /** Shown on the card for a moment right after adding it. */
  added: string;
  /** Chip per module to type a part of your own. */
  ownPart: string;
  ownPlaceholder: string;
  ownConfirm: string;
  summaryTitle: string;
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
  noteOwn: string;
};

export type ErpSelection = Record<string, string[]>;
export type ErpHosting = 'semanu' | 'self';
export type ErpAnswers = { users: string; make: string; software: string; extra: string; hosting?: string; price?: string };

/*
 * Indicative price. Amounts are in euro, excluding VAT.
 * A module has a base price (medium or heavy) and every part adds to it. The
 * page shows one amount, the estimate plus a margin (Tom, 25 December 2026: the
 * top of the range, no range). The margin is the same with and without parts, so
 * the price never drops when something is added. Parts are listed by position,
 * so the amounts hold in every language. The configurator has its own price list
 * (configuratorBuilder.ts), without the margin.
 */
/** The module that asks its own questions. */
export const CONFIGURATOR = 'configurator';
const MODULE_MEDIUM = 2500;
const MODULE_HEAVY = 4000;
const HEAVY_MODULES = ['quotes', 'webshop', 'dealers', 'drawings', 'production', 'planning', 'installation'];
const PART = 380; // about 4 hours
const PART_HEAVY = 1140; // about 12 hours: integrations, scanning, generated drawings
const HEAVY_PARTS: Record<string, number[]> = {
  crm: [1],
  quotes: [0, 3],
  webshop: [0, 1],
  dealers: [1, 2],
  articles: [1],
  documents: [1, 5],
  drawings: [0, 1, 2, 3, 4, 5, 7],
  purchasing: [1, 4],
  stock: [3],
  production: [1, 2],
  planning: [2],
  delivery: [0, 1, 4],
  installation: [0, 5],
  service: [4],
  quality: [2, 3],
  time: [2, 6],
  invoicing: [1, 2, 4, 5],
  reporting: [2, 4],
};
const MARGIN = 1.2;

/** Hosting, maintenance and SLA by SEMANU, per month. */
export const ERP_HOSTING_MONTHLY = 195;

/** Parts the visitor typed: limited, so the note of a lead always stays under 4000 characters. */
export const ERP_OWN_MAX = 12;
export const ERP_OWN_LENGTH = 50;
export const ERP_EXTRA_LENGTH = 600;

/** What the visitor typed for a module, i.e. everything that is not one of its own parts. */
export const ownParts = (m: ErpModule, selection: ErpSelection) => (selection[m.id] ?? []).filter((p) => !m.parts.includes(p));

/** Price shown for the selection, rounded to 100; null with nothing chosen. */
export function erpPrice(phases: ErpPhase[], selection: ErpSelection, conf: ConfChoice = CONF_START): number | null {
  let total = 0;
  let own = 0;
  for (const m of phases.flatMap((p) => p.modules)) {
    const picked = selection[m.id];
    if (!picked) continue;
    if (m.id === CONFIGURATOR) own = confPrice(conf);
    let amount = m.id === CONFIGURATOR ? 0 : HEAVY_MODULES.includes(m.id) ? MODULE_HEAVY : MODULE_MEDIUM;
    m.parts.forEach((part, i) => {
      if (!picked.includes(part)) return;
      amount += HEAVY_PARTS[m.id]?.includes(i) ? PART_HEAVY : PART;
    });
    total += amount + ownParts(m, selection).length * PART;
  }
  return total || own ? Math.round((total * MARGIN + own) / 100) * 100 : null;
}

/** €9.000, with the thousands separator of the page language. */
export const euro = (n: number, locale: string) => `€${n.toLocaleString(locale === 'nl' ? 'nl-BE' : locale)}`;


/** The selection as readable text for the lead card in OPS. */
export function erpNote(copy: ErpBuilderCopy, selection: ErpSelection, answers: ErpAnswers, conf: ConfChoice = CONF_START): string {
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
  const own = modules.flatMap((m) => {
    const typed = ownParts(m, selection);
    return typed.length ? [`- ${m.name}: ${typed.join(', ')}`] : [];
  });
  return [
    `${copy.noteTitle} (${modules.length})`,
    ...modules.map((m) => {
      if (m.id === CONFIGURATOR) return `- ${m.name}: ${[...confFacts(conf), ...(selection[m.id] ?? [])].join(', ')}`;
      const parts = m.parts.filter((p) => selection[m.id].includes(p));
      const rest = m.parts.filter((p) => !parts.includes(p));
      // With most parts ticked, naming the missing ones is shorter; a lead holds 4000 characters.
      const list = !rest.length ? copy.noteAll : rest.length < parts.length ? `${copy.noteAllBut} ${rest.join(', ')}` : parts.join(', ');
      return `- ${m.name}${parts.length ? `: ${list}` : ''}`;
    }),
    own.length ? `\n${copy.noteOwn}:\n${own.join('\n')}` : '',
    facts.length ? `\n${facts.join('\n')}` : '',
    answers.extra.trim() ? `\n${copy.noteExtra}:\n${answers.extra.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export const ERP_BUILDER_NL: ErpBuilderCopy = {
  title: 'Bereken de prijs van uw ERP op maat',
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
          id: 'configurator',
          name: 'Configurator',
          text: 'Uw klant of verkoper stelt het product zelf samen (CPQ).',
          // Its questions, parts and prices are in configuratorBuilder.ts.
          included: ['3D-weergave', 'Prijs tijdens het samenstellen', 'Productieregels', 'Offerteaanvraag per mail', 'Twee talen'],
          parts: [],
        },
        {
          id: 'quotes',
          name: 'Offerte',
          text: 'Uw verkoper maakt een offerte en de prijs klopt meteen.',
          included: ['Voorcalculatie', 'Versies en historiek'],
          parts: ['Prijslogica en marges', 'Kortingen en goedkeuring', 'Varianten', 'Online ondertekenen', 'Automatische opvolging', 'Orderbevestiging', 'Meerdere talen'],
        },
        {
          id: 'webshop',
          name: 'Webshop',
          text: 'Uw klanten bestellen online en de order staat meteen in uw systeem.',
          included: ['Artikelen en prijzen online', 'Orders in uw systeem'],
          parts: ['Koppeling met uw bestaande webshop', 'Online betalen', 'Voorraad en levertijd tonen', 'Prijzen per klant', 'Kortingscodes', 'Verzending volgen'],
        },
        {
          id: 'dealers',
          name: 'Dealers',
          text: 'Uw dealers bestellen rechtstreeks in uw systeem.',
          included: ['Prijzen per dealer', 'Zelf bestellen'],
          parts: ['Commissies', 'Bestellingen via EDI', 'Dealers maken zelf offertes', 'Huisstijl per dealer', 'Voorraad en levertijd tonen'],
        },
      ],
    },
    {
      title: 'Voorbereiden',
      modules: [
        {
          id: 'articles',
          name: 'Artikelen',
          text: 'Al uw producten, materialen en prijzen op één plaats.',
          included: ['Artikelen en varianten', 'Prijslijsten'],
          parts: ['Vaste samenstellingen', 'Prijslijsten van leveranciers inlezen', 'Prijzen in bulk aanpassen', "Technische fiches en foto's", 'Eigen artikelcodes', 'Vertalingen'],
        },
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
          parts: ['Plaatsingsplanning', 'Ploegen en voertuigen', 'Capaciteit', 'Afwezigheden', 'Mijlpalen per project', 'Waarschuwing bij vertraging'],
        },
        {
          id: 'delivery',
          name: 'Levering',
          text: 'De juiste stukken op de juiste vrachtwagen.',
          included: ['Leveringen per dag', 'Bewijs van levering'],
          parts: ['Transport en ritten', 'Scannen bij het laden', 'Colli en verpakking', 'Leverafspraak met de klant', 'Koppeling met uw vervoerder', 'Deelleveringen', 'Retouren'],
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
          id: 'portal',
          name: 'Klantenportaal',
          text: 'Uw klant volgt zelf zijn bestelling.',
          included: ['Status van de bestelling', 'Documenten'],
          parts: ['Goedkeuringen', 'Meldingen', 'Facturen en betalingen', 'Nabestellen', 'Service aanvragen', 'Berichten'],
        },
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
  partsTitle: 'Wat moet elke module kunnen?',
  included: 'Inbegrepen',
  hostingTitle: 'Wenst u een SLA, onderhoud en serverhosting via SEMANU?',
  hostingText: 'U wordt in beide gevallen eigenaar van uw software. Later wisselen kan ook.',
  hostingOptions: [
    { id: 'semanu', name: 'Ja, SEMANU regelt het', text: 'Hosting in de EU, back-ups, beveiligingsupdates, onderhoud en een SLA.' },
    { id: 'self', name: 'Nee, wij regelen het zelf', text: 'U host het systeem in uw eigen omgeving en zorgt zelf voor het onderhoud.' },
  ],
  perMonth: '{price} per maand',
  noMonthly: 'Geen maandbedrag',
  next: 'Volgende',
  back: 'Vorige',
  priceLabel: 'Richtprijs',
  priceOnce: 'eenmalig, exclusief btw',
  priceHosting: 'plus {price} per maand voor hosting en SLA',
  removeLabel: '{module} weglaten',
  added: 'Toegevoegd',
  ownPart: 'Zelf iets toevoegen',
  ownPlaceholder: 'Typ wat u nodig hebt',
  ownConfirm: 'Toevoegen',
  summaryTitle: 'Uw systeem',
  priceNote: 'In de volgende stap ziet u uw richtprijs.',
  countOne: 'module gekozen',
  count: 'modules gekozen',
  baseTitle: 'Dit kan in elke module',
  base: ['Rechten per gebruiker', 'Volledige audit trail: wie deed wat en wanneer', 'Koppeling met uw bestaande software', 'Op maat van uw processen', 'AI die aanvragen analyseert', 'Automatische meldingen'],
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
  noteOwn: 'Zelf toegevoegd',
};
