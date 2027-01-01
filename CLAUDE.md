# CLAUDE.md

Werkinstructies voor Claude Code in deze repo (semanu.eu). Houd dit kort en up-to-date.

**Taal:**
- **Antwoord aan Tom in het Nederlands.**
- **Code in het Engels:** identifiers, commentaar, commitberichten en technische docs in de code.
- **UI-teksten** in vijf talen via `src/messages/{nl,en,de,fr,es}.json` en de getypte content in
  `src/content/` (één blok per taal). Alle vijf de berichtbestanden blijven in pariteit (zelfde sleutels).

## Wat dit is

De publieke website van **SEMANU** op **www.semanu.eu**: een rebrand van de vorige merksite (Zwitsers merk, zelfde eigenaar)
(zelfde diensten, zelfde huisstijl). Alleen een marketingsite: geen portaal, geen betalingen, geen
eigen database. Het contactformulier gaat server side naar de bestaande SEMANU-backend (Supabase, zie onder).

- **Merk:** woordmerk `semanu` in kleine letters (Instrument Sans 600) met de chevron; juridisch
  `SEMANU BV`. Componenten: `Brand`, `BrandText` (zet "semanu" in lopende tekst om naar het
  woordmerk, niet in "semanu.eu"), `BrandLogo`, `BrandBullet`. Logobron: gedeelde drive SEMANU (Google Drive), Huisstijl/Logo.
- **Bedrijf:** SEMANU BV, Kattendijkdok-Oostkaai 9, 2000 Antwerpen, België. Ondernemingsnummer
  0828.291.116, btw BE0828.291.116. Zaakvoerder Tom de Vree. hello@semanu.eu, +32 496 04 56 06
  (één bron: `src/lib/contact.ts`).
- **Diensten:** 3D-configuratoren en bedrijfssoftware (`/services/business-software`, incl. workflowautomatisering).
  Consultancy is sinds oktober 2026 geen dienst meer (`/services/consultancy` 301 naar `/services/business-software`).
  Oude dienst-URL's 301'en (lijst in `src/lib/legacy-redirects.mjs`, gebruikt door `next.config.mjs` en de middleware).
- **URL's (beslissing oktober 2026):** één Engelse slug per pagina, gelijk in alle talen (alleen het
  taalprefix verschilt): `/contact`, `/references`, `/about`, `/faq`, `/blog/<engelse-slug>`, `/privacy`,
  `/legal-notice`, `/services/3d-configurators`, `/services/business-software`. De losse
  configuratorpagina's (`/configurator/<type>`) zijn sinds oktober 2026 weg en 301'en naar `/services/3d-configurators`,
  waar de rij met democonfigurators staat (`#live-demo`). Oude Duitse slugs 301'en rechtstreeks naar het eindadres
  (`src/lib/legacy-redirects.mjs`); oude URL's zonder taalprefix bereiken het eindadres ook in één hop
  (`src/middleware.ts`). Nieuwe pagina's en blogs krijgen meteen een Engelse slug.
- **Geen algemene voorwaarden op de site (beslissing oktober 2026):** `/terms` en `/agb` 301'en naar
  `/legal-notice`. Toestemmingen in formulieren verwijzen enkel naar de privacyverklaring.
- **Blogs (oktober 2026):** `ai-first-digital-business` (vroeger `ai-native-digital-business`, 301), `getting-found-by-ai` en sinds 23 oktober tien artikels
  overgenomen van semanu.be (3d-configurator-cost, ai-budgets, ai-data-silos, ai-finance-automation, ai-vendor-exit, ai-roadmap,
  business-data-for-ai, erp-integration-mistakes, erp-total-cost-of-ownership, software-built-with-ai). semanu.eu is het origineel;
  de Belgische artikels (ERP-prijs België, tijdsregistratie 2027) zijn bewust niet overgenomen. De blogs over
  websites, SEO en het website-abonnement zijn weg en 301'en (ook hun oude Duitse slugs) naar `/blog`.
  Nieuwe blogs gaan over AI, bedrijfssoftware of 3D-configuratoren.
