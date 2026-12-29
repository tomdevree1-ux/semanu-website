---
title: "Zelf bouwen met AI of uitbesteden?"
description: "Moet je bedrijfssoftware zelf bouwen met AI of uitbesteden? Een literatuurstudie van 21 bronnen over snelheid, veiligheid, onderhoud en make or buy."
date: "2027-01-02"
updated: "2027-01-02"
author: "Tom de Vree"
authorImage: "/team/tom.png"
cover: "/blog/build-or-outsource-software-ai-cover.jpg"
coverAlt: "Standbeeld van De Denker van Rodin in een tuin, met de hand onder de kin"
articleType: "ScholarlyArticle"
citations:
  - "https://arxiv.org/abs/2507.09089"
  - "https://doi.org/10.1287/mnsc.2025.00535"
  - "https://www.nber.org/papers/w35275"
  - "https://dora.dev/research/2024/dora-report/"
  - "https://arxiv.org/abs/2410.12944"
  - "https://arxiv.org/abs/2302.06590"
  - "https://doi.org/10.1007/s10664-026-10889-1"
  - "https://arxiv.org/abs/2512.14012"
  - "https://doi.org/10.1145/3610721"
  - "https://doi.org/10.1145/3576915.3623157"
  - "https://arxiv.org/abs/2601.20245"
  - "https://arxiv.org/abs/2603.25146"
  - "https://arxiv.org/abs/2507.03156"
  - "https://arxiv.org/abs/2503.06195"
  - "https://arxiv.org/abs/2611.21632"
  - "https://doi.org/10.1007/978-3-031-20706-8_17"
  - "https://doi.org/10.1145/3786583.3786866"
  - "https://doi.org/10.1057/jit.2010.21"
  - "https://doi.org/10.24251/HICSS.2017.632"
  - "https://doi.org/10.4018/joeuc.1998040102"
---

Wij bekeken of het loont om anno 2027 je bedrijfssoftware zelf te bouwen met AI of te laten bouwen. We baseerden ons hiervoor op 21 verschillende bronnen: gerandomiseerde experimenten, systematische reviews en twintig jaar onderzoek naar IT uitbesteding. Dit zijn onze eerlijke bevindingen.

<p class="blog-tldr"><strong>Kort gezegd:</strong> AI tools maken het schrijven van code goedkoper maar niet het specificeren, controleren, beveiligen en onderhouden ervan. Juist die taken bepalen of zelf bouwen loont. Voor eenvoudige oplossingen is zelf bouwen met AI verdedigbaar. Voor bedrijfskritieke software met klantdata, koppelingen en een lange levensduur wijst het bewijs naar een partner of naar een hybride model waarin jij eigenaar blijft van de code en een partner de kwaliteit, beveiliging en het onderhoud verzorgt.</p>

## De kern in vijf punten

1. **Snelheidswinst is echt maar sterk afhankelijk van de context.**<br>Gerandomiseerde veldexperimenten bij 4.867 softwareontwikkelaars vinden 26% meer afgewerkte taken met AI. Een gerandomiseerde studie met ervaren ontwikkelaars in bestaande applicaties vindt daarentegen 19% vertraging met tools van begin 2025. Het vervolg uit 2026 wijst voorzichtig op versnelling.
2. **Meer code betekent niet meer werkende software.**<br>Bij meer dan 500.000 ontwikkelaars steeg de hoeveelheid code met tot 240% maar het aantal echte releases slechts met 30%. Review, testen en vrijgeven blijven het knelpunt.
3. **Veiligheid vraagt expertise.**<br>In een test uit 2021 met beveiligingsgevoelige taken bevatte ongeveer 40% van de AI code een kwetsbaarheid. Wie met AI werkt, schrijft vaker onveilige code en denkt tegelijk vaker dat de code veilig is.
4. **Begrip daalt wanneer AI het denkwerk overneemt.**<br>Wie code laat genereren zonder ze te begrijpen, scoort duidelijk lager op begrip en debuggen.
5. **Uitbesteden slaagt of faalt op de capaciteiten van de klant zelf.**<br>Twintig jaar onderzoek naar IT uitbesteding toont dat goede uitkomsten afhangen van leveranciersbeheer, contractbeheer, communicatie en vertrouwen. Kritieke en sterk verweven systemen worden vaker intern gehouden.

Er bestaat echter nog geen studie die deze keuze rechtstreeks bij kmo's meet. Onze conclusie is dus een synthese van aangrenzend onderzoek.

## Onderzoeksvraag en afbakening

**Onderzoeksvraag:** moeten bedrijven hun software zelf bouwen met AI tools of laten ze dat beter over aan een gespecialiseerde partner?

