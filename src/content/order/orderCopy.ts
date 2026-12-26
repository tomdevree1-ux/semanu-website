import type { OrderLang } from './orderTerms';

// Texts of the order form itself, after order form 2026-020 (18 November 2026). {what} is
// the word for what is built: Configurator, or Toepassing for an ERP and other software.

export type OrderCopy = {
  title: string; file: string; page: string; defaultSubject: string; footer: string;
  parties: string; country: string; represented: string; role: string; asSemanu: string; asClient: string;
  subject: string; subjectText: { configurator: string; software: string }; domain: string;
  specs: string; specsText: string[];
  planning: string; planningText: string; milestone: string; when: string; supply: string; supplyWhen: string;
  fees: string; feesHead: string[]; once: string; onceTotal: string; monthly: { signed: string; delivered: string }; hosting: string; monthlyTotal: string; perMonth: string;
  installments: string; installmentText: string; hourly: string; currency: string; vat: { reverse: string; normal: string }; yearly: string;
  adjustment: string; implementation: string;
  duration: string; start: { signed: string; delivered: string }; noTerm: string; term: string; renewal: string; notice: string; selfHost: string; self: string;
  special: string;
  documents: string; documentsText: string; documentsSelf: string; accept: string;
  signature: string; signFor: string; name: string; function: string; date: string; sign: string;
  terms: string; version: string; annex: string; sla: string; slaChosen: string; specifications: string; included: string; notIncluded: string; notIncludedText: string;
  processors: string; processorsText: string; processorsHead: string[]; processorRows: string[][];
};