- **Breadcrumbs (beslissing oktober 2026):** geen zichtbaar kruimelpad op de site (klein, de navigatie volstaat).
  Wel `BreadcrumbList` JSON-LD op dieperliggende pagina's: dienstpagina's
  (Home → pagina), blogartikels (Home → Blog → artikel). Nooit een tussenstap naar een URL die redirect
  (`/services` bestaat niet).
- **AI-first, niet AI-native (beslissing oktober 2026):** in elke taal "AI-first" met koppelteken als
  bijvoeglijk naamwoord ("een AI-first bedrijf", "ein AI-first Unternehmen", "une entreprise AI-first",
  "una empresa AI-first"). Betekenis: AI bij elke stap voorop, de controle blijft bij mensen. Interne ids als
  `ai-native` (dienst-id, interessewaarde in het formulier) blijven ongewijzigd.
- **Democonfigurators:** de homepage en de 3D-dienstpagina tonen één doorlopende band demo's van rechts naar links (`DemoRow`, `useMarquee`, lijst en
  teksten in `src/content/demo.ts`). Elke demo opent in een eigen tabblad en verstuurt niets. Een nieuwe demo met productpagina krijgt
  daar één regel (`hidden: true` zolang de pagina niet goedgekeurd is). De kast draait op `/<taal>/demo/cabinets` (noindex).
- **Prijzen:** nergens bedragen op de site; overal "op aanvraag" (per taal). Valuta EUR, excl. btw.
- **Doelgroep (beslissing oktober 2026):** Europees en landneutraal ("KMU in Europa", "SMEs in Europe" waar een
  regio helpt, anders gewoon "KMU/SMEs/kmo's"). Locatie alleen waar ze hoort: bedrijfsgegevens (Antwerpen, België)
  in footer, contact, about, juridische pagina's en JSON-LD (`src/lib/seo/area-served.ts`). Geen landenpagina's
  en sinds oktober 2026 geen landingspagina's meer: `/3d-configurator` en `/sme-digitalisation` (en hun oude
  `*-schweiz`/Duitse slugs) 301'en rechtstreeks naar `/services/3d-configurators` en `/services/business-software`;
  Zwitserse blogs 301'en ook (zie `src/lib/legacy-redirects.mjs`). De workflowlandingspagina en de
  gratis websiteanalyse zijn weg (301 naar `/services/business-software` en `/contact`).

## Stack

Next.js 15 (App Router, TypeScript, `output: 'standalone'`) · next-intl (nl, en, de, fr, es;
`localePrefix: 'always'`, standaardtaal en) · Tailwind CSS v4 (tokens in `src/app/globals.css`
`@theme`, Marine + Mint: niet aanpassen) · zod · vitest.

Controle na wijzigingen: `npx tsc --noEmit`, `npm run lint` (fouten laten de CI op GitHub falen), `npm test`, pariteit van de vijf berichtbestanden.

## Huisregels voor teksten (elke taal)