De vraag valt uiteen in vijf deelvragen, die elk een eigen stroom onderzoek hebben:

- Hoeveel sneller bouwt men software met AI tools?
- Wat gebeurt er met de kwaliteit, de veiligheid en het onderhoud?
- Begrijpen mensen de code nog die ze met AI maken?
- Wat zegt het onderzoek naar make or buy en IT uitbesteding over wanneer uitbesteden werkt?
- Wat weten we over software die gebouwd wordt door mensen die geen ontwikkelaar zijn?

**Afbakening:** de studie gaat over bedrijfssoftware op maat (portalen, configuratoren, interne tools, koppelingen), niet over standaardpakketten. AI tools zijn codeerassistenten, AI code editors en agenten die zelfstandig code schrijven. Het vertrekpunt is een kmo zonder eigen ontwikkelteam.

## Methode en kwaliteitscriteria

Wij zochten breed in wetenschappelijke databanken en preprintservers (ACM, IEEE, Springer, Elsevier, INFORMS, arXiv, NBER) en in vakliteratuur. Een studie telt alleen mee als ze aan minstens één van deze criteria voldoet:

- **Gerandomiseerd experiment (RCT)** met een controlegroep en objectieve uitkomsten.
- **Peer reviewed** publicatie in een erkend tijdschrift of op een erkende conferentie.
- **Systematische review** met een expliciete zoek- en selectiemethode.
- **Grootschalige observationele studie** met een transparante methode, ook als ze nog niet peer reviewed is (expliciet zo gemarkeerd).

Rapporten van leveranciers van AI tools of codeanalyse, blogs en enquêtes vallen af als de methode niet openbaar is. Studies waar een leverancier aan meewerkte, tellen enkel mee met een openbare methode. De tabel vermeldt dan de naam van de leverancier.

| Bron | Type | Omvang | Bewijsniveau |
|---|---|---|---|
| Cui et al. 2026 (met Microsoft), Management Science | 3 veld RCT's | 4.867 ontwikkelaars | Hoog |
| Becker et al. 2025 (METR) | RCT | 16 ervaren ontwikkelaars, 246 taken | Hoog, kleine steekproef |
| Peng et al. 2023 (GitHub en Microsoft) | RCT in labo | 95 ontwikkelaars | Hoog, één kunstmatige taak |
| Paradis et al. 2024 (Google) | RCT | 96 engineers | Hoog, preprint |
| Borg et al. 2026, Empirical Software Engineering | Gepreregistreerd experiment | 151 deelnemers | Hoog |
| Shen en Tamkin 2026 (Anthropic) | RCT | 52 engineers | Hoog, preprint |
| Perry et al. 2023, ACM CCS | Gebruikersstudie | 47 deelnemers | Hoog |
| Pearce et al. 2022, IEEE S&P (CACM 2025) | Systematische codeanalyse | 1.689 programma's | Hoog |
| Demirer, Musolff en Yang 2026, NBER | Observationeel | ±500.000 ontwikkelaars | Middel, niet peer reviewed |
| DORA 2024 (Google) | Enquête met statistisch model | ±3.000 respondenten | Middel |
| Wittig, Mailach en Siegmund 2026 | Systematische review | 45 studies | Hoog |
| Mohamed, Assi en Guizani 2026, ACM TOSEM | Systematische review | 37 studies | Hoog |
| Sergeyuk et al. 2026 | Systematische review | 90 studies | Hoog |
| Geruslu en Aliyeva 2026 | Systematische review | 24 studies | Middel, preprint |
| Lacity, Yan en Khan 2017, HICSS | Systematische review | 1.170 bevindingen | Hoog |
| Fawzy, Tahir en Blincoe 2026 | Review van grijze literatuur | 101 bronnen | Laag tot middel |

## Productiviteit van AI codeertools