export const ORDER_COPY: Record<OrderLang, OrderCopy> = {
  nl: {
    title: 'Opdrachtbon', file: 'Opdrachtbon', page: 'Pagina {a} van {b}', footer: 'SEMANU BV Opdrachtbon {number}', defaultSubject: '{product}: implementatie, hosting en service',
    parties: 'Partijen', country: 'BELGIË', represented: 'Vertegenwoordigd door:', role: 'zaakvoerder', asSemanu: 'Hierna ‘SEMANU’', asClient: 'Hierna ‘de Klant’',
    subject: 'Voorwerp',
    subjectText: { configurator: 'SEMANU ontwikkelt voor de Klant een online 3D configurator op maat van zijn producten. Bezoekers stellen daarin zelf een product samen en zien het resultaat meteen in 3D.', software: 'SEMANU ontwikkelt voor de Klant software op maat van zijn bedrijfsprocessen.' },
    domain: 'De {what} draait op {domain}.',
    specs: 'Specificaties', specsText: ['Bijlage 2 beschrijft wat SEMANU voor de Klant bouwt. Ze is de referentie voor de ontwikkeling, de oplevering en de aanvaarding en vervangt eerdere afspraken per e-mail. Wat er niet in staat, is Meerwerk.'],
    planning: 'Planning', planningText: 'SEMANU start de bouw als twee voorwaarden vervuld zijn: de eerste betaling is ontvangen en de Klant heeft alle nodige bestanden en informatie aangeleverd. SEMANU bevestigt per e-mail wanneer aan beide voldaan is. De termijnen lopen vanaf die bevestiging.',
    milestone: 'Mijlpaal', when: 'Termijn', supply: 'Aanlevering van alle informatie', supplyWhen: 'Door de Klant, vóór de start van de bouw',
    fees: 'Vergoedingen', feesHead: ['Omschrijving', 'Bedrag'], once: 'Eenmalig', onceTotal: 'Totaal eenmalig', monthly: { signed: 'Per maand, vanaf de ondertekening', delivered: 'Per maand, vanaf de livegang' }, hosting: 'Hosting, onderhoud en {sla}', monthlyTotal: 'Totaal per maand', perMonth: '{price} per maand',
    installments: 'De eenmalige vergoeding wordt gefactureerd in deze schijven:', installmentText: '{when}, te betalen binnen {n} dagen', hourly: 'Optioneel meerwerk: {price} per uur, maandelijks gefactureerd na prestatie.',
    currency: 'Alle bedragen zijn in {currency} en exclusief btw.', vat: { reverse: 'De btw wordt verlegd naar de Klant.', normal: 'De btw wordt aangerekend volgens de regels die gelden op het ogenblik van facturatie.' },
    yearly: 'In afwijking van artikel 10.2 van de Algemene Voorwaarden wordt de vergoeding voor hosting, onderhoud en SLA jaarlijks vooraf gefactureerd, aan {price} per jaar.',
    adjustment: 'Aanpassing van het totaal', implementation: 'Implementatie volgens Bijlage 2',
    duration: 'Duur, hosting en einde',
    start: { signed: 'De vergoeding voor hosting, onderhoud en SLA start bij de ondertekening van deze Opdrachtbon.', delivered: 'De vergoeding voor hosting, onderhoud en SLA start pas bij de livegang.' },
    noTerm: 'Er is geen minimale looptijd. Elke partij kan de hosting, het onderhoud en de SLA op elk moment schriftelijk opzeggen met een termijn van {notice}, die ingaat op de eerste dag van de maand na de opzegging. Artikel 15.6 en de verwijzing naar een minimale looptijd in artikel 15.1 van de Algemene Voorwaarden zijn niet van toepassing.',
    term: 'De minimale looptijd voor hosting, onderhoud en SLA is {term}.', renewal: 'Daarna wordt ze telkens met {renewal} verlengd, tenzij een partij minstens {notice} voor het einde schriftelijk opzegt.', notice: 'Daarna kan elke partij op elk moment schriftelijk opzeggen met een termijn van {notice}.',
    selfHost: 'Wil de Klant de {what} later zelf hosten en onderhouden, dan zegt hij de hosting op volgens dit artikel. SEMANU bezorgt hem dan de Broncode en hij behoudt zijn gebruiksrecht op de Software (artikel 7.1 en 15.3 van de Algemene Voorwaarden).',
    self: 'De Klant host en onderhoudt de {what} zelf. SEMANU bezorgt hem de Broncode zodra de implementatiekost volledig betaald is. Artikel 8.1, 8.2, 9.1 en 9.2 van de Algemene Voorwaarden en Bijlage 1 zijn niet van toepassing.',
    special: 'Bijzondere afspraken',
    documents: 'Contractuele documenten',
    documentsText: 'Deze Opdrachtbon met Bijlage 2 (Specificaties), Bijlage 1 (SLA), Bijlage 3 (Subverwerkers) en de Algemene Voorwaarden vormen samen de volledige overeenkomst. Bij tegenstrijdigheid geldt deze volgorde: (1) de Opdrachtbon, (2) Bijlage 2, (3) Bijlage 1 en Bijlage 3, (4) de Algemene Voorwaarden. Algemene voorwaarden of aankoopvoorwaarden van de Klant zijn niet van toepassing.',
    documentsSelf: 'Deze Opdrachtbon met Bijlage 2 (Specificaties) en de Algemene Voorwaarden vormen samen de volledige overeenkomst. Bij tegenstrijdigheid geldt deze volgorde: (1) de Opdrachtbon, (2) Bijlage 2, (3) de Algemene Voorwaarden. Algemene voorwaarden of aankoopvoorwaarden van de Klant zijn niet van toepassing.',
    accept: 'Door ondertekening verklaart de Klant de Algemene Voorwaarden en de bijlagen ontvangen en gelezen te hebben en ze te aanvaarden.',
    signature: 'Ondertekening', signFor: 'Voor {name}', name: 'Naam', function: 'Functie', date: 'Datum', sign: 'Handtekening',
    terms: 'Algemene Voorwaarden SEMANU BV', version: 'Versie {version}.', annex: 'Bijlage {n}', sla: 'Service Level Agreement', slaChosen: 'De Klant kiest {sla}. Dit niveau is van toepassing.',
    specifications: 'Specificaties', included: 'Inbegrepen', notIncluded: 'Niet inbegrepen', notIncludedText: 'Alles wat niet onder punt 1 staat, is niet inbegrepen. In het bijzonder:',
    processors: 'Subverwerkers', processorsText: 'SEMANU werkt met deze subverwerkers. De Klant gaat akkoord met hun inzet. SEMANU meldt vooraf als er een subverwerker bijkomt of wijzigt.',
    processorsHead: ['Subverwerker', 'Doel', 'Locatie'],
    processorRows: [['Hetzner Online GmbH', 'Hosting van de {what}', 'Duitsland of Finland (EU)'], ['Supabase, Inc.', 'Databank', 'Frankfurt, Duitsland (EU), op servers van AWS'], ['Resend, Inc.', 'Versturen van e-mails', 'Verenigde Staten, EU-US Data Privacy Framework'], ['Cloudflare, Inc.', 'Beveiliging tegen spam en misbruik', 'Wereldwijd netwerk, EU-US Data Privacy Framework']],
  },
  en: {
    title: 'Order Form', file: 'Order Form', page: 'Page {a} of {b}', footer: 'SEMANU BV Order Form {number}', defaultSubject: '{product}: implementation, hosting and service',
    parties: 'Parties', country: 'BELGIUM', represented: 'Represented by:', role: 'Managing Director', asSemanu: 'Hereinafter ‘SEMANU’', asClient: 'Hereinafter ‘the Client’',
    subject: 'Subject',
    subjectText: { configurator: 'SEMANU develops an online 3D configurator for the Client, custom made for its products. Visitors put together a product themselves and see the result in 3D right away.', software: 'SEMANU develops software for the Client, custom made for its business processes.' },
    domain: 'The {what} runs on {domain}.',
    specs: 'Specifications', specsText: ['Annex 2 describes what SEMANU builds for the Client. It is the reference for development, delivery and acceptance and replaces earlier arrangements by email. Anything not included in it is Additional Work.'],
    planning: 'Planning', planningText: 'SEMANU starts the build when two conditions are met: the first payment has been received and the Client has supplied all necessary files and information. SEMANU confirms by email when both are met. The time frames run from that confirmation.',
    milestone: 'Milestone', when: 'Time frame', supply: 'Supply of all information', supplyWhen: 'By the Client, before the start of the build',
    fees: 'Fees', feesHead: ['Description', 'Amount'], once: 'One-off', onceTotal: 'Total one-off', monthly: { signed: 'Per month, from signing', delivered: 'Per month, from go-live' }, hosting: 'Hosting, maintenance and {sla}', monthlyTotal: 'Total per month', perMonth: '{price} per month',
    installments: 'The one-off fee is invoiced in these instalments:', installmentText: '{when}, payable within {n} days', hourly: 'Optional additional work: {price} per hour, invoiced monthly after performance.',
    currency: 'All amounts are in {currency} and exclusive of VAT.', vat: { reverse: 'VAT is reverse charged to the Client.', normal: 'VAT is charged according to the rules that apply at the time of invoicing.' },
    yearly: 'By way of derogation from clause 10.2 of the General Terms and Conditions, the fee for hosting, maintenance and SLA is invoiced yearly in advance, at {price} per year.',
    adjustment: 'Adjustment of the total', implementation: 'Implementation according to Annex 2',
    duration: 'Duration, hosting and end',
    start: { signed: 'The fee for hosting, maintenance and SLA starts when this Order Form is signed.', delivered: 'The fee for hosting, maintenance and SLA only starts at go-live.' },
    noTerm: 'There is no minimum term. Either party may cancel the hosting, maintenance and SLA in writing at any time with a notice period of {notice}, which starts on the first day of the month after the cancellation. Clause 15.6 and the reference to a minimum term in clause 15.1 of the General Terms and Conditions do not apply.',
    term: 'The minimum term for hosting, maintenance and SLA is {term}.', renewal: 'It is then renewed by {renewal} each time, unless a party cancels in writing at least {notice} before the end.', notice: 'After that either party may cancel in writing at any time with a notice period of {notice}.',
    selfHost: 'If the Client later wants to host and maintain the {what} itself, it cancels the hosting in accordance with this clause. SEMANU then provides the Source Code and the Client keeps its right of use to the Software (clauses 7.1 and 15.3 of the General Terms and Conditions).',
    self: 'The Client hosts and maintains the {what} itself. SEMANU provides the Source Code as soon as the implementation fee has been paid in full. Clauses 8.1, 8.2, 9.1 and 9.2 of the General Terms and Conditions and Annex 1 do not apply.',
    special: 'Special arrangements',
    documents: 'Contractual documents',
    documentsText: 'This Order Form with Annex 2 (Specifications), Annex 1 (SLA), Annex 3 (Subprocessors) and the General Terms and Conditions together form the entire agreement. In case of conflict the following order applies: (1) the Order Form, (2) Annex 2, (3) Annex 1 and Annex 3, (4) the General Terms and Conditions. The Client’s general terms or purchasing terms do not apply.',
    documentsSelf: 'This Order Form with Annex 2 (Specifications) and the General Terms and Conditions together form the entire agreement. In case of conflict the following order applies: (1) the Order Form, (2) Annex 2, (3) the General Terms and Conditions. The Client’s general terms or purchasing terms do not apply.',
    accept: 'By signing, the Client declares that it has received and read the General Terms and Conditions and the annexes and accepts them.',
    signature: 'Signature', signFor: 'For {name}', name: 'Name', function: 'Position', date: 'Date', sign: 'Signature',
    terms: 'General Terms and Conditions SEMANU BV', version: 'Version {version}.', annex: 'Annex {n}', sla: 'Service Level Agreement', slaChosen: 'The Client chooses {sla}. This level applies.',
    specifications: 'Specifications', included: 'Included', notIncluded: 'Not included', notIncludedText: 'Anything not listed in section 1 is not included. In particular:',
    processors: 'Subprocessors', processorsText: 'SEMANU uses these subprocessors. The Client agrees to their use. SEMANU gives advance notice if a subprocessor is added or changes.',
    processorsHead: ['Subprocessor', 'Purpose', 'Location'],
    processorRows: [['Hetzner Online GmbH', 'Hosting of the {what}', 'Germany or Finland (EU)'], ['Supabase, Inc.', 'Database', 'Frankfurt, Germany (EU), on servers of AWS'], ['Resend, Inc.', 'Sending emails', 'United States, EU-US Data Privacy Framework'], ['Cloudflare, Inc.', 'Protection against spam and misuse', 'Global network, EU-US Data Privacy Framework']],
  },
};
