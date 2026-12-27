import type { QuoteLang } from '@/lib/quote/input';
import type { QuoteCopy } from './quoteCopy';

// What an offer (fixed prices) says differently from a price estimate, and the words both
// need for what Tom adds in SEMANU OPS: own product families, planning, payment, terms.

export type ExtraCopy = {
  /** Groups for product families and article lines that are not on the website. */
  ownGroup: string;
  extraGroup: string;
  customTitle: string;
  prices: string;
  pricesHead: { name: string; once: string; monthly: string };
  base: string;
  adjustment: string;
  planning: string;
  /** Milestones of an offer without a planning of its own. Dates only where the terms fix them. {n}: working days to test. */
  milestones: { name: string; when: string }[];
  payment: string;
  trigger: { signed: string; delivered: string; date: string };
  due: string;
  terms: string;
  start: { signed: string; delivered: string };
  noTerm: string;
  term: string;
  renewal: string;
  monthly: string;
  yearly: string;
  hourly: string;
  /** Offer for software: article 31(3) of the EU Data Act asks for this before signing. */
  dataAct: string;
  /** For the third and the last milestone, from planning.ts. */
  weeks: { test: string; live: string; testPhase: string; livePhases: string };
};

export const EXTRA_COPY: Record<QuoteLang, ExtraCopy> = {
  nl: {
    weeks: { test: '{from} tot {to} weken na de start', live: '{from} tot {to} weken na de start, na uw goedkeuring', testPhase: '{from} tot {to} weken na de start, voor de eerste fase', livePhases: 'In fases, de data leggen we samen vast' },
    ownGroup: 'Op maat voor u', extraGroup: 'Extra', customTitle: 'Software op maat',
    prices: 'Prijs per onderdeel', pricesHead: { name: 'Onderdeel', once: 'Eenmalig', monthly: 'Per maand' }, base: 'Basis', adjustment: 'Aanpassing van het totaal',
    planning: 'Voorziene planning', milestones: [{ name: 'Aanlevering van uw informatie', when: 'Door u, vóór de start van de bouw' }, { name: 'Start van de bouw', when: 'Na uw eerste betaling, zodra alle informatie er is' }, { name: 'Eerste testversie', when: 'De datum leggen we samen vast bij de start' }, { name: 'Testen en aanpassen', when: 'U test {n} werkdagen, wij passen aan' }, { name: 'Livegang', when: 'Na uw goedkeuring, op een dag die u past' }],
    payment: 'Betaling',
    trigger: { signed: 'Bij ondertekening van de opdrachtbon', delivered: 'Bij de oplevering', date: 'Op {date}' }, due: 'te betalen binnen {n} dagen',
    terms: 'Voorwaarden',
    start: { signed: 'Hosting en SLA starten bij de ondertekening.', delivered: 'Hosting en SLA starten pas bij de livegang.' },
    noTerm: 'Er is geen minimale looptijd voor hosting en SLA. U kunt opzeggen met een termijn van {notice}.',
    term: 'Hosting en SLA lopen minstens {term}. Daarna kunt u opzeggen met een termijn van {notice}.',
    renewal: 'Hosting en SLA lopen {term} en worden telkens met {renewal} verlengd, tenzij u {notice} vooraf opzegt.',
    monthly: 'Hosting en SLA worden maandelijks vooraf gefactureerd.', yearly: 'Hosting en SLA worden jaarlijks vooraf gefactureerd.',
    hourly: 'Extra wensen na de ondertekening zijn meerwerk aan {price} per uur, altijd na uw akkoord.',
    dataAct: 'Wij bouwen deze software op maat voor u. Daarom gelden artikel 23, d), artikel 29 en artikel 30, leden 1 en 3, van de Europese Data Act niet. U kunt wel op elk moment overstappen en u krijgt uw gegevens zonder kosten terug.',
  },
  en: {
    weeks: { test: '{from} to {to} weeks after the start', live: '{from} to {to} weeks after the start, once you approve', testPhase: '{from} to {to} weeks after the start, for the first phase', livePhases: 'In phases, we set the dates together' },
    ownGroup: 'Custom made for you', extraGroup: 'Extra', customTitle: 'Custom software',
    prices: 'Price per item', pricesHead: { name: 'Item', once: 'One-off', monthly: 'Per month' }, base: 'Base', adjustment: 'Adjustment of the total',
    planning: 'Planning', milestones: [{ name: 'Delivery of your information', when: 'By you, before the build starts' }, { name: 'Start of the build', when: 'After your first payment, once all information is in' }, { name: 'First test version', when: 'We set the date together at the start' }, { name: 'Testing and adjusting', when: 'You test for {n} working days, we adjust' }, { name: 'Go-live', when: 'After your approval, on a day that suits you' }],
    payment: 'Payment',
    trigger: { signed: 'When the order form is signed', delivered: 'On delivery', date: 'On {date}' }, due: 'payable within {n} days',
    terms: 'Terms',
    start: { signed: 'Hosting and SLA start when the order form is signed.', delivered: 'Hosting and SLA only start at go-live.' },
    noTerm: 'There is no minimum term for hosting and SLA. You can cancel with {notice} notice.',
    term: 'Hosting and SLA run for at least {term}. After that you can cancel with {notice} notice.',
    renewal: 'Hosting and SLA run for {term} and are renewed by {renewal} each time, unless you cancel {notice} in advance.',
    monthly: 'Hosting and SLA are invoiced monthly in advance.', yearly: 'Hosting and SLA are invoiced yearly in advance.',
    hourly: 'Extra wishes after signing are additional work at {price} per hour, always after your approval.',
    dataAct: 'We build this software to measure for you. That is why article 23(d), article 29 and article 30(1) and (3) of the EU Data Act do not apply. You can still switch at any time and you receive your data back free of charge.',
  },
  de: {
    weeks: { test: '{from} bis {to} Wochen nach dem Start', live: '{from} bis {to} Wochen nach dem Start, nach Ihrer Freigabe', testPhase: '{from} bis {to} Wochen nach dem Start, für die erste Phase', livePhases: 'In Phasen, die Termine legen wir gemeinsam fest' },
    ownGroup: 'Nach Maß für Sie', extraGroup: 'Extra', customTitle: 'Software nach Maß',
    prices: 'Preis pro Position', pricesHead: { name: 'Position', once: 'Einmalig', monthly: 'Pro Monat' }, base: 'Basis', adjustment: 'Anpassung des Gesamtpreises',
    planning: 'Zeitplan', milestones: [{ name: 'Lieferung Ihrer Informationen', when: 'Durch Sie, vor dem Beginn der Entwicklung' }, { name: 'Beginn der Entwicklung', when: 'Nach Ihrer ersten Zahlung, sobald alle Informationen da sind' }, { name: 'Erste Testversion', when: 'Das Datum legen wir beim Start gemeinsam fest' }, { name: 'Testen und anpassen', when: 'Sie testen {n} Werktage, wir passen an' }, { name: 'Livegang', when: 'Nach Ihrer Freigabe, an einem Tag Ihrer Wahl' }],
    payment: 'Zahlung',
    trigger: { signed: 'Bei Unterzeichnung des Auftrags', delivered: 'Bei der Lieferung', date: 'Am {date}' }, due: 'zahlbar innerhalb von {n} Tagen',
    terms: 'Bedingungen',
    start: { signed: 'Hosting und SLA beginnen mit der Unterzeichnung.', delivered: 'Hosting und SLA beginnen erst mit dem Livegang.' },
    noTerm: 'Für Hosting und SLA gibt es keine Mindestlaufzeit. Sie können mit einer Frist von {notice} kündigen.',
    term: 'Hosting und SLA laufen mindestens {term}. Danach können Sie mit einer Frist von {notice} kündigen.',
    renewal: 'Hosting und SLA laufen {term} und verlängern sich jeweils um {renewal}, sofern Sie nicht {notice} vorher kündigen.',
    monthly: 'Hosting und SLA werden monatlich im Voraus berechnet.', yearly: 'Hosting und SLA werden jährlich im Voraus berechnet.',
    hourly: 'Zusätzliche Wünsche nach der Unterzeichnung sind Mehrarbeit zu {price} pro Stunde, immer nach Ihrer Zustimmung.',
    dataAct: 'Wir entwickeln diese Software nach Maß für Sie. Deshalb gelten Artikel 23 Buchstabe d, Artikel 29 sowie Artikel 30 Absätze 1 und 3 des EU Data Act nicht. Sie können trotzdem jederzeit wechseln und erhalten Ihre Daten kostenlos zurück.',
  },
  fr: {
    weeks: { test: '{from} à {to} semaines après le démarrage', live: '{from} à {to} semaines après le démarrage, après votre accord', testPhase: '{from} à {to} semaines après le démarrage, pour la première phase', livePhases: 'Par phases, nous fixons les dates ensemble' },
    ownGroup: 'Sur mesure pour vous', extraGroup: 'Extra', customTitle: 'Logiciel sur mesure',
    prices: 'Prix par élément', pricesHead: { name: 'Élément', once: 'Montant unique', monthly: 'Par mois' }, base: 'Base', adjustment: 'Ajustement du total',
    planning: 'Planning', milestones: [{ name: 'Remise de vos informations', when: 'Par vous, avant le début du développement' }, { name: 'Début du développement', when: 'Après votre premier paiement, dès que tout est reçu' }, { name: 'Première version de test', when: 'Nous fixons la date ensemble au démarrage' }, { name: 'Tests et adaptations', when: 'Vous testez pendant {n} jours ouvrables, nous adaptons' }, { name: 'Mise en ligne', when: 'Après votre accord, à la date qui vous convient' }],
    payment: 'Paiement',
    trigger: { signed: 'À la signature du bon de commande', delivered: 'À la livraison', date: 'Le {date}' }, due: 'à payer sous {n} jours',
    terms: 'Conditions',
    start: { signed: 'L’hébergement et le SLA commencent à la signature.', delivered: 'L’hébergement et le SLA ne commencent qu’à la mise en ligne.' },
    noTerm: 'Il n’y a pas de durée minimale pour l’hébergement et le SLA. Vous pouvez résilier avec un préavis de {notice}.',
    term: 'L’hébergement et le SLA durent au moins {term}. Ensuite, vous pouvez résilier avec un préavis de {notice}.',
    renewal: 'L’hébergement et le SLA durent {term} et sont chaque fois prolongés de {renewal}, sauf si vous résiliez {notice} à l’avance.',
    monthly: 'L’hébergement et le SLA sont facturés chaque mois à l’avance.', yearly: 'L’hébergement et le SLA sont facturés chaque année à l’avance.',
    hourly: 'Les souhaits supplémentaires après la signature sont du travail en plus à {price} par heure, toujours après votre accord.',
    dataAct: 'Nous développons ce logiciel sur mesure pour vous. C’est pourquoi l’article 23, point d), l’article 29 et l’article 30, paragraphes 1 et 3, du Data Act européen ne s’appliquent pas. Vous pouvez néanmoins changer de prestataire à tout moment et vous récupérez vos données sans frais.',
  },
  es: {
    weeks: { test: 'De {from} a {to} semanas después del inicio', live: 'De {from} a {to} semanas después del inicio, tras su aprobación', testPhase: 'De {from} a {to} semanas después del inicio, para la primera fase', livePhases: 'Por fases, fijamos juntos las fechas' },
    ownGroup: 'A medida para usted', extraGroup: 'Extra', customTitle: 'Software a medida',
    prices: 'Precio por elemento', pricesHead: { name: 'Elemento', once: 'Importe único', monthly: 'Al mes' }, base: 'Base', adjustment: 'Ajuste del total',
    planning: 'Planificación', milestones: [{ name: 'Entrega de su información', when: 'Por su parte, antes de iniciar el desarrollo' }, { name: 'Inicio del desarrollo', when: 'Tras su primer pago, cuando tengamos toda la información' }, { name: 'Primera versión de prueba', when: 'Fijamos la fecha juntos al inicio' }, { name: 'Pruebas y ajustes', when: 'Usted prueba durante {n} días laborables, nosotros ajustamos' }, { name: 'Puesta en marcha', when: 'Tras su aprobación, el día que le convenga' }],
    payment: 'Pago',
    trigger: { signed: 'Al firmar el pedido', delivered: 'A la entrega', date: 'El {date}' }, due: 'a pagar en {n} días',
    terms: 'Condiciones',
    start: { signed: 'El alojamiento y el SLA empiezan con la firma.', delivered: 'El alojamiento y el SLA no empiezan hasta la puesta en línea.' },
    noTerm: 'No hay duración mínima para el alojamiento y el SLA. Puede cancelar con un preaviso de {notice}.',
    term: 'El alojamiento y el SLA duran al menos {term}. Después puede cancelar con un preaviso de {notice}.',
    renewal: 'El alojamiento y el SLA duran {term} y se prorrogan cada vez por {renewal}, salvo que cancele con {notice} de antelación.',
    monthly: 'El alojamiento y el SLA se facturan cada mes por adelantado.', yearly: 'El alojamiento y el SLA se facturan cada año por adelantado.',
    hourly: 'Los deseos adicionales después de la firma son trabajo extra a {price} por hora, siempre con su aprobación.',
    dataAct: 'Desarrollamos este software a medida para usted. Por eso no se aplican el artículo 23, letra d), el artículo 29 ni el artículo 30, apartados 1 y 3, del Data Act europeo. Aun así puede cambiar de proveedor en cualquier momento y recibe sus datos sin coste.',
  },
};

