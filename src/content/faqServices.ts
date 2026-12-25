// FAQ page content (/faq), one block per locale, grouped by topic:
//   1. 3D configurators    -> reuses the FAQ of /services/3d-configurators (serviceDetail.ts)
//   2. Business software   -> reuses the FAQ of /services/business-software (aiNativeFaq.ts)
//                             plus two workflow automation questions (serviceDetail.ts)
//   3. Working with semanu -> general questions, only with facts already stated on the site
//                             (contact page, about page, llms.txt, service FAQs)
// Reusing the service FAQs keeps the answers in one place; edit them there.
//
// House style in every language: no em/en dashes, no comma before a coordinating
// conjunction, standard German spelling (ß), no amounts (the calculators show those).
// All five locales keep the same groups in the same order with the same counts.

import { AI_NATIVE_FAQ } from './aiNativeFaq';
import { getServiceDetail } from './serviceDetail';

export type FaqLocale = 'de' | 'fr' | 'en' | 'es' | 'nl';

export type FaqQA = { q: string; a: string };

export type FaqService = {
  id: string;
  /** oklch accent string used for the dot next to the group heading. */
  accent: string;
  name: string;
  faqs: FaqQA[];
};

export type FaqUi = {
  brandTag: string;
  heroH1a: string;
  heroH1b: string;
  heroSub: string;
  askMore: string;
  ctaStart: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchClear: string;
};

export const FAQ_UI: Record<FaqLocale, FaqUi> = {
  nl: {
    brandTag: 'FAQ',
    heroH1a: 'Twee diensten.',
    heroH1b: 'Alle antwoorden.',
    heroSub:
      'Vragen over 3D-configuratoren, bedrijfssoftware op maat en samenwerken met semanu, op één pagina. Zoek meteen of blader per thema.',
    askMore: 'Nog een vraag? Schrijf ons',
    ctaStart: 'Nu starten',
    searchPlaceholder: 'Zoek in de vragen…',
    searchEmpty: 'Geen resultaten voor',
    searchClear: 'Zoekopdracht wissen',
  },
  en: {
    brandTag: 'FAQ',
    heroH1a: 'Two services.',
    heroH1b: 'Every answer.',
    heroSub:
      'Questions about 3D configurators, custom business software and working with semanu, on one page. Search right away or browse by topic.',
    askMore: 'Another question? Get in touch',
    ctaStart: 'Get started',
    searchPlaceholder: 'Search the questions…',
    searchEmpty: 'No results for',
    searchClear: 'Clear search',
  },
  de: {
    brandTag: 'FAQ',
    heroH1a: 'Zwei Leistungen.',
    heroH1b: 'Alle Antworten.',
    heroSub:
      'Fragen zu 3D-Konfiguratoren, maßgeschneiderter Unternehmenssoftware und zur Zusammenarbeit mit semanu auf einer Seite. Suchen Sie direkt oder blättern Sie nach Thema.',
    askMore: 'Noch eine Frage? Schreiben Sie uns',
    ctaStart: 'Jetzt starten',
    searchPlaceholder: 'Fragen durchsuchen…',
    searchEmpty: 'Keine Treffer für',
    searchClear: 'Suche zurücksetzen',
  },
  fr: {
    brandTag: 'FAQ',
    heroH1a: 'Deux services.',
    heroH1b: 'Toutes les réponses.',
    heroSub:
      'Les questions sur les configurateurs 3D, les logiciels d’entreprise sur mesure et la collaboration avec semanu, sur une seule page. Cherchez directement ou parcourez par thème.',
    askMore: 'Une autre question ? On vous répond',
    ctaStart: 'Commencer',
    searchPlaceholder: 'Rechercher dans les questions…',
    searchEmpty: 'Aucun résultat pour',
    searchClear: 'Réinitialiser la recherche',
  },
  es: {
    brandTag: 'FAQ',
    heroH1a: 'Dos servicios.',
    heroH1b: 'Todas las respuestas.',
    heroSub:
      'Preguntas sobre configuradores 3D, software empresarial a medida y cómo es trabajar con semanu, en una sola página. Busque directamente o explore por tema.',
    askMore: '¿Otra pregunta? Escríbanos',
    ctaStart: 'Empezar ahora',
    searchPlaceholder: 'Buscar en las preguntas…',
    searchEmpty: 'Sin resultados para',
    searchClear: 'Borrar búsqueda',
  },
};

