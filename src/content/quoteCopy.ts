import type { QuoteLang } from '@/lib/quote/input';

// Texts of the indicative quote (pdf) and the mail that carries it. The ERP page is only
// in Dutch for now, so the ERP texts are too. {x} are filled in by src/lib/quote.

export type QuoteCopy = {
  title: string;
  version: string;
  confTitle: string;
  for: string;
  page: string;
  thanks: string;
  intro: string[];
  regards: string;
  role: string;
  parties: string;
  chosen: string;
  yourConfigurator: string;
  sizes: string;
  products: string;
  family: string;
  families: string;
  logic: string;
  logicText: string;
  dealers: string;
  languages: string;
  languagesText: string;
  integrations: string;
  integrationOne: string;
  integrationsText: string;
  /** Row names per kind of part. */
  rows: { customer: string; production: string; plans: string; admin: string; dealers: string; ar: string; shop: string };
  total: string;
  totalText: string;
  onRequestTotal: string;
  notIncluded: string;
  notIncludedText: string;
  onRequest: string;
  models: string;
  modelsText: string;
  ownText: string;
  sla: string;
  slaText: string;
  slaName: string;
  perMonth: string;
  weDo: string;
  weDoList: string[];
  howFast: string;
  fast: { k: string; essential: string; premium: string }[];
  slaNote: string;
  slaDealers: string;
  selfText: string;
  next: string;
  steps: { name: string; text: string }[];
  know: string;
  indicative: string;
  valid: string;
  owner: string;
  /** The mail. */
  subject: string;
  mailTitle: string;
  hello: string;
  mailText: string[];
  once: string;
  hosting: string;
  exVat: string;
  mailNotIncluded: string;
  mailNext: string;
  mailPlan: string;
  mailButton: string;
  mailQuestion: string;
  file: string;
};

