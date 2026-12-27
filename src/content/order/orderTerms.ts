import 'server-only';
import en from './terms.en.json';
import nl from './terms.nl.json';

// General terms and SLA: the client becomes the owner. Version 1.6 of 27 December 2026 is
// version 1.5 without its two passages for a client in Australia (13.1 Privacy Act, 13.4
// server region), which came from order form 2026-020. For a client there, put them back
// in the special arrangements.

export type TermItem = { text?: string; bullets?: string[]; /** Not numbered. */ plain?: boolean; table?: { head: string[]; rows: string[][] } };
export type Article = { title: string; items: TermItem[] };
export type OrderTerms = { version: string; intro: string; terms: Article[]; sla: Article[] };
export type OrderLang = 'nl' | 'en';

const CONFIGURATOR: Record<OrderLang, OrderTerms> = {
  nl: { version: '1.6, 27 december 2026', intro: 'Voor de ontwikkeling, hosting en het onderhoud van 3D configuratoren.', ...nl },
  en: { version: '1.6, 27 December 2026', intro: 'For the development, hosting and maintenance of 3D configurators.', ...en },
};

/**
 * An ERP or other software is no configurator on a website: these articles say something
 * else, the rest only changes its words. Key: article.item, counted from 1. NOT read by a
 * lawyer yet: until then SOFTWARE_TERMS_APPROVED keeps it off production.
 */
export const SOFTWARE_TERMS_APPROVED = false;
const SOFTWARE_NL: Record<string, string> = {
  '3.1': 'SEMANU voert de opdracht uit als een goede vakman. Ze verbindt zich tot het resultaat dat bij de oplevering een werkende Toepassing klaarstaat met de functies uit Bijlage 2. Of dat resultaat bereikt is, blijkt uit de oplevering en aanvaarding (artikel 5). Voor al het overige, zoals de beschikbaarheid van hosting en diensten van derden, de termijnen en de juistheid van het Klantmateriaal, is het een inspanningsverbintenis.',
  '3.2': 'De Klant levert tijdig, volledig en correct het Klantmateriaal aan en duidt één contactpersoon aan die beslissingen kan nemen. Hij voorziet ook, waar nodig, de webadressen, de toegang en de technische informatie voor koppelingen met zijn software en voor het overzetten van gegevens. Bij laattijdige of onvolledige aanlevering schuift de planning evenredig op. Extra werk dat daaruit volgt, is Meerwerk.',
  '6.3': 'Het eigendom van de Broncode geeft de Klant geen recht om de Toepassing te verdelen. De Klant mag de Toepassing (als geheel of in delen) en de Software niet verkopen, verhuren, in licentie geven, verdelen of op een andere manier verhandelen of ter beschikking stellen van derden. Hij mag ze evenmin gebruiken om een gelijkaardige toepassing voor derden of een concurrerend product te maken.',
  '6.7': 'SEMANU mag in de Toepassing een discrete vermelding “Developed by SEMANU” met haar logo plaatsen. De Klant verwijdert, verbergt of wijzigt deze vermelding niet zonder schriftelijk akkoord van SEMANU.',
  '7.1': 'De Klant krijgt op de Software een kosteloos, eeuwigdurend, niet exclusief en niet overdraagbaar gebruiksrecht, alleen om zijn eigen Toepassing in zijn eigen onderneming te gebruiken, te hosten en te laten aanpassen. Dit gebruiksrecht gaat in zodra de implementatiekost volledig betaald is en blijft ook na het einde van de overeenkomst gelden.',
  '8.3': 'De Klant is verantwoordelijk voor zijn eigen toestellen, netwerk, internetverbinding en domeinnaam en voor het beheer van de toegangen van zijn gebruikers.',
  '8.4': 'De Toepassing werkt in de recente versies van de gangbare browsers op computer, tablet en smartphone, voor zover het gebruik dit toelaat.',
  '11.2': 'De Klant controleert de documenten, prijzen en berekeningen uit de Toepassing voor hij ze gebruikt of verstuurt.',
  '13.2': 'SEMANU verwerkt de persoonsgegevens die de Klant in de Toepassing invoert, zoals de identificatie- en contactgegevens van zijn klanten, leveranciers en medewerkers en, als die functie gekozen is, hun gewerkte uren. Dat gebeurt zolang de overeenkomst loopt en uitsluitend om de Toepassing te laten werken.',
  '13.7': 'Bij het einde van de overeenkomst bezorgt SEMANU op verzoek de Gegevens aan de Klant in een gangbaar formaat en verwijdert ze daarna binnen 30 dagen.',
  '13.8': 'De Klant zorgt voor een rechtsgrond voor de verwerking en informeert de betrokkenen.',
};
const DEFINITIONS_NL: Record<string, string> = {
  Configurator: 'Toepassing: de software die SEMANU voor de Klant bouwt, host en onderhoudt zoals beschreven in Bijlage 2, inclusief alle onderliggende software.',
  Software: 'Software: de technologie van SEMANU: de generieke modules, componenten, scripts, sjablonen en documentatie die SEMANU ook voor andere klanten gebruikt, ook als ze voor de Klant zijn aangepast.',
  Leads: 'Gegevens: de gegevens die de Klant, zijn medewerkers en zijn klanten in de Toepassing invoeren of verwerken.',
  Livegang: 'Livegang: de dag waarop de Klant de Toepassing voor het eerst in zijn dagelijkse werking gebruikt.',
};
/** Configurator only: the usage statistics of the visitors. */
const NOT_FOR_SOFTWARE = 'Gebruiksstatistiek van de Configurator';

