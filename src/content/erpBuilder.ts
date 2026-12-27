import { CONF_NOT_IN_ERP, CONF_START, confFacts, confOnRequest, type ConfChoice, type ConfPart } from './configuratorBuilder';

// Modules of the ERP builder on /services/custom-erp: the visitor picks what
// the company needs and asks for a quote. The
// modules follow the course of an order. Also holds the note text for OPS.

export type ErpModule = {
  id: string;
  name: string;
  text: string;
  /** Optional parts; each one adds to the price. Empty: one fixed price, nothing to pick. */
  parts: string[];
  /** Runs on an existing package: what happens where, side by side. */
  engine?: { via: string; sides: { title: string; items: string[] }[] };
  /** No price in the calculation: quoted separately after a talk. */
  onRequest?: boolean;
};
export type ErpPhase = { title: string; modules: ErpModule[] };

export type ErpBuilderCopy = {
  title: string;
  phases: ErpPhase[];
  partsTitle: string;
  hostingTitle: string;
  hostingText: string;
  /** `points`: what the SLA promises. */
  hostingOptions: { id: ErpHosting; name: string; text: string; points?: string[] }[];
  /** "{price}" is the monthly amount. */
  perMonth: string;
  noMonthly: string;
  next: string;
  back: string;
  priceLabel: string;
  priceOnce: string;
  priceHosting: string;
  /** Part of the price: the first step after the introduction. */
  priceAnalysis: string;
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
  software: string;
  softwarePlaceholder: string;
  extra: string;
  extraPlaceholder: string;
  submit: string;
  needModule: string;
  /** Step 2: next to the buttons and on each module without a part. */
  needPart: string;
  needPartHere: string;
  /** Step 3: no hosting chosen yet. */
  needHosting: string;
  okTitle: string;
  okText: string;
  noteTitle: string;
  noteUsers: string;
  noteSoftware: string;
  noteExtra: string;
  noteHosting: string;
  noteAll: string;
  noteAllBut: string;
  noteOwn: string;
  /** On a typed part, and under the price. */
  ownPrice: string;
  ownPriceOne: string;
  ownPriceMany: string;
  /** Under the price, for a module without one; with {module}. */
  modulePrice: string;
  noteInConf: string;
  /** The configurator module opens the builder of the configurator page. */
  confOpen: string;
  confChange: string;
  confRemove: string;
  confDone: string;
  confClose: string;
  confFirst: string;
  /** On a part that the configurator already has. */
  inConf: string;
};

export type ErpSelection = Record<string, string[]>;
/** The two SLA levels of SEMANU, or the client takes care of it. */
export type ErpHosting = 'essential' | 'premium' | 'self';
export type ErpAnswers = { users: string; software: string; extra: string; hosting?: string };

/** The module that asks its own questions. */
export const CONFIGURATOR = 'configurator';

/** Parts the visitor typed: limited, so the note of a lead always stays under 4000 characters. */
export const ERP_OWN_MAX = 12;
export const ERP_OWN_LENGTH = 50;
export const ERP_EXTRA_LENGTH = 600;

/** Is there anything to pick in this module? */
export const hasChoices = (m: ErpModule) => m.id === CONFIGURATOR || m.parts.length > 0;

/** What the visitor typed for a module, i.e. everything that is not one of its own parts. */
export const ownParts = (m: ErpModule, selection: ErpSelection) => (selection[m.id] ?? []).filter((p) => !m.parts.includes(p));

/**
 * Parts that the 3D configurator has too, by position in the module. They have one
 * price: that of the configurator (src/lib/pricing/priceList.ts). 'logic' is the
 * price logic every configurator includes.
 */
export type SharedPart = ConfPart | 'logic' | 'language' | 'integration';
export const SHARED_PARTS: Record<string, Record<number, SharedPart>> = {
  quotes: { 0: 'logic', 5: 'language' },
  webshop: { 0: 'integration', 1: 'shop' },
  documents: { 0: 'cutlist', 5: 'cad' },
  drawings: { 1: 'siteplan', 2: 'foundation', 3: 'electrical', 4: 'plumbing' },
};

/** Positions of the parts of a module that the chosen configurator already brings along. */
export function partsInConfigurator(module: string, conf: Pick<ConfChoice, 'parts' | 'languages' | 'integrations'> | null): number[] {
  if (!conf) return [];
  return Object.entries(SHARED_PARTS[module] ?? {})
    .filter(([, key]) => (key === 'logic' ? true : key === 'language' ? conf.languages > 0 : key === 'integration' ? conf.integrations > 0 : conf.parts.includes(key)))
    .map(([i]) => Number(i));
}