const nl: QuoteCopy = {
  title: 'Richtofferte',
  version: 'versie {n}',
  confTitle: '3D configurator op maat',
  for: 'voor',
  page: 'Pagina {a} van {b}',
  thanks: 'Bedankt voor uw aanvraag en uw interesse in SEMANU',
  intro: [
    'Ik ben Tom, de oprichter van SEMANU. Wij bouwen 3D configuratoren en bedrijfssoftware op maat. Ik doe dit omdat ik vind dat kleine en middelgrote bedrijven eigenaar horen te zijn van hun eigen software.',
    'Veel bedrijven moeten vandaag kiezen tussen standaardsoftware die nooit helemaal past en maatwerk dat te duur is of te lang duurt. Die keuze is voor mij niet meer nodig. Ik wil dat geen enkel bedrijf nog achterblijft omdat software op maat niet haalbaar is.',
    'Elk bedrijf werkt op zijn eigen manier en dat is steeds ons startpunt. Daar bouwen we onze software rond zodat deze ten dienste staat van uw bedrijf en niet omgekeerd. Wat we voor u bouwen, wordt uw eigendom. Ook daarna kunt u op ons rekenen, als servicepartner die zowel uw processen als de technologie kent.',
    "Op de volgende pagina's vindt u een overzicht van uw keuzes, onze richtprijs en hoe het nu verder gaat. Alles is nog aanpasbaar naar uw wensen.",
    'Wilt u iets wijzigen of hebt u een vraag? Bel of mail me gerust, ik help u graag verder.',
  ],
  regards: 'Met vriendelijke groet,',
  role: 'Founder',
  parties: 'Partijen',
  chosen: 'Wat u koos',
  yourConfigurator: 'Uw configurator',
  sizes: 'Afmetingen',
  products: 'Producten',
  family: '1 productfamilie',
  families: '{n} productfamilies',
  logic: 'Prijslogica',
  logicText: 'De prijs rekent mee met elke keuze van uw klant',
  dealers: 'Dealermodule voor {n} dealers',
  languages: 'Talen',
  languagesText: '{n} talen, waarvan 2 standaard inbegrepen',
  integrations: 'Koppelingen',
  integrationOne: '1 koppeling met uw webshop, CRM of ERP',
  integrationsText: '{n} koppelingen met uw webshop, CRM of ERP',
  rows: { customer: 'Voor de klant', production: 'Voor productie', plans: 'Bouwplannen', admin: 'Beheer', dealers: 'Dealers', ar: 'Beleving', shop: 'Bestellen' },
  total: 'Totaal eenmalig',
  totalText: 'Exclusief btw',
  onRequestTotal: 'Exclusief btw, zonder de onderdelen met een prijs op maat',
  notIncluded: 'Wat is niet inbegrepen in deze prijs?',
  notIncludedText: 'Deze onderdelen zitten niet in het totaal. We bespreken ze eerst met u. Daarna krijgt u er een vaste prijs voor.',
  onRequest: 'prijs op maat',
  models: '3D-modellen voor uw configurator',
  modelsText: 'U gaf aan dat u nog geen 3D-modellen hebt. De prijs hangt af van het aantal producten en van uw tekeningen.',
  ownText: 'Dit voegde u zelf toe. We bekijken eerst samen wat u precies nodig hebt.',
  sla: 'Service level agreement, hosting en onderhoud',
  slaText: 'Uw configurator verkoopt ook als u niet aan het werk bent. Met onze service level agreement (SLA) houden wij hem veilig en up-to-date en weet u vooraf hoe snel u geholpen wordt als er iets misgaat.',
  slaName: 'SLA, hosting en onderhoud',
  perMonth: '{price} per maand',
  weDo: 'Dit doen wij voor u',
  weDoList: ['Een eigen server in de EU, enkel voor uw bedrijf', 'Dagelijkse back-ups van uw gegevens', 'Beveiligingsupdates en technische updates', 'Bewaking of uw systeem bereikbaar is', 'Een testomgeving voor nieuwe versies', 'Fouten herstellen we zonder extra kosten'],
  howFast: 'Zo snel helpen wij u',
  fast: [
    { k: 'Bereikbaar', essential: 'werkdagen, 9:00 tot 16:00', premium: '7 op 7, 9:00 tot 18:00' },
    { k: 'Eerste reactie', essential: 'binnen 48 uur', premium: 'binnen 4 uur' },
    { k: 'Oplossing', essential: 'binnen 5 werkdagen', premium: 'binnen 24 uur' },
  ],
  slaNote: 'Dit bedrag hangt niet af van het aantal bezoekers of aanvragen. Nieuwe functies bespreken we apart. De SLA is optioneel: u kunt ook zelf hosten en later nog wisselen.',
  slaDealers: 'Dit bedrag geldt voor {n} dealers, hoeveel bezoekers of aanvragen u ook krijgt. Nieuwe functies bespreken we apart. De SLA is optioneel: u kunt ook zelf hosten en later nog wisselen.',
  selfText: 'U koos ervoor om zelf te hosten. U betaalt ons dan geen maandbedrag en zorgt zelf voor de server, de back-ups en de updates. Wilt u dit later toch aan ons overlaten? Dat kan altijd.',
  next: 'Hoe gaat het nu verder?',
  steps: [
    { name: 'Kennismaking', text: 'We bellen u en overlopen uw product en uw keuzes.' },
    { name: 'Definitieve offerte', text: 'Met vaste prijzen en een planning. Daarna beslist u.' },
    { name: 'Eerste testversie', text: 'U test zelf in 3D. Wij passen aan waar nodig.' },
  ],
  know: 'Goed om te weten',
  indicative: 'Dit is een richtprijs op basis van uw keuzes, exclusief btw. Ze verbindt u en ons tot niets.',
  valid: 'Deze richtprijs is 30 dagen geldig, tot en met {date}.',
  owner: 'U wordt eigenaar van uw software.',
  subject: 'Uw richtofferte {number} van SEMANU',
  mailTitle: 'Uw richtofferte staat klaar',
  hello: 'Beste {name},',
  mailText: ['Bedankt voor uw aanvraag en interesse in SEMANU.', 'In bijlage vindt u alvast onze offerte met richtprijs, zodat u meteen een goed idee hebt van de prijs. Alles is nog aanpasbaar naar uw wensen.'],
  once: 'Eenmalig',
  hosting: 'Hosting en SLA',
  exVat: 'Bedragen exclusief btw',
  mailNotIncluded: 'Deze onderdelen zitten nog niet in het bedrag. We hebben er eerst wat meer info voor nodig:',
  mailNext: 'Ik bel u binnenkort om rustig kennis te maken en uw keuzes te overlopen. Daarna krijgt u een definitieve offerte met vaste prijzen en een planning.',
  mailPlan: 'Kiest u liever zelf een moment voor ons gesprek? Dat kan ook.',
  mailButton: 'Plan een gesprek',
  mailQuestion: 'Hebt u intussen een vraag? Antwoord gerust op deze mail, dan leest u snel van mij.',
  file: 'Richtofferte',
};