AI tools versnellen afgebakende programmeertaken met ruwweg 20 tot 55%, maar bij ervaren ontwikkelaars in grote bestaande codebases kan het effect omslaan in vertraging. De context bepaalt meer dan de tool.

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 315" role="img" aria-labelledby="bo-g1t bo-g1d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g1t">Sneller met AI? Het hangt af van de context</title><desc id="bo-g1d">Peng 2023: 56% sneller. Cui 2026: 26% meer afgewerkte taken. Paradis 2024: ongeveer 21% sneller. Shen en Tamkin 2026: geen significant verschil. Becker 2025 (METR): 19% trager met tools van begin 2025, terwijl de ontwikkelaars dachten 20% sneller te zijn.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Sneller met AI? Het hangt af van de context</text><text x="0" y="38" font-size="12" fill="#5B667C">Effect op het tempo per studie, in procent</text><g stroke="#E3E8F0" stroke-width="1"><line x1="260" y1="56" x2="260" y2="290"/><line x1="420" y1="56" x2="420" y2="290"/><line x1="500" y1="56" x2="500" y2="290"/><line x1="580" y1="56" x2="580" y2="290"/></g><line x1="340" y1="56" x2="340" y2="290" stroke="#16233D" stroke-width="1.5"/><g font-size="11" fill="#8A94A8" text-anchor="middle"><text x="260" y="306">−20%</text><text x="340" y="306">0</text><text x="420" y="306">+20%</text><text x="500" y="306">+40%</text><text x="580" y="306">+60%</text></g><g font-size="12.5" fill="#16233D"><text x="0" y="80" font-weight="600">Labotaak, 95 ontwikkelaars</text><text x="0" y="96" font-size="11" fill="#8A94A8">Peng et al. 2023</text><text x="0" y="126" font-weight="600">Veldexperimenten, 4.867 ontwikkelaars</text><text x="0" y="142" font-size="11" fill="#8A94A8">Cui et al. 2026, meer afgewerkte taken</text><text x="0" y="172" font-weight="600">Google, 96 engineers</text><text x="0" y="188" font-size="11" fill="#8A94A8">Paradis et al. 2024</text><text x="0" y="218" font-weight="600">Junior engineers, nieuwe bibliotheek</text><text x="0" y="234" font-size="11" fill="#8A94A8">Shen en Tamkin 2026</text><text x="0" y="264" font-weight="600">Ervaren ontwikkelaars, eigen codebase</text><text x="0" y="280" font-size="11" fill="#8A94A8">Becker et al. 2025 (METR), tools begin 2025</text><rect x="340" y="70" width="224" height="22" fill="#0A7359"/><text x="570" y="86" font-weight="700" fill="#0A7359">+56%</text><rect x="340" y="116" width="104" height="22" fill="#0A7359"/><text x="450" y="132" font-weight="700" fill="#0A7359">+26%</text><rect x="340" y="162" width="84" height="22" fill="#0A7359" opacity=".55"/><text x="430" y="178" font-weight="700" fill="#0A7359">+21%</text><circle cx="340" cy="219" r="5" fill="#fff" stroke="#16233D" stroke-width="1.5"/><text x="352" y="224" fill="#5B667C">niet significant</text><rect x="264" y="254" width="76" height="22" fill="#16233D"/><text x="270" y="270" font-weight="700" fill="#FFFFFF">−19%</text><line x1="420" y1="250" x2="420" y2="280" stroke="#16233D" stroke-width="1.5" stroke-dasharray="3 3"/><text x="427" y="270" font-size="11.5" fill="#16233D">dachten zelf +20%</text></g></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">De studies meten niet allemaal hetzelfde (tijd per taak of aantal afgewerkte taken), dus vergelijk vooral de richting. De lichtere balk heeft een ruime onzekerheidsmarge.</figcaption></figure>

**Positieve effecten.** In een labo experiment werkten ontwikkelaars met Copilot 56% sneller aan één afgebakende taak, een HTTP server in JavaScript ([Peng et al. 2023](https://arxiv.org/abs/2302.06590)). Drie veldexperimenten bij Microsoft, Accenture en een Fortune 100 bedrijf met samen 4.867 ontwikkelaars vonden 26% meer afgewerkte taken, met de grootste winst bij juniors en nieuwe medewerkers ([Cui et al. 2026](https://doi.org/10.1287/mnsc.2025.00535)). Een RCT bij 96 Google engineers kwam uit op ongeveer 21% sneller met een ruime onzekerheidsmarge ([Paradis et al. 2024](https://arxiv.org/abs/2410.12944)).

**Negatieve effecten.** In de METR studie werkten 16 ervaren open source ontwikkelaars aan 246 echte taken in hun eigen projecten van gemiddeld 1,1 miljoen regels code. Met AI duurden taken 19% langer. Vooraf verwachtten ze 24% tijdwinst en achteraf dachten ze nog steeds 20% sneller te zijn geweest. Minder dan 44% van de AI voorstellen werd aanvaard en ongeveer 9% van de tijd ging naar controleren en opkuisen van AI output ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)).

**Het vervolg uit 2026.** METR startte in augustus 2025 een nieuw onderzoek met 57 ontwikkelaars, ruim 800 taken en nieuwere tools. De tien deelnemers uit de eerste studie werkten nu naar schatting 18% sneller met AI, nieuwe deelnemers 4%. In beide groepen sluit de onzekerheidsmarge een vertraging tot 9% niet uit. METR noemt dit zelf zwak bewijs: ontwikkelaars die niet meer zonder AI willen werken, haakten af of hielden taken achter. De echte winst ligt dus mogelijk hoger ([METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)). Wij volgen dit onderzoek op en werken dit artikel bij zodra er betere cijfers zijn.