/** The configurator of this ERP, once the visitor put it together. */
export const chosenConf = (selection: ErpSelection, conf: ConfChoice) => (selection[CONFIGURATOR] && conf.size ? conf : null);

/** Chosen modules without a single part. What is in the configurator counts too. */
export const modulesWithoutPart = (modules: ErpModule[], selection: ErpSelection, conf: ConfChoice) =>
  modules
    .filter((m) => {
      if (!selection[m.id] || !hasChoices(m)) return false;
      if (m.id === CONFIGURATOR) return !conf.size || (!selection[m.id].length && !conf.own.length && conf.parts.every((p) => CONF_NOT_IN_ERP.includes(p)));
      return !selection[m.id].length && !partsInConfigurator(m.id, chosenConf(selection, conf)).length;
    })
    .map((m) => m.id);

/** Everything without a price yet: modules quoted separately, what the visitor typed and 3D models that still have to be made. */
export function erpOnRequest(modules: ErpModule[], selection: ErpSelection, conf: ConfChoice): string[] {
  const chosen = chosenConf(selection, conf);
  return [...modules.flatMap((m) => [...(m.onRequest && selection[m.id] ? [m.name] : []), ...ownParts(m, selection).map((p) => `${m.name}: ${p}`)]), ...(chosen ? confOnRequest(chosen) : [])];
}

/** The same selection with the Dutch names of the parts: SEMANU OPS reads Dutch, whatever the visitor sees. */
export function inDutch(modules: ErpModule[], selection: ErpSelection): ErpSelection {
  const dutch = new Map(ERP_BUILDER_NL.phases.flatMap((p) => p.modules).map((m) => [m.id, m.parts]));
  return Object.fromEntries(Object.entries(selection).map(([id, chosen]) => {
    const parts = modules.find((m) => m.id === id)?.parts ?? [];
    return [id, chosen.map((p) => dutch.get(id)?.[parts.indexOf(p)] ?? p)];
  }));
}