/** What an ERP quote says differently. */
export const ERP_QUOTE_NL = {
  title: 'ERP op maat',
  base: 'Basis',
  baseText: 'Opzet, gebruikers en rechten, audit trail, automatische meldingen',
  inConf: '{parts}: zit al in uw configurator',
  confText: 'Uw klant of verkoper stelt het product zelf samen',
  totalText: 'Exclusief btw, inclusief business analyse, zonder migratie en zonder de onderdelen met een prijs op maat',
  modules: 'Gekozen modules',
  reporting: 'Welke cijfers u wilt volgen, verschilt per bedrijf. We kijken eerst samen welke gegevens u al hebt.',
  migration: 'Migratie van uw huidige systeem',
  migrationText: 'Gegevens overzetten zit niet in de prijs. Tijdens de business analyse bekijken we welke gegevens mee moeten en hoeveel werk dat is.',
  analysisTitle: 'De eerste stap: een business analyse',
  analysis: 'Business analyse',
  analysisText: 'We brengen uw manier van werken, uw huidige software en uw uitzonderingen in kaart en leggen vast wat eerst komt. Gemiddeld duurt dat 2 tot 6 werkdagen. Dit is de eerste stap na het kennismakingsgesprek.',
  included: 'inbegrepen',
  slaText: 'Uw ERP is het hart van uw bedrijf. Met onze service level agreement (SLA) houden wij het veilig en up-to-date en weet u vooraf hoe snel u geholpen wordt als er iets misgaat.',
  slaNote: 'U betaalt geen licentie per gebruiker, dus dit bedrag stijgt niet als er collega’s bij komen. Nieuwe functies bespreken we apart. De SLA is optioneel: u kunt ook zelf hosten en later nog wisselen.',
  steps: [
    { name: 'Kennismaking', text: 'We bellen u en overlopen uw keuzes en uw manier van werken.' },
    { name: 'Business analyse', text: 'Samen bepalen we wat u nodig hebt en de prijzen op maat.' },
    { name: 'Definitieve offerte', text: 'Met vaste prijzen en een planning. Pas daarna beslist u over de bouw.' },
  ],
  invoicing: 'Het abonnement van het facturatiepakket zelf is niet inbegrepen.',
  analysisCost: 'De business analyse start pas na uw akkoord en is inbegrepen in de prijs. Gaat u na de analyse niet verder, dan betaalt u enkel de analyse, aan €\u00a0750 per dag.',
  mailNext: 'Ik bel u binnenkort om rustig kennis te maken. Daarna volgt de eerste stap: een business analyse. Die duurt gemiddeld 2 tot 6 werkdagen en is inbegrepen in de prijs. Zo brengen we samen in kaart wat uw bedrijf echt nodig heeft. Op basis daarvan krijgt u een definitieve offerte met vaste prijzen en een planning.',
};

const en: QuoteCopy = {
  title: 'Indicative quote',
  version: 'version {n}',
  confTitle: 'Custom 3D configurator',
  for: 'for',
  page: 'Page {a} of {b}',
  thanks: 'Thank you for your request and your interest in SEMANU',
  intro: [
    'I am Tom, the founder of SEMANU. We build custom 3D configurators and business software. I do this because I believe small and medium-sized companies should own their software.',
    'Many companies still have to choose between standard software that never quite fits and custom work that costs too much or takes too long. To me that choice is no longer necessary. I do not want any company to fall behind because custom software is out of reach.',
    'Every company works in its own way and that is always our starting point. We build our software around it, so that it serves your company and not the other way around. What we build for you becomes your property. After that you can still count on us, as a service partner who knows both your processes and the technology.',
    'On the following pages you will find an overview of your choices, our indicative price and what happens next. Everything can still be adapted to your wishes.',
    'Would you like to change something or do you have a question? Feel free to call or email me, I am happy to help.',
  ],
  regards: 'Kind regards,',
  role: 'Founder',
  parties: 'Parties',
  chosen: 'What you chose',
  yourConfigurator: 'Your configurator',
  sizes: 'Dimensions',
  products: 'Products',
  family: '1 product family',
  families: '{n} product families',
  logic: 'Price logic',
  logicText: 'The price follows every choice your customer makes',
  dealers: 'Dealer module for {n} dealers',
  languages: 'Languages',
  languagesText: '{n} languages, 2 of which are included as standard',
  integrations: 'Integrations',
  integrationOne: '1 integration with your webshop, CRM or ERP',
  integrationsText: '{n} integrations with your webshop, CRM or ERP',
  rows: { customer: 'For the customer', production: 'For production', plans: 'Building plans', admin: 'Management', dealers: 'Dealers', ar: 'Experience', shop: 'Ordering' },
  total: 'Total one-off',
  totalText: 'Excluding VAT',
  onRequestTotal: 'Excluding VAT, without the items that are priced on request',
  notIncluded: 'What is not included in this price?',
  notIncludedText: 'These items are not in the total. We discuss them with you first. After that you receive a fixed price.',
  onRequest: 'on request',
  models: '3D models for your configurator',
  modelsText: 'You told us you do not have 3D models yet. The price depends on the number of products and on your drawings.',
  ownText: 'You added this yourself. We first look together at what you need exactly.',
  sla: 'Service level agreement, hosting and maintenance',
  slaText: 'Your configurator keeps selling when you are not at work. With our service level agreement (SLA) we keep it secure and up to date, and you know in advance how quickly you get help when something goes wrong.',
  slaName: 'SLA, hosting and maintenance',
  perMonth: '{price} per month',
  weDo: 'What we do for you',
  weDoList: ['Your own server in the EU, for your company only', 'Daily backups of your data', 'Security updates and technical updates', 'Monitoring of the availability', 'A test environment for new versions', 'We fix errors at no extra cost'],
  howFast: 'How quickly we help you',
  fast: [
    { k: 'Available', essential: 'working days, 9:00 to 16:00', premium: '7 days a week, 9:00 to 18:00' },
    { k: 'First response', essential: 'within 48 hours', premium: 'within 4 hours' },
    { k: 'Solution', essential: 'within 5 working days', premium: 'within 24 hours' },
  ],
  slaNote: 'This amount does not depend on the number of visitors or requests. We discuss new features separately. The SLA is optional: you can also host it yourself and switch later.',
  slaDealers: 'This amount is for {n} dealers, however many visitors or requests you get. We discuss new features separately. The SLA is optional: you can also host it yourself and switch later.',
  selfText: 'You chose to host it yourself. You pay us no monthly amount and take care of the server, the backups and the updates yourself. Would you rather leave this to us later on? That is always possible.',
  next: 'What happens next?',
  steps: [
    { name: 'Introduction', text: 'We call you and go through your product and your choices.' },
    { name: 'Final quote', text: 'With fixed prices and a schedule. Then you decide.' },
    { name: 'First test version', text: 'You test it yourself in 3D. We adjust where needed.' },
  ],
  know: 'Good to know',
  indicative: 'This is an indicative price based on your choices, excluding VAT. It commits neither you nor us to anything.',
  valid: 'This indicative price is valid for 30 days, until {date}.',
  owner: 'You become the owner of your software.',
  subject: 'Your indicative quote {number} from SEMANU',
  mailTitle: 'Your indicative quote is ready',
  hello: 'Dear {name},',
  mailText: ['Thank you for your request and your interest in SEMANU.', 'Attached you will find our quote with an indicative price, so you have a good idea of the cost right away. Everything can still be adapted to your wishes.'],
  once: 'One-off',
  hosting: 'Hosting and SLA',
  exVat: 'Amounts excluding VAT',
  mailNotIncluded: 'These items are not in the amount yet. We need a bit more information first:',
  mailNext: 'I will call you soon to get acquainted and to go through your choices. After that you receive a final quote with fixed prices and a schedule.',
  mailPlan: 'Would you rather pick a time for our call yourself? That is possible too.',
  mailButton: 'Schedule a call',
  mailQuestion: 'Do you have a question in the meantime? Just reply to this email and you will hear from me soon.',
  file: 'Indicative quote',
};