- **Geen gedachtestreepjes** (— –). Geen koppeltekens in nieuwe samenstellingen waar de taal het toelaat.
- **Grammatica gaat voor:** verplichte koppeltekens en apostrofs blijven altijd staan: Franse elisie (n'/l'/d'/qu'/jusqu'),
  inversies (recommande-t-elle, pouvez-vous, est-ce que), vaste vormen (c'est-à-dire, peut-être, vous-même, e-mail),
  Duitse en Nederlandse samenstellingen met een afkorting of cijfer (3D-Konfigurator, CRM-systeem), Spaans ¿ en ¡ en
  Engelse samentrekkingen. Frans: een gewone spatie vóór ? ! : ;.
- **Geen komma voor een nevenschikkend voegwoord:** niet ", en/of/maar/met", ", und/oder/aber/mit",
  ", et/ou/mais/avec", ", and/or/but/with", ", y/o/pero/con". Herschrijf de zin.
- Duits in standaardspelling (ß), geen Zwitserse varianten (dus "Maß", "groß", "gemäß"; "Angebot", niet "Offerte";
  "MwSt.", niet "MWST").
- URL-slugs houden hun koppeltekens (SEO).
- Paginatitels (Tom, december 2026): geen achtervoegsel en nooit een puntje ("·"), ook niet in zichtbare tekst. De homepage
  begint met "SEMANU:". Blogs mogen een kortere `seoTitle` en een beschrijvende `coverAlt` in de frontmatter hebben.
- **SEO, geen kannibalisatie (Tom, december 2026):** elke pagina mikt op één eigen zoekvraag. Vóór je een blog of
  landingspagina toevoegt of een titel wijzigt: bepaal welke zoekvraag hij wint en draai
  `node scripts/seo-cannibalisation.mjs https://acc.semanu.eu`. `deploy.sh live` doet dat zelf en weigert bij een
  botsing. Rolverdeling: dienstpagina's winnen "X laten bouwen", landingspagina's per product winnen
  "configurator voor (product)", blogs de informatieve vragen ("wat kost", "hoe werkt"). Een product krijgt óf een
  landingspagina óf een blog "Een configurator voor (product)", nooit allebei.
- **Tijdlijnen volgen nooit de cursor (Tom, 30 december 2026):** een lijn met stappen loopt vanzelf, de muis verandert er niets aan.
- **Demo's op productpagina's openen altijd in een apart tabblad (Tom, 29 december 2026):** beeld met de knop "Probeer het zelf", nooit een iframe.
- **Productpagina's zijn nooit kopieën (Tom, 27 december 2026):** elke pagina onder `/services/3d-configurators/<product>` heeft
  een eigen demo, eigen titels, eigen vragen en eigen beelden. Nooit een bestaande pagina kopiëren en het product vervangen, ook
  geen vaste titels als "Offerte als pdf" hergebruiken. `src/content/configurators/uniqueness.ts` bewaakt dit in de tests (titels,
  vragen, beelden, hoogstens 15% dezelfde tekst) en het SEO-script weigert bij live gelijke H1's op de hele site en gelijke
  tussentitels op dienst- en productpagina's. Zonder eigen demo geen pagina.
- **Tempo en nuance (Tom, 30 december 2026):** Claude bepaalt wanneer een productpagina of blog live gaat: hoogstens één nieuwe pagina per week,
  een productpagina om de drie weken en pas als Google de vorige heeft opgenomen. Eerst nl en en, andere talen als er vertoningen zijn. Elke
  pagina heeft één eigen zoekvraag, invalshoek en demo. Lijken twee producten te veel op elkaar (terrassen en balkons), dan komt er één
  pagina. De livegang zelf blijft op "ja live website". Kalender: projectdocument `claude/to-do-tom.md`.
- **Interne links bij elke blog (Tom, 23 december 2026):** elke nieuwe blog linkt naar minstens één dienstpagina en één
  verwante blog en krijgt zelf een link vanuit minstens twee oudere blogs, telkens op een plaats waar het de lezer helpt en
  met een ankertekst die de bestemming beschrijft. Zet een link naar een geplande blog in een eigen alinea: die alinea blijft
  verborgen tot de publicatiedatum. `src/content/blogLinks.test.ts` bewaakt dit in elke taal.
- **Blogs op de pagina's (Tom, 30 december 2026):** bij elke nieuwe blog ga je na op welke pagina hij de lezer helpt en zet je hem in
  `src/content/readNext.ts` (of in `NO_PAGE` met de reden). "Lees ook" toont telkens twee kaarten met de coverfoto van de blog over de
  volle breedte van de kaart; zijn er meer dan twee, dan toont elke verversing de volgende twee. `readNext.test.ts` faalt bij een blog
  zonder plaats of zonder foto. Geplande blogs verschijnen vanzelf bij de eerste deploy op of na hun datum.
- **IndexNow:** de sleutel staat in `public/<sleutel>.txt` (publiek by design). `deploy.sh live` pingt na elke live
  deploy alle URL's uit de sitemap.

## Contactformulier → SEMANU leadsbord

`ContactForm.tsx` post naar `/api/leads`
(`src/app/api/leads/route.ts`). Die route valideert (`src/lib/validation.ts`), checkt honeypot,
een in-memory limiet (5 per IP per uur) en Turnstile (optioneel), en stuurt door naar de edge
function **`submit-contact`** van de SEMANU-backend (`src/lib/semanu-leads.ts`):

- prod `https://bjpcgqejprkdqqohhere.supabase.co/functions/v1/submit-contact` (`SITE_ENV=production`)
- staging `https://kiiyvctcfvfrivpjsfjo.supabase.co/...` (elke andere `SITE_ENV`)
- sleutel: `SEMANU_SUPABASE_ANON_KEY` (publieke anon key, enkel via env).

Bezoekers-IP: Caddy zet `X-Real-IP` (`src/lib/security/client-ip.ts` leest enkel die header); de
route stuurt het als `X-Visitor-IP` mee met `X-Forward-Secret` (env `SEMANU_EU_FORWARD_SECRET`,
server side, gelijk aan de Supabase-secret). Met een geldig geheim rekent submit-contact zijn limiet
per bezoeker, zet bron `contact_form_semanu_eu` en geeft bij een limiet 429; `/api/leads` geeft dan
ook 429 en het formulier toont `errRateLimit`. Node luistert op localhost (zie `deploy/`).

`submit-contact` doet spamscore, rate limit, MX-check, dubbels en `create_lead` (bedrijf + persoon +
kaart in "Nieuw") en mailt hello@. Dienstkeuze → topic: 3D → `configurator`, bedrijfssoftware →
`custom`, workflow → `ai`, rest (bv. alleen "nog niet zeker") → consultancy (enkel nog als backendwaarde op
het bord; het formulier biedt consultancy niet meer aan). Telefoon en herkomst (pagina, taal, referrer) gaan
als staartregel mee in het bericht. De bron van de function staat in de repo semanu-ops
(`~/SEMANU/semanu-ops/supabase/functions/submit-contact`); **die repo niet vanuit hier wijzigen.**

## Hosting en deploy

Hetzner, server 2.31.50.26, één server met twee omgevingen: live (www.semanu.eu, Node op poort
3000, `semanu-eu-live`) en staging (acc.semanu.eu, poort 3001, zonder wachtwoord, wel noindex,
`semanu-eu-acc`). Caddy ervoor. Alles in `deploy/`; stappen voor Tom in
[deploy/README-DEPLOY.md](deploy/README-DEPLOY.md).

- `./deploy/deploy.sh acc`, dan `./deploy/deploy.sh live` (vraagt "ja"); `rollback acc|live`.
- Het script bouwt de **gecommitte** code (git archive, dus zonder `.env.local`) per omgeving met
  `deploy/build-{acc,live}.env` (alleen publieke waarden). Geheimen staan op de server in
  `/etc/semanu-eu/{live,acc}.env`.
- `SITE_ENV` bepaalt index/noindex, robots.txt en het Supabase-project. Alles wat niet
  `production` is, is noindex.
- DNS bij Combell: enkel A/AAAA voor semanu.eu, www en acc. Nooit MX of nameservers.
- Canonical host: `https://www.semanu.eu` (apex stuurt door naar www).

## Wat er bij de rebrand uit ging (oktober 2026)

Portaal (`/app`), Stripe en facturatie, de lokale Supabase-tabellen en migraties, Resend-mails,
cron/outbox, website-rapporten met AI, de Google-marketing-API's, Playwright-e2e, prijspagina's,
de voorbeeldrapporten van het vorige merk en ongebruikte componenten. Twijfelgevallen staan in `_archive/`
(configurator-engine, Claude-outputs; het materiaal van het vorige merk is op 1 januari 2027 verwijderd). `_archive/` hoort
niet bij de site.

## Niet doen

- Geen oude merknaam, CHF, Zwitserse btw/wet of Zwitserse doelgroep terugbrengen.
- Geen geheimen committen; `.env.local` nooit openen of kopiëren.
- `globals.css` `@theme` (huisstijl) niet wijzigen zonder vraag van Tom.