/** The selection as readable text for the lead card in OPS. */
export function erpNote(copy: ErpBuilderCopy, selection: ErpSelection, answers: ErpAnswers, conf: ConfChoice = CONF_START): string {
  const modules = copy.phases.flatMap((p) => p.modules).filter((m) => selection[m.id]);
  const facts = [
    [copy.noteHosting, answers.hosting],
    [copy.noteUsers, answers.users],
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
      if (!hasChoices(m)) return `- ${m.name}${m.onRequest ? ` (${copy.ownPrice})` : ''}`;
      const inConf = partsInConfigurator(m.id, chosenConf(selection, conf)).map((i) => m.parts[i]);
      const parts = m.parts.filter((p) => selection[m.id].includes(p) && !inConf.includes(p));
      const rest = m.parts.filter((p) => !parts.includes(p) && !inConf.includes(p));
      // With most parts ticked, naming the missing ones is shorter; a lead holds 4000 characters.
      const list = !rest.length ? copy.noteAll : rest.length < parts.length ? `${copy.noteAllBut} ${rest.join(', ')}` : parts.join(', ');
      return `- ${m.name}${parts.length ? `: ${list}` : ''}${inConf.length ? ` (${copy.noteInConf})` : ''}`;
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
          parts: ['Leads en opvolging', 'Email automation', 'Aanvragen centraliseren', 'Status per lead', 'Agenda', 'Historiek per klant'],
        },
        {
          id: 'configurator',
          name: 'Configurator',
          text: 'Uw klant of verkoper stelt het product zelf samen (CPQ).',
          // Its questions, parts and prices are in configuratorBuilder.ts.
          parts: [],
        },
        {
          id: 'quotes',
          name: 'Offerte',
          text: 'Uw verkoper maakt een offerte en de prijs klopt meteen.',
          parts: ['Prijslogica en marges', 'Kortingen en goedkeuring', 'Online ondertekenen', 'Automatische opvolging', 'Orderbevestiging', 'Meerdere talen'],
        },
        {
          id: 'webshop',
          name: 'Webshop',
          text: 'Uw klanten bestellen online en de order staat meteen in uw systeem.',
          parts: ['Koppeling met uw bestaande webshop', 'Online betalen', 'Voorraad en levertijd tonen', 'Prijzen per klant', 'Kortingscodes', 'Verzending volgen'],
        },
        {
          id: 'dealers',
          name: 'Dealers',
          text: 'Uw dealers bestellen rechtstreeks in uw systeem.',
          parts: ['Prijzen per dealer', 'Bestellingen via EDI', 'Dealers maken zelf offertes', 'Huisstijl per dealer', 'Voorraad en levertijd tonen'],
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
          parts: ['Artikelcatalogus op maat', 'Prijslijsten van leveranciers inlezen', 'Prijzen in bulk aanpassen', "Technische fiches en foto's", 'Vertalingen'],
        },
        {
          id: 'documents',
          name: 'Documenten',
          text: 'De goedgekeurde offerte wordt vanzelf een stuklijst en een zaaglijst.',
          parts: ['Zaaglijst', 'Nesting', 'Picklijst', 'Bestelbon', 'Laadlijst', 'CAD en DXF bestanden', 'Handleidingen', 'Etiketten en barcodes'],
        },
        {
          id: 'drawings',
          name: 'Tekeningen',
          text: 'Technische tekeningen en de voorbereiding van uw plannen, uit dezelfde gegevens.',
          parts: ['Gevelaanzichten', 'Inplantingsplan', 'Funderingsplan', 'Elektriciteitsplan', 'Sanitair plan', 'Voorbereiding vergunningsdossier'],
        },
        {
          id: 'purchasing',
          name: 'Aankoop',
          text: 'U bestelt wat de stuklijst vraagt.',
          parts: ['Bestelvoorstel uit de stuklijst', 'Uitbesteed werk', 'Prijsaanvragen', 'Controle van aankoopfacturen', 'Goedkeuring van bestellingen', 'Raamcontracten'],
        },
        {
          id: 'stock',
          name: 'Voorraad',
          text: 'U weet wat er ligt en voor welk project het bedoeld is.',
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
          parts: ['Status per werkpost', 'Scannen op de vloer', 'Koppeling met CNC-machines', 'Onderhoud van machines', 'Restmateriaal', 'Werkinstructies op scherm', 'Uren per bewerking'],
        },
        {
          id: 'planning',
          name: 'Planning',
          text: 'Productie, levering en ploegen in één kalender.',
          parts: ['Plaatsingsplanning', 'Ploegen', 'Voertuigen', 'Capaciteit', 'Afwezigheden', 'Mijlpalen per project', 'Waarschuwing bij vertraging'],
        },
        {
          id: 'delivery',
          name: 'Levering',
          text: 'De juiste stukken op de juiste vrachtwagen.',
          parts: ['Transport en ritten', 'Scannen bij het laden', 'Colli en verpakking', 'Leverafspraak met de klant', 'Koppeling met uw vervoerder', 'Deelleveringen', 'Retouren'],
        },
        {
          id: 'installation',
          name: 'Plaatsing',
          text: 'Uw plaatsers hebben alles bij zich op hun telefoon.',
          parts: ['Opmeting ter plaatse', 'Tekeningen op de werf', 'Meerwerk noteren', 'Opleverbon met handtekening', 'Restpunten', 'Gereedschap en materieel'],
        },
        {
          id: 'service',
          name: 'Service',
          text: 'Na de oplevering blijft het dossier gewoon doorlopen.',
          parts: ['Onderhoudscontracten', 'Garantie', 'Wisselstukken', 'Planning van techniekers', 'Historiek per toestel'],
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
          parts: ['Goedkeuringen', 'Meldingen', 'Facturen en betalingen', 'Nabestellen', 'Service aanvragen', 'Berichten'],
        },
        {
          id: 'quality',
          name: 'Kwaliteit',
          text: 'U toont voor elk stuk waar het vandaan komt en dat het gekeurd is.',
          parts: ['Lot- en serienummers', 'Materiaalcertificaten', 'CE en prestatieverklaring', 'Digitaal productpaspoort', 'Checklists per stap', 'IJking van meetmiddelen', 'ISO-documenten en audits'],
        },
        {
          id: 'time',
          name: 'Tijdregistratie',
          text: 'Uren per project, naast het budget dat u voorzag.',
          parts: ['Budget per project', 'Onderaannemers', 'Export naar loonverwerking', 'In- en uitklokken', 'Uren goedkeuren', 'Overuren', 'Aanwezigheid (ziekte/vakantie)'],
        },
        {
          id: 'invoicing',
          name: 'Facturatie',
          text: 'U beheert al uw facturen in uw ERP. Een bestaand facturatiepakket is de motor erachter, want de wet is hier streng en verandert vaak. Beide wisselen alles automatisch uit.',
          parts: [],
          engine: {
            via: 'API',
            sides: [
              { title: 'In uw ERP', items: ["Facturen en creditnota's", 'Vorderingsstaten en meerwerk', 'Abonnementen', 'Betalingen opvolgen'] },
              { title: 'In het facturatiepakket', items: ['Wettelijke nummering', 'Btw-regels', 'E-facturen via Peppol', 'Doorgeven aan uw boekhouder'] },
            ],
          },
        },
        {
          id: 'reporting',
          name: 'Rapportage',
          text: 'U ziet per project en per maand waar u geld verdient. Welke cijfers u wilt volgen, bekijken we samen. Daarna krijgt u hiervoor een aparte offerte.',
          parts: [],
          onRequest: true,
        },
      ],
    },
  ],
  partsTitle: 'Wat moet elke module kunnen?',
  hostingTitle: 'Wenst u een SLA, onderhoud en serverhosting via SEMANU?',
  hostingText: 'U wordt altijd eigenaar van uw software. Later wisselen kan ook.',
  hostingOptions: [
    {
      id: 'essential',
      name: 'Ja, met SLA Essential',
      text: 'Hosting in de EU, back-ups, beveiligingsupdates en onderhoud.',
      points: ['Bereikbaar op werkdagen van 9:00 tot 16:00', 'Reactie binnen 48 uur', 'Oplossing binnen 5 werkdagen'],
    },
    {
      id: 'premium',
      name: 'Ja, met SLA Premium',
      text: 'Alles van Essential, met snellere hulp en ook in het weekend.',
      points: ['Bereikbaar 7 op 7 van 9:00 tot 18:00', 'Reactie binnen 4 uur', 'Oplossing binnen 24 uur'],
    },
    { id: 'self', name: 'Nee, wij regelen het zelf', text: 'U host het systeem in uw eigen omgeving en zorgt zelf voor het onderhoud.' },
  ],
  perMonth: '{price} per maand',
  noMonthly: 'Geen maandbedrag',
  next: 'Volgende',
  back: 'Vorige',
  priceLabel: 'Richtprijs',
  priceOnce: 'eenmalig, exclusief btw',
  priceHosting: 'plus {price} per maand voor hosting en SLA',
  priceAnalysis: 'Inclusief business analyse, de eerste stap na de kennismaking. Exclusief de migratie van gegevens uit uw huidige systeem, prijs op aanvraag.',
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
  base: ['Rechten per gebruiker', 'Koppeling met uw bestaande software', 'Volledige audit trail: wie deed wat en wanneer', 'Op maat van uw processen', 'AI die aanvragen analyseert', 'Automatische meldingen'],
  openForm: 'Offerte aanvragen',
  formTitle: 'Offerte aanvragen',
  formText: 'Uw keuze gaat automatisch mee. U krijgt meteen een prijsraming in uw mailbox. Wij bellen u om kennis te maken. Daarna volgt de business analyse, die in de prijs inbegrepen is. Op basis daarvan maken we uw definitieve offerte.',
  users: 'Met hoeveel mensen zult u ermee werken?',
  userOptions: ['1 tot 5', '6 tot 20', '21 tot 50', 'Meer dan 50'],
  software: 'Welke software gebruikt u vandaag? (optioneel)',
  softwarePlaceholder: 'Bijvoorbeeld Excel, een boekhoudpakket of een tekenprogramma',
  extra: 'Wat moet uw systeem zeker kunnen? (optioneel)',
  extraPlaceholder: 'Bijvoorbeeld: onze plaatsers willen de tekeningen op hun telefoon zien.',
  submit: 'Offerte aanvragen',
  needModule: 'Kies minstens één module.',
  needPart: 'Duid in elke module minstens één blokje aan.',
  needPartHere: 'Duid hier minstens één blokje aan.',
  needHosting: 'Kies wie de hosting en het onderhoud regelt.',
  okTitle: 'Bedankt voor uw aanvraag!',
  okText: 'We hebben uw keuze goed ontvangen. U vindt onze prijsraming binnen enkele minuten in uw mailbox. Daarna nemen we persoonlijk contact met u op.',
  noteTitle: 'Offerteaanvraag ERP op maat, gekozen modules',
  noteUsers: 'Aantal gebruikers',
  noteSoftware: 'Huidige software',
  noteExtra: 'Wat het systeem zeker moet kunnen',
  noteHosting: 'Hosting en SLA',
  noteAll: 'alle onderdelen',
  noteAllBut: 'alles behalve',
  noteOwn: 'LET OP, eigen opties: eerst analyseren, prijs op aanvraag (niet in de richtprijs)',
  ownPrice: 'prijs op aanvraag',
  ownPriceOne: 'plus 1 eigen optie, prijs op aanvraag',
  ownPriceMany: 'plus {count} eigen opties, prijs op aanvraag',
  modulePrice: 'plus {module}, prijs op aanvraag',
  noteInConf: 'zie ook de configurator',
  confOpen: 'Stel uw configurator samen',
  confChange: 'Aanpassen',
  confRemove: 'Configurator wissen en opnieuw beginnen',
  confDone: 'Klaar',
  confClose: 'Sluiten',
  confFirst: 'Stel eerst uw configurator samen. Daarna ziet u uw richtprijs.',
  inConf: 'Zit in uw configurator',
};