const de: QuoteCopy = {
  title: 'Richtangebot',
  version: 'Version {n}',
  confTitle: '3D-Konfigurator nach Maß',
  for: 'für',
  page: 'Seite {a} von {b}',
  thanks: 'Vielen Dank für Ihre Anfrage und Ihr Interesse an SEMANU',
  intro: [
    'Ich bin Tom, der Gründer von SEMANU. Wir bauen 3D-Konfiguratoren und Unternehmenssoftware nach Maß. Ich mache das, weil ich finde, dass kleinen und mittleren Unternehmen ihre Software selbst gehören sollte.',
    'Viele Unternehmen müssen heute wählen zwischen Standardsoftware, die nie ganz passt, und Maßarbeit, die zu teuer ist oder zu lange dauert. Diese Wahl ist für mich nicht mehr nötig. Ich möchte, dass kein Unternehmen zurückbleibt, weil Software nach Maß unerreichbar ist.',
    'Jedes Unternehmen arbeitet auf seine eigene Weise und das ist immer unser Ausgangspunkt. Darum herum bauen wir unsere Software, damit sie Ihrem Unternehmen dient und nicht umgekehrt. Was wir für Sie bauen, wird Ihr Eigentum. Auch danach können Sie auf uns zählen, als Servicepartner, der Ihre Prozesse und die Technologie kennt.',
    'Auf den folgenden Seiten finden Sie eine Übersicht Ihrer Auswahl, unseren Richtpreis und die nächsten Schritte. Alles lässt sich noch an Ihre Wünsche anpassen.',
    'Möchten Sie etwas ändern oder haben Sie eine Frage? Rufen Sie mich gerne an oder schreiben Sie mir, ich helfe Ihnen gerne weiter.',
  ],
  regards: 'Mit freundlichen Grüßen',
  role: 'Gründer',
  parties: 'Parteien',
  chosen: 'Ihre Auswahl',
  yourConfigurator: 'Ihr Konfigurator',
  sizes: 'Maße',
  products: 'Produkte',
  family: '1 Produktfamilie',
  families: '{n} Produktfamilien',
  logic: 'Preislogik',
  logicText: 'Der Preis rechnet bei jeder Auswahl Ihres Kunden mit',
  dealers: 'Händlermodul für {n} Händler',
  languages: 'Sprachen',
  languagesText: '{n} Sprachen, davon 2 standardmäßig enthalten',
  integrations: 'Schnittstellen',
  integrationOne: '1 Schnittstelle zu Webshop, CRM oder ERP',
  integrationsText: '{n} Schnittstellen zu Webshop, CRM oder ERP',
  rows: { customer: 'Für den Kunden', production: 'Für die Produktion', plans: 'Baupläne', admin: 'Verwaltung', dealers: 'Händler', ar: 'Erlebnis', shop: 'Bestellung' },
  total: 'Gesamt einmalig',
  totalText: 'Zzgl. MwSt.',
  onRequestTotal: 'Zzgl. MwSt., ohne die Teile mit Preis auf Anfrage',
  notIncluded: 'Was ist in diesem Preis nicht enthalten?',
  notIncludedText: 'Diese Teile sind nicht im Gesamtpreis enthalten. Wir besprechen sie zuerst mit Ihnen. Danach erhalten Sie dafür einen Festpreis.',
  onRequest: 'auf Anfrage',
  models: '3D-Modelle für Ihren Konfigurator',
  modelsText: 'Sie haben angegeben, dass Sie noch keine 3D-Modelle haben. Der Preis hängt von der Anzahl der Produkte und von Ihren Zeichnungen ab.',
  ownText: 'Das haben Sie selbst hinzugefügt. Wir klären zuerst gemeinsam, was Sie genau brauchen.',
  sla: 'Service Level Agreement, Hosting und Wartung',
  slaText: 'Ihr Konfigurator verkauft auch, wenn Sie nicht arbeiten. Mit unserem Service Level Agreement (SLA) halten wir ihn sicher und aktuell und Sie wissen im Voraus, wie schnell Ihnen geholfen wird, wenn etwas nicht funktioniert.',
  slaName: 'SLA, Hosting und Wartung',
  perMonth: '{price} pro Monat',
  weDo: 'Das machen wir für Sie',
  weDoList: ['Ein eigener Server in der EU, nur für Sie', 'Tägliche Backups Ihrer Daten', 'Sicherheits- und technische Updates', 'Überwachung der Erreichbarkeit', 'Eine Testumgebung für neue Versionen', 'Fehler beheben wir ohne Mehrkosten'],
  howFast: 'So schnell helfen wir Ihnen',
  fast: [
    { k: 'Erreichbar', essential: 'werktags, 9:00 bis 16:00', premium: '7 Tage, 9:00 bis 18:00' },
    { k: 'Erste Reaktion', essential: 'in 48 Stunden', premium: 'in 4 Stunden' },
    { k: 'Lösung', essential: 'in 5 Werktagen', premium: 'in 24 Stunden' },
  ],
  slaNote: 'Dieser Betrag hängt nicht von der Anzahl der Besucher oder Anfragen ab. Neue Funktionen besprechen wir gesondert. Das SLA ist optional: Sie können auch selbst hosten und später noch wechseln.',
  slaDealers: 'Dieser Betrag gilt für {n} Händler, unabhängig von der Anzahl der Besucher oder Anfragen. Neue Funktionen besprechen wir gesondert. Das SLA ist optional: Sie können auch selbst hosten und später noch wechseln.',
  selfText: 'Sie haben sich entschieden, selbst zu hosten. Sie zahlen uns dann keinen Monatsbetrag und kümmern sich selbst um den Server, die Backups und die Updates. Möchten Sie das später doch uns überlassen? Das ist jederzeit möglich.',
  next: 'Wie geht es jetzt weiter?',
  steps: [
    { name: 'Kennenlernen', text: 'Wir rufen Sie an und besprechen Ihr Produkt und Ihre Auswahl.' },
    { name: 'Endgültiges Angebot', text: 'Mit Festpreisen und Zeitplan. Danach entscheiden Sie.' },
    { name: 'Erste Testversion', text: 'Sie testen selbst in 3D. Wir passen an, wo es nötig ist.' },
  ],
  know: 'Gut zu wissen',
  indicative: 'Dies ist ein Richtpreis auf Basis Ihrer Auswahl, zzgl. MwSt. Er verpflichtet weder Sie noch uns.',
  valid: 'Dieser Richtpreis gilt 30 Tage, bis einschließlich {date}.',
  owner: 'Die Software wird Ihr Eigentum.',
  subject: 'Ihr Richtangebot {number} von SEMANU',
  mailTitle: 'Ihr Richtangebot liegt bereit',
  hello: 'Guten Tag {name},',
  mailText: ['vielen Dank für Ihre Anfrage und Ihr Interesse an SEMANU.', 'Im Anhang finden Sie unser Angebot mit einem Richtpreis, damit Sie sofort eine gute Vorstellung vom Preis haben. Alles lässt sich noch an Ihre Wünsche anpassen.'],
  once: 'Einmalig',
  hosting: 'Hosting und SLA',
  exVat: 'Beträge zzgl. MwSt.',
  mailNotIncluded: 'Diese Teile sind noch nicht im Betrag enthalten. Dafür brauchen wir zuerst noch einige Informationen:',
  mailNext: 'Ich rufe Sie in Kürze an, damit wir uns kennenlernen und Ihre Auswahl besprechen. Danach erhalten Sie ein endgültiges Angebot mit Festpreisen und Zeitplan.',
  mailPlan: 'Möchten Sie den Zeitpunkt für unser Gespräch lieber selbst wählen? Auch das geht.',
  mailButton: 'Gespräch planen',
  mailQuestion: 'Haben Sie inzwischen eine Frage? Antworten Sie einfach auf diese E-Mail, dann hören Sie bald von mir.',
  file: 'Richtangebot',
};