const GROUP_NAMES: Record<FaqLocale, { configurators: string; software: string; working: string }> = {
  nl: { configurators: '3D-configuratoren', software: 'Bedrijfssoftware', working: 'Samenwerken met semanu' },
  en: { configurators: '3D configurators', software: 'Business software', working: 'Working with semanu' },
  de: { configurators: '3D-Konfiguratoren', software: 'Unternehmenssoftware', working: 'Zusammenarbeit mit semanu' },
  fr: { configurators: 'Configurateurs 3D', software: 'Logiciel d’entreprise', working: 'Travailler avec semanu' },
  es: { configurators: 'Configuradores 3D', software: 'Software empresarial', working: 'Trabajar con semanu' },
};

// General questions about working with semanu. Every fact here is already stated
// elsewhere on the site: reply within one working day and no obligation (contact
// page), written quote excl. VAT, indicative price of a configurator online
// (its calculator), direct contact with the founder (about page), source code plus usage right
// with only the engine staying at semanu (business software FAQ), one-off implementation, then self-hosting or a monthly
// fee for SLA, hosting and maintenance (3D configurator and business software FAQ), EU hosting at Hetzner in Germany or Finland,
// five languages and ongoing support (llms.txt, contact page, service process steps).
const WORKING_WITH_US: Record<FaqLocale, FaqQA[]> = {
  nl: [
    {
      q: 'Hoe start een project met semanu?',
      a: 'U neemt contact op via het contactformulier, per e-mail of telefonisch. Meestal krijgt u binnen één werkdag een persoonlijk antwoord, vrijblijvend. In een eerste gesprek brengen we uw noden in kaart. Daarna ontvangt u een schriftelijke offerte.',
    },
    {
      q: 'Wat kost een project?',
      a: 'Voor een 3D-configurator berekent u de richtprijs zelf op onze website. Voor andere bedrijfssoftware krijgt u een prijs na een eerste gesprek. U betaalt een eenmalig bedrag. Daarna kiest u: zelf hosten zonder maandbedrag of ons laten zorgen voor hosting, SLA en onderhoud. Elk project krijgt een schriftelijke offerte op basis van de scope die we samen afbakenen. Alle bedragen zijn exclusief btw.',
    },
    {
      q: 'Met wie werk ik samen?',
      a: 'semanu wordt geleid door oprichter Tom de Vree en is gevestigd in Antwerpen. U praat rechtstreeks met de mensen die uw oplossing bouwen en onderhouden, niet met een anoniem ticketsysteem. We werken met kmo’s en fabrikanten in heel Europa.',
    },
    {
      q: 'Wat mag ik met de broncode doen?',
      a: 'U wordt eigenaar van de software die wij op maat voor u bouwen en u krijgt de volledige broncode. U mag ze laten hosten, onderhouden en aanpassen, ook door een andere ontwikkelaar. De algemene bouwstenen die wij in meerdere projecten gebruiken, zoals onze engine, blijven van semanu. U mag ze in uw software onbeperkt blijven gebruiken en aanpassen maar niet als apart product verkopen of verspreiden.',
    },
    {
      q: 'Waar worden de oplossingen gehost?',
      a: 'Dat kiest u zelf, want u bent eigenaar van de software. Host u bij ons, dan draait alles in de EU, op servers van Hetzner in Duitsland of Finland. Uw gegevens blijven zo binnen Europa.',
    },
    {
      q: 'Zorgen jullie ook voor onderhoud en ondersteuning na de lancering?',
      a: 'Ja, als u dat wilt. semanu verzorgt ontwerp en bouw en blijft daarna uw servicepartner voor hosting, onderhoud en uitbreiding. Software houden we veilig, actueel en aanpasbaar. Bij een 3D-configurator houden we varianten en prijzen actueel wanneer uw aanbod wijzigt.',
    },
    {
      q: 'In welke talen kunnen we samenwerken?',
      a: 'U kunt ons aanspreken in het Nederlands, Engels, Duits, Frans of Spaans.',
    },
  ],
  en: [
    {
      q: 'How does a project with semanu start?',
      a: 'You get in touch through the contact form, by email or by phone. You usually get a personal reply within one working day, without obligation. In a first conversation we map out your needs. After that you receive a written quote.',
    },
    {
      q: 'What does a project cost?',
      a: 'For a 3D configurator you calculate the indicative price yourself on our website. For other business software you get a price after a first conversation. You pay a one-off amount. Then you choose: host it yourself without a monthly fee or let us take care of hosting, SLA and maintenance. Every project gets a written quote based on the scope we define together. All amounts exclude VAT.',
    },
    {
      q: 'Who will I be working with?',
      a: 'semanu is led by founder Tom de Vree and is based in Antwerp. You talk directly to the people who build and maintain your solution, not to an anonymous ticket system. We work with SMEs and manufacturers across Europe.',
    },
    {
      q: 'What may I do with the source code?',
      a: 'You become the owner of the software we build for you and you receive the full source code. You may have it hosted, maintained and modified, also by another developer. The general building blocks we use across projects, such as our engine, stay with semanu. You may keep using and modifying them in your software without limit but not sell or distribute them as a separate product.',
    },
    {
      q: 'Where are the solutions hosted?',
      a: 'That is your choice, because you own the software. If you host with us, everything runs in the EU, on Hetzner servers in Germany or Finland. That way your data stays within Europe.',
    },
    {
      q: 'Do you also take care of maintenance and support after launch?',
      a: 'Yes, if you want us to. semanu handles design and build and then stays on as your service partner for hosting, maintenance and new features. We keep software secure, up to date and adaptable. For a 3D configurator we keep variants and prices current when your range changes.',
    },
    {
      q: 'In which languages can we work together?',
      a: 'You can talk to us in Dutch, English, German, French or Spanish.',
    },
  ],
  de: [
    {
      q: 'Wie beginnt ein Projekt mit semanu?',
      a: 'Sie nehmen über das Kontaktformular, per E-Mail oder telefonisch Kontakt auf. In der Regel erhalten Sie innerhalb eines Werktags eine persönliche Antwort, unverbindlich. In einem ersten Gespräch klären wir Ihre Anforderungen. Danach erhalten Sie ein schriftliches Angebot.',
    },
    {
      q: 'Was kostet ein Projekt?',
      a: 'Für einen 3D-Konfigurator berechnen Sie den Richtpreis selbst auf unserer Website. Für andere Unternehmenssoftware erhalten Sie nach einem ersten Gespräch einen Preis. Sie zahlen einen einmaligen Betrag. Danach wählen Sie: selbst hosten ohne Monatsbetrag oder uns Hosting, SLA und Wartung überlassen. Jedes Projekt erhält ein schriftliches Angebot auf Basis des Umfangs, den wir gemeinsam festlegen. Alle Beträge verstehen sich zuzüglich MwSt.',
    },
    {
      q: 'Mit wem arbeite ich zusammen?',
      a: 'semanu wird von Gründer Tom de Vree geführt und hat seinen Sitz in Antwerpen. Sie sprechen direkt mit den Menschen, die Ihre Lösung entwickeln und betreuen, nicht mit einem anonymen Ticketsystem. Wir arbeiten mit KMU und Herstellern in ganz Europa.',
    },
    {
      q: 'Was darf ich mit dem Quellcode tun?',
      a: 'Sie werden Eigentümer der Software, die wir nach Maß für Sie bauen und Sie erhalten den vollständigen Quellcode. Sie dürfen sie hosten, warten und anpassen lassen, auch durch einen anderen Entwickler. Die allgemeinen Bausteine, die wir in mehreren Projekten einsetzen, etwa unsere Engine, bleiben bei semanu. In Ihrer Software dürfen Sie diese unbegrenzt weiter nutzen und anpassen aber nicht als eigenes Produkt verkaufen oder verbreiten.',
    },
    {
      q: 'Wo werden die Lösungen gehostet?',
      a: 'Das entscheiden Sie selbst, denn die Software gehört Ihnen. Hosten Sie bei uns, läuft alles in der EU, auf Servern von Hetzner in Deutschland oder Finnland. So bleiben Ihre Daten in Europa.',
    },
    {
      q: 'Übernehmen Sie auch Wartung und Support nach dem Start?',
      a: 'Ja, wenn Sie das möchten. semanu übernimmt Design und Entwicklung und bleibt danach Ihr Servicepartner für Hosting, Wartung und Ausbau. Software halten wir sicher, aktuell und anpassbar. Bei einem 3D-Konfigurator halten wir Varianten und Preise aktuell, wenn sich Ihr Sortiment ändert.',
    },
    {
      q: 'In welchen Sprachen können wir zusammenarbeiten?',
      a: 'Sie können uns auf Niederländisch, Englisch, Deutsch, Französisch oder Spanisch ansprechen.',
    },
  ],
  fr: [
    {
      q: 'Comment démarre un projet avec semanu ?',
      a: 'Vous prenez contact via le formulaire, par e-mail ou par téléphone. Vous recevez en général une réponse personnelle dans un délai d’un jour ouvrable, sans engagement. Lors d’un premier entretien, nous clarifions vos besoins. Vous recevez ensuite un devis écrit.',
    },
    {
      q: 'Combien coûte un projet ?',
      a: 'Pour un configurateur 3D, vous calculez vous-même le prix indicatif sur notre site. Pour les autres logiciels d’entreprise, vous recevez un prix après un premier entretien. Vous payez un montant unique. Ensuite, vous choisissez : héberger vous-même sans montant mensuel ou nous confier l’hébergement, le SLA et la maintenance. Chaque projet fait l’objet d’un devis écrit basé sur le périmètre que nous définissons ensemble. Tous les montants sont hors TVA.',
    },
    {
      q: 'Avec qui vais-je travailler ?',
      a: 'semanu est dirigé par son fondateur Tom de Vree et est basé à Anvers. Vous parlez directement aux personnes qui construisent et entretiennent votre solution, pas à un système de tickets anonyme. Nous travaillons avec des PME et des fabricants dans toute l’Europe.',
    },
    {
      q: 'Que puis-je faire du code source ?',
      a: 'Vous devenez propriétaire du logiciel que nous développons sur mesure pour vous et vous recevez le code source complet. Vous pouvez le faire héberger, maintenir et modifier, y compris par un autre développeur. Les composants généraux que nous utilisons dans plusieurs projets, comme notre moteur, restent chez semanu. Vous pouvez continuer à les utiliser et à les modifier sans limite dans votre logiciel mais pas les vendre ni les distribuer comme un produit séparé.',
    },
    {
      q: 'Où les solutions sont-elles hébergées ?',
      a: 'C’est vous qui choisissez, puisque le logiciel vous appartient. Si vous hébergez chez nous, tout tourne dans l’UE, sur des serveurs Hetzner en Allemagne ou en Finlande. Vos données restent ainsi en Europe.',
    },
    {
      q: 'Assurez-vous aussi la maintenance et le support après le lancement ?',
      a: 'Oui, si vous le souhaitez. semanu prend en charge le design et le développement puis reste votre partenaire de service pour l’hébergement, la maintenance et les évolutions. Nous gardons les logiciels sûrs, à jour et adaptables. Pour un configurateur 3D, nous tenons les variantes et les prix à jour quand votre offre change.',
    },
    {
      q: 'Dans quelles langues pouvons-nous travailler ensemble ?',
      a: 'Vous pouvez nous contacter en néerlandais, anglais, allemand, français ou espagnol.',
    },
  ],
  es: [
    {
      q: '¿Cómo empieza un proyecto con semanu?',
      a: 'Usted se pone en contacto a través del formulario, por correo electrónico o por teléfono. Normalmente recibe una respuesta personal en un día laborable, sin compromiso. En una primera conversación aclaramos sus necesidades. Después recibe un presupuesto por escrito.',
    },
    {
      q: '¿Cuánto cuesta un proyecto?',
      a: 'Para un configurador 3D usted mismo calcula el precio orientativo en nuestra web. Para otro software empresarial recibe un precio tras una primera conversación. Paga un importe único. Después elige: alojarlo usted mismo sin cuota mensual o dejar en nuestras manos el alojamiento, el SLA y el mantenimiento. Cada proyecto recibe un presupuesto por escrito según el alcance que definimos juntos. Todos los importes son sin IVA.',
    },
    {
      q: '¿Con quién voy a trabajar?',
      a: 'semanu está dirigida por su fundador Tom de Vree y tiene su sede en Amberes. Usted habla directamente con las personas que desarrollan y mantienen su solución, no con un sistema de tickets anónimo. Trabajamos con pymes y fabricantes de toda Europa.',
    },
    {
      q: '¿Qué puedo hacer con el código fuente?',
      a: 'Usted pasa a ser propietario del software que desarrollamos a medida para usted y recibe el código fuente completo. Puede encargar su alojamiento, mantenimiento y adaptación, también a otro desarrollador. Los componentes generales que usamos en varios proyectos, como nuestro motor, siguen siendo de semanu. Puede seguir usándolos y adaptándolos sin límite en su software pero no venderlos ni distribuirlos como producto aparte.',
    },
    {
      q: '¿Dónde se alojan las soluciones?',
      a: 'Lo decide usted, porque el software es suyo. Si lo aloja con nosotros, todo funciona en la UE, en servidores de Hetzner en Alemania o Finlandia. Así sus datos se quedan en Europa.',
    },
    {
      q: '¿También se encargan del mantenimiento y el soporte tras el lanzamiento?',
      a: 'Sí, si lo desea. semanu se ocupa del diseño y el desarrollo y después sigue siendo su socio de servicio para el alojamiento, el mantenimiento y las ampliaciones. Mantenemos el software seguro, actualizado y adaptable. En un configurador 3D mantenemos al día las variantes y los precios cuando cambia su oferta.',
    },
    {
      q: '¿En qué idiomas podemos trabajar juntos?',
      a: 'Puede dirigirse a nosotros en neerlandés, inglés, alemán, francés o español.',
    },
  ],
};