const words = (s: string) =>
  s.replace(/verlies van Leads of gegevens/g, 'verlies van Gegevens').replace(/Leads/g, 'Gegevens').replace(/Configurator/g, 'Toepassing')
    .replace(/publiek in gebruik/g, 'in gebruik').replace(/ en aanvragen (weer )?toekomen/g, '').replace(/ en aanvragen komen toe/g, '');

function software(base: OrderTerms): OrderTerms {
  const item = (i: TermItem): TermItem => ({
    ...i,
    ...(i.text ? { text: words(i.text) } : {}),
    ...(i.bullets ? { bullets: i.bullets.map((b) => DEFINITIONS_NL[b.split(':')[0]] ?? words(b)) } : {}),
    ...(i.table ? { table: { head: i.table.head, rows: i.table.rows.map((r) => r.map(words)) } } : {}),
  });
  const terms = base.terms.filter((a) => a.title !== NOT_FOR_SOFTWARE).map((a, n) => ({
    title: words(a.title),
    items: a.items.map((i, m) => (SOFTWARE_NL[`${n + 1}.${m + 1}`] ? { text: SOFTWARE_NL[`${n + 1}.${m + 1}`] } : item(i))),
  }));
  const sla = base.sla.map((a) => ({
    title: a.title,
    items: a.items.map(item).map((i) => ({
      ...i,
      text: i.text?.replace('voor bezoekers', 'voor de gebruikers'),
      bullets: i.bullets?.map((b) => b.replace(/, behalve wanneer SEMANU de website ontwikkelt.*$/, ';')),
      table: i.table && { ...i.table, rows: i.table.rows.map((r) => r.map((c) => c.replace('De Toepassing is niet bereikbaar, laadt niet of bezoekers kunnen geen aanvraag versturen.', 'De Toepassing is niet bereikbaar of de Klant kan er niet mee werken.'))) },
    })),
  }));
  return { version: '1.6 software op maat, concept 27 december 2026', intro: 'Voor de ontwikkeling, hosting en het onderhoud van software op maat.', terms, sla };
}

/** Null: SEMANU has no text for this yet, Tom uploads the order form himself. */
export function orderTerms(kind: 'configurator' | 'erp' | 'custom', lang: string, production: boolean): OrderTerms | null {
  if (kind === 'configurator') return lang === 'nl' || lang === 'en' ? CONFIGURATOR[lang] : null;
  return lang === 'nl' && (SOFTWARE_TERMS_APPROVED || !production) ? software(CONFIGURATOR.nl) : null;
}