const fr: QuoteCopy = {
  title: 'Offre indicative',
  version: 'version {n}',
  confTitle: 'Configurateur 3D sur mesure',
  for: 'pour',
  page: 'Page {a} sur {b}',
  thanks: 'Merci pour votre demande et votre intérêt pour SEMANU',
  intro: [
    'Je suis Tom, le fondateur de SEMANU. Nous développons des configurateurs 3D et des logiciels d’entreprise sur mesure. Je le fais parce que je pense que les petites et moyennes entreprises doivent être propriétaires de leur logiciel.',
    'Beaucoup d’entreprises doivent encore choisir entre un logiciel standard qui ne convient jamais tout à fait et du sur-mesure trop cher ou trop long. Pour moi, ce choix n’est plus nécessaire. Je ne veux pas qu’une entreprise prenne du retard parce que le sur-mesure est hors de portée.',
    'Chaque entreprise travaille à sa façon et c’est toujours notre point de départ. Nous construisons notre logiciel autour de cela, pour qu’il soit au service de votre entreprise et non l’inverse. Ce que nous développons pour vous devient votre propriété. Ensuite, vous pouvez toujours compter sur nous, comme partenaire de service qui connaît vos processus et la technologie.',
    'Dans les pages suivantes, vous trouverez un aperçu de vos choix, notre prix indicatif et la suite des étapes. Tout peut encore être adapté à vos souhaits.',
    'Vous souhaitez modifier quelque chose ou vous avez une question ? Appelez-moi ou écrivez-moi, je vous aiderai avec plaisir.',
  ],
  regards: 'Bien cordialement,',
  role: 'Fondateur',
  parties: 'Parties',
  chosen: 'Vos choix',
  yourConfigurator: 'Votre configurateur',
  sizes: 'Dimensions',
  products: 'Produits',
  family: '1 famille de produits',
  families: '{n} familles de produits',
  logic: 'Logique de prix',
  logicText: 'Le prix suit chaque choix de votre client',
  dealers: 'Module revendeurs pour {n} revendeurs',
  languages: 'Langues',
  languagesText: '{n} langues, dont 2 incluses en standard',
  integrations: 'Connexions',
  integrationOne: '1 connexion avec votre webshop, CRM ou ERP',
  integrationsText: '{n} connexions avec votre webshop, CRM ou ERP',
  rows: { customer: 'Pour le client', production: 'Pour la production', plans: 'Plans', admin: 'Gestion', dealers: 'Revendeurs', ar: 'Expérience', shop: 'Commande' },
  total: 'Total unique',
  totalText: 'Hors TVA',
  onRequestTotal: 'Hors TVA, sans les éléments dont le prix est sur demande',
  notIncluded: 'Qu’est-ce qui n’est pas inclus dans ce prix ?',
  notIncludedText: 'Ces éléments ne sont pas compris dans le total. Nous en parlons d’abord avec vous. Vous recevez ensuite un prix fixe.',
  onRequest: 'sur demande',
  models: 'Modèles 3D pour votre configurateur',
  modelsText: 'Vous avez indiqué que vous n’avez pas encore de modèles 3D. Le prix dépend du nombre de produits et de vos plans.',
  ownText: 'Vous avez ajouté cet élément vous-même. Nous regardons d’abord ensemble ce dont vous avez besoin.',
  sla: 'Service level agreement, hébergement et maintenance',
  slaText: 'Votre configurateur vend aussi quand vous ne travaillez pas. Avec notre service level agreement (SLA), nous le gardons sûr et à jour et vous savez à l’avance dans quel délai vous serez aidé en cas de problème.',
  slaName: 'SLA, hébergement et maintenance',
  perMonth: '{price} par mois',
  weDo: 'Ce que nous faisons pour vous',
  weDoList: ['Votre propre serveur dans l’UE, pour vous seul', 'Sauvegardes quotidiennes de vos données', 'Mises à jour techniques et de sécurité', 'Surveillance de la disponibilité', 'Un environnement de test', 'Correction des erreurs sans supplément'],
  howFast: 'Nos délais',
  fast: [
    { k: 'Disponible', essential: 'jours ouvrables, 9h à 16h', premium: '7 jours sur 7, 9h à 18h' },
    { k: 'Première réponse', essential: 'sous 48 heures', premium: 'sous 4 heures' },
    { k: 'Solution', essential: 'sous 5 jours ouvrables', premium: 'sous 24 heures' },
  ],
  slaNote: 'Ce montant ne dépend pas du nombre de visiteurs ou de demandes. Nous discutons des nouvelles fonctions séparément. Le SLA est facultatif : vous pouvez aussi héberger vous-même et changer plus tard.',
  slaDealers: 'Ce montant vaut pour {n} revendeurs, quel que soit le nombre de visiteurs ou de demandes. Nous discutons des nouvelles fonctions séparément. Le SLA est facultatif : vous pouvez aussi héberger vous-même et changer plus tard.',
  selfText: 'Vous avez choisi d’héberger vous-même. Vous ne nous payez alors aucun montant mensuel et vous vous occupez du serveur, des sauvegardes et des mises à jour. Vous préférez nous confier cela plus tard ? C’est toujours possible.',
  next: 'Quelle est la suite ?',
  steps: [
    { name: 'Premier contact', text: 'Nous vous appelons et parcourons votre produit et vos choix.' },
    { name: 'Offre définitive', text: 'Avec des prix fixes et un planning. Ensuite, vous décidez.' },
    { name: 'Première version test', text: 'Vous testez vous-même en 3D. Nous adaptons si nécessaire.' },
  ],
  know: 'Bon à savoir',
  indicative: 'Ceci est un prix indicatif basé sur vos choix, hors TVA. Il ne vous engage à rien, et nous non plus.',
  valid: 'Ce prix indicatif est valable 30 jours, jusqu’au {date} inclus.',
  owner: 'Vous devenez propriétaire de votre logiciel.',
  subject: 'Votre offre indicative {number} de SEMANU',
  mailTitle: 'Votre offre indicative est prête',
  hello: 'Bonjour {name},',
  mailText: ['Merci pour votre demande et votre intérêt pour SEMANU.', 'Vous trouverez en annexe notre offre avec un prix indicatif, pour que vous ayez tout de suite une bonne idée du prix. Tout peut encore être adapté à vos souhaits.'],
  once: 'Montant unique',
  hosting: 'Hébergement et SLA',
  exVat: 'Montants hors TVA',
  mailNotIncluded: 'Ces éléments ne sont pas encore compris dans le montant. Il nous faut d’abord quelques informations :',
  mailNext: 'Je vous appellerai bientôt pour faire connaissance et parcourir vos choix. Vous recevrez ensuite une offre définitive avec des prix fixes et un planning.',
  mailPlan: 'Vous préférez choisir vous-même le moment de notre entretien ? C’est possible aussi.',
  mailButton: 'Planifier un entretien',
  mailQuestion: 'Vous avez une question entre-temps ? Répondez simplement à cet e-mail, je vous répondrai rapidement.',
  file: 'Offre indicative',
};