// Workflow automation is part of business software; two of its questions add to the
// business software FAQ without repeating it (0: what is it, 3: when is AI needed).
const WORKFLOW_QUESTIONS = [0, 3];

function buildFaq(loc: FaqLocale): FaqService[] {
  const names = GROUP_NAMES[loc];
  const configurator = getServiceDetail(loc, '3d-configurators');
  const workflow = getServiceDetail(loc, 'marketing-automation');
  return [
    {
      id: '3d-configurators',
      accent: 'oklch(0.85 0.10 178)',
      name: names.configurators,
      faqs: configurator?.faq ?? [],
    },
    {
      id: 'business-software',
      accent: 'oklch(0.84 0.10 212)',
      name: names.software,
      faqs: [
        ...AI_NATIVE_FAQ[loc].items,
        ...WORKFLOW_QUESTIONS.map((i) => workflow?.faq[i]).filter((f): f is FaqQA => Boolean(f)),
      ],
    },
    {
      id: 'working-with-semanu',
      accent: 'oklch(0.84 0.09 258)',
      name: names.working,
      faqs: WORKING_WITH_US[loc],
    },
  ];
}

export const FAQ_SERVICES: Record<FaqLocale, FaqService[]> = {
  nl: buildFaq('nl'),
  en: buildFaq('en'),
  de: buildFaq('de'),
  fr: buildFaq('fr'),
  es: buildFaq('es'),
};