type OfferCopy = Pick<QuoteCopy, 'title' | 'thanks' | 'onRequestTotal' | 'chosen' | 'notIncludedText' | 'steps' | 'indicative' | 'valid' | 'subject' | 'mailTitle' | 'mailText' | 'mailNotIncluded' | 'mailNext' | 'mailPlan' | 'file'> & {
  /** Fourth paragraph of the letter. */
  letter: string;
};

export const OFFER_COPY: Record<QuoteLang, OfferCopy> = {
  nl: {
    title: 'Offerte', file: 'Offerte', chosen: 'Wat wij voor u bouwen', thanks: 'Bedankt voor uw vertrouwen in SEMANU',
    letter: "Op de volgende pagina's vindt u wat wij voor u bouwen, onze vaste prijs en hoe het nu verder gaat.",
    onRequestTotal: 'Exclusief btw, zonder de onderdelen die niet inbegrepen zijn',
    notIncludedText: 'Deze onderdelen zitten niet in deze offerte. Wilt u ze toch? Dan krijgt u er een aparte prijs voor.',
    steps: [
      { name: 'Uw akkoord', text: 'Laat ons weten dat u akkoord gaat. U krijgt dan de opdrachtbon om digitaal te ondertekenen.' },
      { name: 'Bouw', text: 'Na de ondertekening starten we volgens de planning.' },
      { name: 'Eerste testversie', text: 'U test zelf. Wij passen aan waar nodig.' },
    ],
    indicative: 'De prijzen in deze offerte zijn vast en exclusief btw. De opdracht start pas als u de opdrachtbon ondertekent. Daarbij krijgt u ook onze algemene voorwaarden.',
    valid: 'Deze offerte is geldig tot en met {date}.',
    subject: 'Uw offerte {number} van SEMANU', mailTitle: 'Uw offerte staat klaar',
    mailText: ['Bedankt voor het fijne gesprek en uw interesse in SEMANU.', 'In bijlage vindt u onze offerte, met vaste prijzen en een overzicht van wat wij voor u bouwen.'],
    mailNotIncluded: 'Deze onderdelen zitten niet in de offerte:',
    mailNext: 'Kijk alles rustig na. Gaat u akkoord? Laat het mij weten, dan bezorg ik u de opdrachtbon om digitaal te ondertekenen.',
    mailPlan: 'Wilt u de offerte liever eerst samen overlopen? Dat kan ook.',
  },
  en: {
    title: 'Offer', file: 'Offer', chosen: 'What we build for you', thanks: 'Thank you for your trust in SEMANU',
    letter: 'On the following pages you will find what we build for you, our fixed price and what happens next.',
    onRequestTotal: 'Excluding VAT, without the items that are not included',
    notIncludedText: 'These items are not part of this offer. Would you like them after all? Then you receive a separate price.',
    steps: [
      { name: 'Your approval', text: 'Let us know that you agree. You then receive the order form to sign digitally.' },
      { name: 'Build', text: 'After signing we start according to the planning.' },
      { name: 'First test version', text: 'You test it yourself. We adjust where needed.' },
    ],
    indicative: 'The prices in this offer are fixed and excluding VAT. The assignment only starts when you sign the order form. Our general terms come with it.',
    valid: 'This offer is valid until {date}.',
    subject: 'Your offer {number} from SEMANU', mailTitle: 'Your offer is ready',
    mailText: ['Thank you for the pleasant conversation and your interest in SEMANU.', 'Attached you will find our offer, with fixed prices and an overview of what we build for you.'],
    mailNotIncluded: 'These items are not part of the offer:',
    mailNext: 'Take your time to go through everything. Do you agree? Let me know and I will send you the order form to sign digitally.',
    mailPlan: 'Would you rather go through the offer together first? That is possible too.',
  },
  de: {
    title: 'Angebot', file: 'Angebot', chosen: 'Was wir für Sie bauen', thanks: 'Vielen Dank für Ihr Vertrauen in SEMANU',
    letter: 'Auf den folgenden Seiten finden Sie, was wir für Sie bauen, unseren Festpreis und die nächsten Schritte.',
    onRequestTotal: 'Zzgl. MwSt., ohne die nicht enthaltenen Teile',
    notIncludedText: 'Diese Teile sind nicht in diesem Angebot enthalten. Möchten Sie sie doch? Dann erhalten Sie dafür einen eigenen Preis.',
    steps: [
      { name: 'Ihre Zustimmung', text: 'Sagen Sie uns, dass Sie einverstanden sind. Sie erhalten dann den Auftrag zur digitalen Unterschrift.' },
      { name: 'Umsetzung', text: 'Nach der Unterzeichnung starten wir nach Zeitplan.' },
      { name: 'Erste Testversion', text: 'Sie testen selbst. Wir passen an, wo es nötig ist.' },
    ],
    indicative: 'Die Preise in diesem Angebot sind fest und zzgl. MwSt. Der Auftrag beginnt erst, wenn Sie ihn unterzeichnen. Unsere allgemeinen Bedingungen erhalten Sie zusammen mit dem Auftrag.',
    valid: 'Dieses Angebot gilt bis einschließlich {date}.',
    subject: 'Ihr Angebot {number} von SEMANU', mailTitle: 'Ihr Angebot liegt bereit',
    mailText: ['vielen Dank für das angenehme Gespräch und Ihr Interesse an SEMANU.', 'Im Anhang finden Sie unser Angebot mit festen Preisen und einer Übersicht dessen, was wir für Sie bauen.'],
    mailNotIncluded: 'Diese Teile sind nicht im Angebot enthalten:',
    mailNext: 'Sehen Sie sich alles in Ruhe an. Sind Sie einverstanden? Geben Sie mir Bescheid, dann sende ich Ihnen den Auftrag zur digitalen Unterschrift.',
    mailPlan: 'Möchten Sie das Angebot lieber zuerst gemeinsam durchgehen? Auch das ist möglich.',
  },
  fr: {
    title: 'Offre', file: 'Offre', chosen: 'Ce que nous construisons pour vous', thanks: 'Merci pour votre confiance en SEMANU',
    letter: 'Dans les pages suivantes, vous trouverez ce que nous construisons pour vous, notre prix fixe et la suite des étapes.',
    onRequestTotal: 'Hors TVA, sans les éléments non compris',
    notIncludedText: 'Ces éléments ne font pas partie de cette offre. Vous les souhaitez quand même ? Vous recevrez alors un prix séparé.',
    steps: [
      { name: 'Votre accord', text: 'Dites-nous que vous êtes d’accord. Vous recevez alors le bon de commande à signer en ligne.' },
      { name: 'Développement', text: 'Après la signature, nous commençons selon le planning.' },
      { name: 'Première version test', text: 'Vous testez vous-même. Nous adaptons si nécessaire.' },
    ],
    indicative: 'Les prix de cette offre sont fixes et hors TVA. La mission ne commence que lorsque vous signez le bon de commande. Vous y trouverez aussi nos conditions générales.',
    valid: 'Cette offre est valable jusqu’au {date} inclus.',
    subject: 'Votre offre {number} de SEMANU', mailTitle: 'Votre offre est prête',
    mailText: ['Merci pour cet agréable entretien et votre intérêt pour SEMANU.', 'Vous trouverez en annexe notre offre, avec des prix fixes et un aperçu de ce que nous construisons pour vous.'],
    mailNotIncluded: 'Ces éléments ne font pas partie de l’offre :',
    mailNext: 'Prenez le temps de tout parcourir. Vous êtes d’accord ? Dites-le-moi et je vous envoie le bon de commande à signer en ligne.',
    mailPlan: 'Vous préférez d’abord parcourir l’offre ensemble ? C’est possible aussi.',
  },
  es: {
    title: 'Oferta', file: 'Oferta', chosen: 'Lo que desarrollamos para usted', thanks: 'Gracias por su confianza en SEMANU',
    letter: 'En las páginas siguientes encontrará lo que desarrollamos para usted, nuestro precio fijo y los próximos pasos.',
    onRequestTotal: 'IVA no incluido, sin los elementos no incluidos',
    notIncludedText: 'Estos elementos no forman parte de esta oferta. ¿Los desea de todos modos? Entonces recibirá un precio aparte.',
    steps: [
      { name: 'Su aprobación', text: 'Díganos que está de acuerdo. Entonces recibirá el pedido para firmarlo en línea.' },
      { name: 'Desarrollo', text: 'Tras la firma empezamos según la planificación.' },
      { name: 'Primera versión de prueba', text: 'Usted mismo prueba. Ajustamos lo que haga falta.' },
    ],
    indicative: 'Los precios de esta oferta son fijos, IVA no incluido. El encargo no empieza hasta que usted firma el pedido. Con el pedido recibe también nuestras condiciones generales.',
    valid: 'Esta oferta es válida hasta el {date} inclusive.',
    subject: 'Su oferta {number} de SEMANU', mailTitle: 'Su oferta está lista',
    mailText: ['Gracias por la agradable conversación y su interés en SEMANU.', 'Adjunta encontrará nuestra oferta, con precios fijos y un resumen de lo que desarrollamos para usted.'],
    mailNotIncluded: 'Estos elementos no forman parte de la oferta:',
    mailNext: 'Revíselo todo con calma. ¿Está de acuerdo? Dígamelo y le enviaré el pedido para firmarlo en línea.',
    mailPlan: '¿Prefiere repasar primero la oferta juntos? También es posible.',
  },
};

/** "1 maand", "12 mois": months in the language of the document. */
export const months = (n: number, lang: QuoteLang) =>
  new Intl.NumberFormat({ nl: 'nl-BE', en: 'en-GB', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' }[lang], { style: 'unit', unit: 'month', unitDisplay: 'long' }).format(n);