const es: QuoteCopy = {
  title: 'Oferta orientativa',
  version: 'versión {n}',
  confTitle: 'Configurador 3D a medida',
  for: 'para',
  page: 'Página {a} de {b}',
  thanks: 'Gracias por su solicitud y su interés en SEMANU',
  intro: [
    'Soy Tom, el fundador de SEMANU. Desarrollamos configuradores 3D y software empresarial a medida. Lo hago porque creo que las pequeñas y medianas empresas deben ser propietarias de su software.',
    'Muchas empresas todavía tienen que elegir entre un software estándar que nunca encaja del todo y un desarrollo a medida demasiado caro o demasiado lento. Para mí, esa elección ya no es necesaria. No quiero que ninguna empresa se quede atrás porque el software a medida esté fuera de su alcance.',
    'Cada empresa trabaja a su manera y ese es siempre nuestro punto de partida. Construimos nuestro software alrededor de ello, para que esté al servicio de su empresa y no al revés. Lo que desarrollamos para usted pasa a ser de su propiedad. Después también puede contar con nosotros, como socio de servicio que conoce sus procesos y la tecnología.',
    'En las páginas siguientes encontrará un resumen de sus opciones, nuestro precio orientativo y los próximos pasos. Todo se puede adaptar todavía a sus deseos.',
    '¿Desea cambiar algo o tiene alguna pregunta? Llámeme o escríbame, le ayudaré con mucho gusto.',
  ],
  regards: 'Un cordial saludo,',
  role: 'Fundador',
  parties: 'Partes',
  chosen: 'Lo que ha elegido',
  yourConfigurator: 'Su configurador',
  sizes: 'Medidas',
  products: 'Productos',
  family: '1 familia de productos',
  families: '{n} familias de productos',
  logic: 'Lógica de precios',
  logicText: 'El precio se calcula con cada elección de su cliente',
  dealers: 'Módulo para {n} distribuidores',
  languages: 'Idiomas',
  languagesText: '{n} idiomas, 2 de ellos incluidos de serie',
  integrations: 'Conexiones',
  integrationOne: '1 conexión con su tienda, CRM o ERP',
  integrationsText: '{n} conexiones con su tienda, CRM o ERP',
  rows: { customer: 'Para el cliente', production: 'Para producción', plans: 'Planos', admin: 'Gestión', dealers: 'Distribuidores', ar: 'Experiencia', shop: 'Pedidos' },
  total: 'Total único',
  totalText: 'IVA no incluido',
  onRequestTotal: 'IVA no incluido, sin los elementos con precio a consultar',
  notIncluded: '¿Qué no está incluido en este precio?',
  notIncludedText: 'Estos elementos no están en el total. Primero los comentamos con usted. Después recibirá un precio fijo.',
  onRequest: 'a consultar',
  models: 'Modelos 3D para su configurador',
  modelsText: 'Nos indicó que todavía no tiene modelos 3D. El precio depende del número de productos y de sus planos.',
  ownText: 'Lo añadió usted mismo. Primero vemos juntos qué necesita exactamente.',
  sla: 'Service level agreement, alojamiento y mantenimiento',
  slaText: 'Su configurador vende también cuando usted no trabaja. Con nuestro service level agreement (SLA) lo mantenemos seguro y actualizado, y usted sabe de antemano con qué rapidez recibirá ayuda si algo falla.',
  slaName: 'SLA, alojamiento y mantenimiento',
  perMonth: '{price} al mes',
  weDo: 'Lo que hacemos por usted',
  weDoList: ['Un servidor propio en la UE, solo para usted', 'Copias de seguridad diarias', 'Actualizaciones técnicas y de seguridad', 'Control de la disponibilidad', 'Un entorno de pruebas', 'Corregimos errores sin coste adicional'],
  howFast: 'Con qué rapidez le ayudamos',
  fast: [
    { k: 'Disponible', essential: 'laborables, 9:00 a 16:00', premium: '7 días, 9:00 a 18:00' },
    { k: 'Respuesta', essential: 'en 48 horas', premium: 'en 4 horas' },
    { k: 'Solución', essential: 'en 5 días laborables', premium: 'en 24 horas' },
  ],
  slaNote: 'Este importe no depende del número de visitantes o solicitudes. Las funciones nuevas las tratamos aparte. El SLA es opcional: también puede alojarlo usted mismo y cambiar más adelante.',
  slaDealers: 'Este importe es para {n} distribuidores, sea cual sea el número de visitantes o solicitudes. Las funciones nuevas las tratamos aparte. El SLA es opcional: también puede alojarlo usted mismo y cambiar más adelante.',
  selfText: 'Ha elegido alojarlo usted mismo. No nos paga ningún importe mensual y se ocupa usted del servidor, las copias de seguridad y las actualizaciones. ¿Prefiere dejarlo en nuestras manos más adelante? Siempre es posible.',
  next: '¿Cómo seguimos?',
  steps: [
    { name: 'Primer contacto', text: 'Le llamamos y repasamos su producto y sus opciones.' },
    { name: 'Oferta definitiva', text: 'Con precios fijos y una planificación. Después decide usted.' },
    { name: 'Primera versión de prueba', text: 'Usted mismo prueba en 3D. Ajustamos lo que haga falta.' },
  ],
  know: 'Conviene saber',
  indicative: 'Este es un precio orientativo basado en sus opciones, IVA no incluido. No le compromete a nada, ni a nosotros tampoco.',
  valid: 'Este precio orientativo es válido durante 30 días, hasta el {date} inclusive.',
  owner: 'Usted pasa a ser propietario de su software.',
  subject: 'Su oferta orientativa {number} de SEMANU',
  mailTitle: 'Su oferta orientativa está lista',
  hello: 'Hola, {name}:',
  mailText: ['Gracias por su solicitud y su interés en SEMANU.', 'Adjunta encontrará nuestra oferta con un precio orientativo, para que tenga enseguida una buena idea del precio. Todo se puede adaptar todavía a sus deseos.'],
  once: 'Importe único',
  hosting: 'Alojamiento y SLA',
  exVat: 'Importes sin IVA',
  mailNotIncluded: 'Estos elementos todavía no están en el importe. Primero necesitamos un poco más de información:',
  mailNext: 'Le llamaré pronto para conocernos y repasar sus opciones. Después recibirá una oferta definitiva con precios fijos y una planificación.',
  mailPlan: '¿Prefiere elegir usted mismo el momento de nuestra conversación? También es posible.',
  mailButton: 'Planificar una llamada',
  mailQuestion: '¿Tiene alguna pregunta mientras tanto? Responda a este correo y tendrá noticias mías pronto.',
  file: 'Oferta orientativa',
};

export const QUOTE_COPY: Record<QuoteLang, QuoteCopy> = { nl, en, de, fr, es };