**Van code naar werkende software.** Bij meer dan 500.000 GitHub ontwikkelaars stegen de commits met 30% (autocomplete) tot 240% (autonome agenten). Het effect zakt naar 80% op projectniveau en naar 30% op het aantal releases. Er verschenen veel meer nieuwe apps maar het totale gebruik steeg niet ([Demirer, Musolff en Yang 2026](https://www.nber.org/papers/w35275), werkdocument, niet peer reviewed). Op teamniveau vond DORA 2024 dat 25% meer AI gebruik samengaat met 1,5% minder leveringssnelheid en 7,2% minder stabiliteit ([DORA 2024](https://dora.dev/research/2024/dora-report/)).

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 240" role="img" aria-labelledby="bo-g2t bo-g2d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g2t">Meer code is niet meer software</title><desc id="bo-g2d">Bij meer dan 500.000 ontwikkelaars met autonome AI agenten: commits +240%, projecten +80%, releases +30%.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Meer code is niet meer software</text><text x="0" y="38" font-size="12" fill="#5B667C">Toename bij ontwikkelaars die autonome AI agenten gebruiken, ruim 500.000 ontwikkelaars</text><g font-size="13" fill="#16233D"><text x="0" y="86" font-weight="600">Commits</text><text x="0" y="102" font-size="11" fill="#8A94A8">code die geschreven wordt</text><rect x="170" y="72" width="420" height="30" fill="#0A7359" opacity="1"/><text x="598" y="93" font-size="16" font-weight="700" fill="#0A7359">+240%</text><text x="0" y="146" font-weight="600">Projecten</text><text x="0" y="162" font-size="11" fill="#8A94A8">nieuwe projecten</text><rect x="170" y="132" width="140" height="30" fill="#0A7359" opacity=".7"/><text x="318" y="153" font-size="16" font-weight="700" fill="#0A7359">+80%</text><text x="0" y="206" font-weight="600">Releases</text><text x="0" y="222" font-size="11" fill="#8A94A8">software die live gaat</text><rect x="170" y="192" width="53" height="30" fill="#16233D" opacity="1"/><text x="231" y="213" font-size="16" font-weight="700" fill="#16233D">+30%</text></g><line x1="170" y1="62" x2="170" y2="230" stroke="#16233D" stroke-width="1.5"/></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Review, testen en vrijgeven blijven het knelpunt. Bron: Demirer, Musolff en Yang 2026, NBER werkdocument 35275 (niet peer reviewed).</figcaption></figure>

**Wat de reviews zeggen.** Een systematische review van 45 studies codeerde 63,5% van de resultaten als positief. Bij resultaten die statistisch getoetst zijn, zakt dat naar 53,9% en is 13,2% zelfs negatief. Productiviteit wordt op zoveel manieren gemeten dat studies vaak alleen in richting vergelijkbaar zijn, niet in grootte ([Wittig, Mailach en Siegmund 2026](https://arxiv.org/abs/2611.21632)). Een tweede review van 37 peer reviewed studies komt tot een gelijkaardig gemengd beeld ([Mohamed, Assi en Guizani 2026](https://arxiv.org/abs/2507.03156)).

**Betekenis voor de vraag:** de snelheidswinst is het grootst bij kleine, nieuwe en goed afgebakende taken. Hoe groter, ouder en kritieker de software, hoe kleiner of zelfs negatief het effect. Bovendien overschatten gebruikers hun eigen winst systematisch.

## Kwaliteit, veiligheid en onderhoud

AI code is niet vanzelf slechter, maar ze is alleen zo veilig en onderhoudbaar als de persoon die ze controleert. Zonder die expertise stapelen risico's zich onzichtbaar op.

**Veiligheid.** Van 1.689 programma's die Copilot in 2021 schreef voor veiligheidsgevoelige scenario's bevatte ongeveer 40% een kwetsbaarheid uit de bekende CWE top 25 ([Pearce et al. 2025](https://doi.org/10.1145/3610721)). In een gebruikersstudie met 47 deelnemers schreven mensen met een AI assistent minder veilige code én waren ze er vaker van overtuigd dat hun code veilig was ([Perry et al. 2023](https://doi.org/10.1145/3576915.3623157)). Die combinatie van meer fouten en meer zelfvertrouwen is precies het risico voor een bedrijf zonder eigen ontwikkelaar. Welke gaten er in de praktijk het vaakst opduiken, lees je in [software gebouwd met AI: de vijf risico's](/nl/blog/software-built-with-ai).

**Onderhoudbaarheid.** Een gepreregistreerd experiment met 151 deelnemers liet een tweede groep ontwikkelaars verder bouwen op code die met of zonder AI geschreven was. Er was geen significant verschil in hoe makkelijk die code te onderhouden was ([Borg et al. 2026](https://doi.org/10.1007/s10664-026-10889-1)). Belangrijk: de oorspronkelijke code kwam van ervaren ontwikkelaars die de AI output zelf beoordeelden. Het resultaat zegt dus niets over code die iemand zonder programmeerkennis genereert.

**Onderhoud als kostenpost.** Klassiek onderzoek naar softwareonderhoud toont dat onderhoud minstens de helft van alle inspanning over de levensduur van software opslorpt (Lientz en Swanson 1980). AI verlaagt vooral de kost van de eerste versie. Updates, beveiligingspatches, koppelingen die veranderen en nieuwe wensen blijven. Daar ligt het grootste deel van de rekening.

**Betekenis voor de vraag:** een bedrijf dat zelf bouwt met AI, haalt de bouwkost naar binnen maar ook het volledige veiligheids- en onderhoudsrisico. Dat risico is het grootst bij software met persoonsgegevens, betalingen of koppelingen naar andere systemen.

## Vaardigheden en begrip van de eigen code

Wie AI het denkwerk laat doen, begrijpt de eigen software slechter. Dat raakt de kern van zelf bouwen: iemand moet de code later kunnen lezen, debuggen en aanpassen.

In een RCT met 52 vooral junior engineers leerden deelnemers een nieuwe programmeerbibliotheek, met of zonder AI. De AI groep was gemiddeld niet significant sneller maar scoorde 15,4% lager op een test van begrip, code lezen en debuggen (Cohen's d 0,74; p 0,01). Wie alles aan de AI delegeerde, scoorde het laagst. Wie AI gebruikte om uitleg te vragen of gegenereerde code eerst te begrijpen, behield het leereffect grotendeels ([Shen en Tamkin 2026](https://arxiv.org/abs/2601.20245), preprint).

Dit sluit aan bij de METR bevinding dat zelfs ervaren ontwikkelaars hun eigen winst met AI overschatten ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)). Een bijkomend inzicht uit onderzoek naar professionele ontwikkelaars: zij laten AI agenten niet blind werken maar sturen en controleren ze stap voor stap ([Huang et al. 2025](https://arxiv.org/abs/2512.14012), preprint).

**Betekenis voor de vraag:** AI verplaatst de vereiste expertise van schrijven naar beoordelen. Een bedrijf zonder iemand die code kan beoordelen, mist precies de vaardigheid die AI niet vervangt.

## Make or buy: wat het onderzoek naar IT uitbesteding zegt

Uitbesteden levert in 63% van de onderzochte gevallen positieve uitkomsten op, maar het succes hangt minder af van de leverancier dan van hoe goed de klant de samenwerking stuurt.

De meest volledige review bundelt 1.170 bevindingen uit 257 empirische artikels over IT uitbesteding ([Lacity, Yan en Khan 2017](https://doi.org/10.24251/HICSS.2017.632)). De belangrijkste patronen:

| Factor | Richting | Consistentie in de studies |
|---|---|---|
| Kostenverlaging als motief | Pro uitbesteden | 47 van 50 bevindingen |
| Kritieke rol van het systeem voor het bedrijf | Pro intern houden | 12 van 17 |
| Sterke verwevenheid met andere systemen | Pro intern houden | 5 van 5 |
| Hoge transactiekosten | Pro intern houden | 11 van 13 |
| Communicatie tussen klant en leverancier | Beter resultaat | 14 van 14 |
| Kennisdeling | Beter resultaat | 21 van 23 |
| Vertrouwen | Beter resultaat | 13 van 16 |
| Leveranciers- en contractbeheer door de klant | Beter resultaat | 14 van 14 en 11 van 11 |
| Technische bekwaamheid van de leverancier | Beter resultaat | 15 van 17 |
| Hoge onzekerheid over wat er moet komen | Slechter resultaat | 14 van 20 |
| Moeilijk meetbare prestaties | Slechter resultaat | 6 van 9 |

De auteurs waarschuwen zelf dat dit geen formele meta-analyse is en dat veel studies kwalitatief zijn. Toch is het patroon sinds hun vorige review consistent ([Lacity et al. 2010](https://doi.org/10.1057/jit.2010.21)).

**Wat verandert AI hieraan?** De theorie zegt: houd intern wat kritiek en sterk verweven is, besteed uit wat afgebakend en meetbaar is. AI verlaagt de bouwkost, maar niet de transactiekosten van specificeren, controleren en onderhouden. Die blijven, of je nu zelf bouwt of uitbesteedt.

**Betekenis voor de vraag:** de keuze is niet zwart of wit. Uitbesteden werkt het best wanneer de klant zelf genoeg begrijpt om de partner te sturen en wanneer afspraken over eigendom, kennisoverdracht en onderhoud helder zijn.

## Software door mensen die geen ontwikkelaar zijn

Dat medewerkers zelf software maken is niet nieuw: eerst met Excel en Access, daarna met low code platformen en nu met vibe coding. Het onderzoek naar die eerdere golven toont telkens hetzelfde: snelle winst voor de gebruiker, verborgen risico's voor de organisatie.

**Spreadsheets.** Onderzoek naar fouten in spreadsheets is eensgezind: fouten komen vaak voor, ook in modellen waarop beslissingen steunen. De makers onderschatten bovendien hoe vaak ([Panko 1998](https://doi.org/10.4018/joeuc.1998040102)).

**Low code en citizen development.** Een systematische review van wetenschappelijke en praktijkbronnen rond citizen development benoemt naast snelheid en dichtheid bij het werk ook governance, kwaliteit, beveiliging en afhankelijkheid van het platform als terugkerende thema's ([Binzer en Winkler 2022](https://doi.org/10.1007/978-3-031-20706-8_17)).

**Vibe coding.** Een review van 101 praktijkbronnen beschrijft een paradox tussen snelheid en kwaliteit: gebruikers bouwen snel iets werkends maar code wordt vaak niet gelezen of getest en problemen duiken later op ([Fawzy, Tahir en Blincoe 2026](https://doi.org/10.1145/3786583.3786866)). Omdat dit grijze literatuur is (blogs, fora, video's), is het bewijsniveau laag tot middel.

**Betekenis voor de vraag:** AI maakt de drempel om zelf iets te bouwen lager dan ooit, maar de lessen van spreadsheets en low code gelden nog altijd. Voor een prototype of intern hulpmiddel is dat aanvaardbaar. Voor software waarop klanten, facturen of productie steunen niet.

## Wanneer zelf bouwen, wanneer uitbesteden

Het bewijs wijst niet naar één antwoord maar naar een keuze per toepassing. Hoe kritieker en verwevener de software, hoe sterker het argument voor een partner.

| Situatie | Advies | Waarom volgens de literatuur |
|---|---|---|
| Prototype, demo of eenmalige analyse | Zelf bouwen met AI | Grootste snelheidswinst bij kleine, nieuwe taken; fouten hebben weinig gevolgen |
| Intern hulpmiddel zonder klantdata, weinig gebruikers | Zelf bouwen, met een vaste eigenaar | Aanvaardbaar risico; de lessen van spreadsheets en low code blijven gelden |
| Software met persoonsgegevens, betalingen of toegang van klanten | Partner, of minstens een externe review | Veel kwetsbaarheden in AI code en overmoed bij gebruikers |
| Bedrijfskritieke kern (CRM, offertes, planning, productie) | Partner, met eigendom van de code bij het bedrijf | Kritieke en verweven systemen vragen expertise en continuïteit; onderhoud is de grootste kost |
| Koppelingen tussen meerdere systemen | Partner | Verwevenheid verhoogt transactiekosten en risico |
| Bedrijf met eigen ontwikkelaar | Zelf bouwen met AI, met review en tests | AI versterkt wie code kan beoordelen; winst het grootst bij juniors onder begeleiding |

**Een hybride model sluit het best aan bij het bewijs.** Het bedrijf blijft eigenaar van de code en de kennis en houdt zo de strategische controle die de make or buy literatuur aanraadt. Een partner levert de expertise die AI niet vervangt: architectuur, beveiliging, review en onderhoud. Het bedrijf kan zelf kleine aanpassingen met AI doen, binnen de kaders die de partner bewaakt.

**Voorwaarden om uitbesteden te laten slagen:** duidelijke communicatie, kennisdeling, een contract met heldere afspraken over eigendom en onderhoud en iemand aan klantzijde die de samenwerking actief stuurt.

<div style="margin:2.5rem 0;padding:1.5rem 1.75rem;border-radius:0.75rem;background:#E9F3EE;border:1px solid #C7EBD8">
  <strong style="display:block;font-size:1.15rem;color:#16233D;margin-bottom:0.4rem">Twijfel je tussen zelf bouwen en uitbesteden?</strong>
  <p style="margin:0 0 1rem;color:#5B667C"><span class="brand-mark">semanu</span> bouwt <a href="/nl/services/business-software">bedrijfssoftware op maat</a> met AI als motor. Jij blijft eigenaar van de code, wij zorgen voor architectuur, beveiliging en onderhoud. Vertel ons wat je wilt bouwen. Samen bepalen we wat je zelf doet en wat beter bij een partner ligt. Denk je aan een <a href="/nl/services/custom-erp">ERP op maat</a>? Daarvan bereken je de richtprijs meteen zelf.</p>
  <a href="/nl/contact"><strong>Neem contact op →</strong></a>
</div>

## Beperkingen en open vragen

- **Geen directe vergelijking.** Geen enkele studie meet bij kmo's wat zelf bouwen met AI oplevert tegenover uitbesteden. De conclusies combineren onderzoek naar AI productiviteit, codekwaliteit en IT uitbesteding.
- **Proefpersonen zijn ontwikkelaars.** Bijna alle AI studies testen professionele programmeurs. Voor mensen zonder programmeerervaring zijn de risico's waarschijnlijk groter maar dat is nauwelijks gemeten.
- **De tools veranderen snel.** De meeste RCT's gebruiken tools uit 2023 tot begin 2025. Nieuwere agenten kunnen beter scoren en het vervolg van METR wijst in die richting; de grootschalige data van 2026 tonen wel dat ook zij vastlopen op review en vrijgave.
- **Korte termijn.** Ongeveer 76% van de studies meet éénmalig. Over de kost van AI code na drie tot vijf jaar onderhoud is nog geen sterk bewijs.
- **Uitbestedingsonderzoek dateert van voor AI.** De factoren hierboven zijn robuust maar of AI de balans tussen intern en extern verschuift, is nog niet empirisch getest.

## Veelgestelde vragen

**Is zelf software bouwen met AI goedkoper dan uitbesteden?**
Voor de eerste versie vaak wel. Onderhoud slorpt echter minstens de helft van alle inspanning over de levensduur van software op en dat deel wordt door AI nauwelijks goedkoper. Voor eenvoudige, niet kritieke tools loont zelf bouwen. Voor bedrijfskritieke software zelden.

**Hoeveel sneller werken ontwikkelaars met AI?**
Dat hangt sterk af van de taak. Veldexperimenten vinden 26% meer afgewerkte taken en labotests tot 56% tijdwinst. Ervaren ontwikkelaars in grote, bestaande codebases werkten in een gerandomiseerde studie juist 19% trager met tools van begin 2025. Een vervolg uit 2026 wijst voorzichtig op versnelling.

**Is code van AI minder veilig?**
In een analyse uit 2021 van 1.689 programma's voor beveiligingsgevoelige taken bevatte ongeveer 40% een gekende kwetsbaarheid. Gebruikers van een AI assistent schreven in een experiment minder veilige code en waren tegelijk vaker overtuigd dat hun code veilig was. Een review door iemand met expertise blijft nodig.

**Wat is een hybride model?**
Het bedrijf blijft eigenaar van de code en de kennis. Een partner zorgt voor architectuur, beveiliging, review en onderhoud. Kleine aanpassingen kan het bedrijf zelf met AI doen, binnen de kaders die de partner bewaakt.

## Bronnen

**AI en productiviteit**

- Becker, J., Rush, N. et al. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. [arXiv 2507.09089](https://arxiv.org/abs/2507.09089). Vervolg: We are Changing our Developer Productivity Experiment Design, METR, 2026. [metr.org](https://metr.org/blog/2026-02-24-uplift-update/)
- Cui, Z. K., Demirer, M., Jaffe, S., Musolff, L., Peng, S. en Salz, T. (2026). The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers. Management Science. [doi 10.1287/mnsc.2025.00535](https://doi.org/10.1287/mnsc.2025.00535)
- Demirer, M., Musolff, L. en Yang (2026). NBER Working Paper 35275. [nber.org/papers/w35275](https://www.nber.org/papers/w35275)
- DORA (2024). Accelerate State of DevOps Report 2024. Google Cloud. [dora.dev](https://dora.dev/research/2024/dora-report/)
- Paradis, E., Grey, K. et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. [arXiv 2410.12944](https://arxiv.org/abs/2410.12944)
- Peng, S., Kalliamvakou, E. et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)

**Kwaliteit, veiligheid en vaardigheden**

- Borg, M., Hewett, D., Hagatulah, N. et al. (2026). Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability. Empirical Software Engineering. [doi 10.1007/s10664-026-10889-1](https://doi.org/10.1007/s10664-026-10889-1)
- Huang, R., Reyna, A. et al. (2025). Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025. [arXiv 2512.14012](https://arxiv.org/abs/2512.14012)
- Pearce, H., Ahmad, B., Tan, B. et al. (2025). Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions. Communications of the ACM. [doi 10.1145/3610721](https://doi.org/10.1145/3610721)
- Perry, N., Srivastava, M., Kumar, D. en Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? ACM CCS. [doi 10.1145/3576915.3623157](https://doi.org/10.1145/3576915.3623157)
- Shen, J. H. en Tamkin, A. (2026). How AI Impacts Skill Formation. [arXiv 2601.20245](https://arxiv.org/abs/2601.20245)

**Systematische reviews**

- Geruslu, V., Aliyeva, Z. et al. (2026). Factors Influencing the Quality of AI-Generated Code: A Synthesis of Empirical Evidence. [arXiv 2603.25146](https://arxiv.org/abs/2603.25146)
- Mohamed, A., Assi, M. en Guizani, M. (2026). The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study. ACM TOSEM. [arXiv 2507.03156](https://arxiv.org/abs/2507.03156)
- Sergeyuk, A., Zakharov, I. et al. (2026). Human-AI Experience in Integrated Development Environments: A Systematic Literature Review. Empirical Software Engineering 31, 55. [arXiv 2503.06195](https://arxiv.org/abs/2503.06195)
- Wittig, A., Mailach, A. en Siegmund, J. (2026). Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity. ASE 2026. [arXiv 2611.21632](https://arxiv.org/abs/2611.21632)

**Uitbesteding en software door mensen die geen ontwikkelaar zijn**

- Binzer, B. en Winkler, T. J. (2022). Democratizing Software Development: A Systematic Multivocal Literature Review and Research Agenda on Citizen Development. [doi 10.1007/978-3-031-20706-8_17](https://doi.org/10.1007/978-3-031-20706-8_17)
- Fawzy, A., Tahir, A. en Blincoe, K. (2026). Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook, a Grey Literature Review. [doi 10.1145/3786583.3786866](https://doi.org/10.1145/3786583.3786866)
- Lacity, M. C., Khan, S., Yan, A. en Willcocks, L. P. (2010). A Review of the IT Outsourcing Empirical Literature and Future Research Directions. Journal of Information Technology. [doi 10.1057/jit.2010.21](https://doi.org/10.1057/jit.2010.21)
- Lacity, M. C., Yan, A. en Khan, S. A. (2017). Review of 23 Years of Empirical Research on Information Technology Outsourcing Decisions and Outcomes. Proceedings of the 50th Hawaii International Conference on System Sciences. [doi 10.24251/HICSS.2017.632](https://doi.org/10.24251/HICSS.2017.632)
- Lientz, B. P. en Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
- Panko, R. R. (1998). What We Know About Spreadsheet Errors. Journal of End User Computing. [doi 10.4018/joeuc.1998040102](https://doi.org/10.4018/joeuc.1998040102)

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Is zelf software bouwen met AI goedkoper dan uitbesteden?","acceptedAnswer":{"@type":"Answer","text":"Voor de eerste versie vaak wel. Onderhoud slorpt echter minstens de helft van alle inspanning over de levensduur van software op en dat deel wordt door AI nauwelijks goedkoper. Voor eenvoudige, niet kritieke tools loont zelf bouwen. Voor bedrijfskritieke software zelden."}},{"@type":"Question","name":"Hoeveel sneller werken ontwikkelaars met AI?","acceptedAnswer":{"@type":"Answer","text":"Dat hangt sterk af van de taak. Veldexperimenten vinden 26% meer afgewerkte taken en labotests tot 56% tijdwinst. Ervaren ontwikkelaars in grote, bestaande codebases werkten in een gerandomiseerde studie juist 19% trager met tools van begin 2025. Een vervolg uit 2026 wijst voorzichtig op versnelling."}},{"@type":"Question","name":"Is code van AI minder veilig?","acceptedAnswer":{"@type":"Answer","text":"In een analyse uit 2021 van 1.689 programma's voor beveiligingsgevoelige taken bevatte ongeveer 40% een gekende kwetsbaarheid. Gebruikers van een AI assistent schreven in een experiment minder veilige code en waren tegelijk vaker overtuigd dat hun code veilig was. Een review door iemand met expertise blijft nodig."}},{"@type":"Question","name":"Wat is een hybride model?","acceptedAnswer":{"@type":"Answer","text":"Het bedrijf blijft eigenaar van de code en de kennis. Een partner zorgt voor architectuur, beveiliging, review en onderhoud. Kleine aanpassingen kan het bedrijf zelf met AI doen, binnen de kaders die de partner bewaakt."}}]}
</script>
