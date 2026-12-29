---
title: "Selbst mit KI bauen oder auslagern?"
description: "Unternehmenssoftware selbst mit KI bauen oder auslagern? Eine Literaturstudie mit 21 Quellen zu Tempo, Sicherheit, Wartung und Make or Buy."
date: "2027-01-02"
updated: "2027-01-02"
author: "Tom de Vree"
authorImage: "/team/tom.png"
cover: "/blog/build-or-outsource-software-ai-cover.jpg"
coverAlt: "Statue „Der Denker“ von Rodin in einem Garten, das Kinn auf die Hand gestützt"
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

Wir haben untersucht, ob es sich 2027 lohnt, Unternehmenssoftware selbst mit KI zu bauen oder bauen zu lassen. Dabei haben wir uns auf 21 verschiedene Quellen gestützt: randomisierte Experimente, systematische Reviews und zwanzig Jahre Forschung zum IT Outsourcing. Das sind unsere ehrlichen Ergebnisse.

<p class="blog-tldr"><strong>Kurz gesagt:</strong> KI Tools machen das Schreiben von Code günstiger, nicht aber das Spezifizieren, Prüfen, Absichern und Warten. Genau diese Aufgaben entscheiden, ob sich der Eigenbau lohnt. Für einfache Lösungen ist der Eigenbau mit KI vertretbar. Für geschäftskritische Software mit Kundendaten, Schnittstellen und langer Lebensdauer spricht die Evidenz für einen Partner oder für ein hybrides Modell, in dem Sie Eigentümer des Codes bleiben und ein Partner Qualität, Sicherheit und Wartung übernimmt.</p>

## Der Kern in fünf Punkten

1. **Der Zeitgewinn ist real, hängt aber stark vom Kontext ab.**<br>Randomisierte Feldexperimente mit 4.867 Softwareentwicklern fanden mit KI 26% mehr erledigte Aufgaben. Eine randomisierte Studie mit erfahrenen Entwicklern in bestehenden Anwendungen fand dagegen 19% Verlangsamung mit Tools von Anfang 2025. Die Folgestudie von 2026 deutet vorsichtig auf eine Beschleunigung hin.
2. **Mehr Code bedeutet nicht mehr funktionierende Software.**<br>Bei mehr als 500.000 Entwicklern stieg die Codemenge um bis zu 240%, die Zahl echter Releases nur um 30%. Review, Tests und Freigabe bleiben der Engpass.
3. **Sicherheit erfordert Expertise.**<br>In einem Test von 2021 mit sicherheitsrelevanten Aufgaben enthielten rund 40% des KI Codes eine Schwachstelle. Wer mit KI arbeitet, schreibt häufiger unsicheren Code und hält ihn zugleich häufiger für sicher.
4. **Das Verständnis sinkt, wenn die KI das Denken übernimmt.**<br>Wer Code generieren lässt, ohne ihn zu verstehen, schneidet bei Verständnis und Debugging deutlich schlechter ab.
5. **Outsourcing steht und fällt mit den Fähigkeiten des Kunden.**<br>Zwanzig Jahre Forschung zum IT Outsourcing zeigen, dass gute Ergebnisse von Lieferantenmanagement, Vertragsmanagement, Kommunikation und Vertrauen abhängen. Kritische und stark verflochtene Systeme werden häufiger intern gehalten.

Eine Studie, die diese Entscheidung direkt bei KMU misst, gibt es allerdings noch nicht. Unser Fazit ist daher eine Synthese angrenzender Forschung.

## Forschungsfrage und Abgrenzung

**Forschungsfrage:** Sollen Unternehmen ihre Software selbst mit KI Tools bauen oder überlassen sie das besser einem spezialisierten Partner?

Die Frage zerfällt in fünf Teilfragen mit jeweils eigenem Forschungsstrang:

- Wie viel schneller entsteht Software mit KI Tools?
- Was passiert mit Qualität, Sicherheit und Wartung?
- Verstehen Menschen den Code noch, den sie mit KI erstellen?
- Was sagt die Forschung zu Make or Buy und IT Outsourcing darüber, wann Auslagern funktioniert?
- Was wissen wir über Software, die von Nichtentwicklern gebaut wird?

**Abgrenzung:** Die Studie betrifft maßgeschneiderte Unternehmenssoftware (Portale, Konfiguratoren, interne Tools, Schnittstellen), keine Standardpakete. KI Tools sind Coding Assistenten, KI Code Editoren und Agenten, die selbstständig Code schreiben. Ausgangspunkt ist ein KMU ohne eigenes Entwicklerteam.

## Methode und Qualitätskriterien

Wir haben breit in wissenschaftlichen Datenbanken und Preprint Servern (ACM, IEEE, Springer, Elsevier, INFORMS, arXiv, NBER) sowie in der Fachliteratur gesucht. Eine Studie zählt nur, wenn sie mindestens eines dieser Kriterien erfüllt:

- **Randomisiertes Experiment (RCT)** mit Kontrollgruppe und objektiven Ergebnissen.
- **Peer Review** in einer anerkannten Zeitschrift oder auf einer anerkannten Konferenz.
- **Systematisches Review** mit expliziter Such und Auswahlmethode.
- **Groß angelegte Beobachtungsstudie** mit transparenter Methode, auch ohne Peer Review (ausdrücklich so gekennzeichnet).

Berichte von Anbietern von KI Tools oder Codeanalyse, Blogs und Umfragen fallen heraus, wenn die Methode nicht offengelegt ist. Studien, an denen ein Anbieter mitgewirkt hat, zählen nur mit offengelegter Methode. Die Tabelle nennt dann den Anbieter.

| Quelle | Typ | Umfang | Evidenzniveau |
|---|---|---|---|
| Cui et al. 2026 (mit Microsoft), Management Science | 3 Feld RCTs | 4.867 Entwickler | Hoch |
| Becker et al. 2025 (METR) | RCT | 16 erfahrene Entwickler, 246 Aufgaben | Hoch, kleine Stichprobe |
| Peng et al. 2023 (GitHub und Microsoft) | Labor RCT | 95 Entwickler | Hoch, eine künstliche Aufgabe |
| Paradis et al. 2024 (Google) | RCT | 96 Engineers | Hoch, Preprint |
| Borg et al. 2026, Empirical Software Engineering | Präregistriertes Experiment | 151 Teilnehmende | Hoch |
| Shen und Tamkin 2026 (Anthropic) | RCT | 52 Engineers | Hoch, Preprint |
| Perry et al. 2023, ACM CCS | Nutzerstudie | 47 Teilnehmende | Hoch |
| Pearce et al. 2022, IEEE S&P (CACM 2025) | Systematische Codeanalyse | 1.689 Programme | Hoch |
| Demirer, Musolff und Yang 2026, NBER | Beobachtungsstudie | ±500.000 Entwickler | Mittel, ohne Peer Review |
| DORA 2024 (Google) | Umfrage mit statistischem Modell | ±3.000 Befragte | Mittel |
| Wittig, Mailach und Siegmund 2026 | Systematisches Review | 45 Studien | Hoch |
| Mohamed, Assi und Guizani 2026, ACM TOSEM | Systematisches Review | 37 Studien | Hoch |
| Sergeyuk et al. 2026 | Systematisches Review | 90 Studien | Hoch |
| Geruslu und Aliyeva 2026 | Systematisches Review | 24 Studien | Mittel, Preprint |
| Lacity, Yan und Khan 2017, HICSS | Systematisches Review | 1.170 Befunde | Hoch |
| Fawzy, Tahir und Blincoe 2026 | Review grauer Literatur | 101 Quellen | Niedrig bis mittel |

## Produktivität von KI Coding Tools

KI Tools beschleunigen klar abgegrenzte Programmieraufgaben um grob 20 bis 55%, bei erfahrenen Entwicklern in großen bestehenden Codebasen kann der Effekt jedoch in eine Verlangsamung umschlagen. Der Kontext entscheidet mehr als das Tool.

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 315" role="img" aria-labelledby="bo-g1t bo-g1d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g1t">Schneller mit KI? Es hängt vom Kontext ab</title><desc id="bo-g1d">Peng 2023: 56% schneller. Cui 2026: 26% mehr erledigte Aufgaben. Paradis 2024: rund 21% schneller. Shen und Tamkin 2026: kein signifikanter Unterschied. Becker 2025 (METR): 19% langsamer mit Tools von Anfang 2025, obwohl die Entwickler glaubten, 20% schneller zu sein.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Schneller mit KI? Es hängt vom Kontext ab</text><text x="0" y="38" font-size="12" fill="#5B667C">Effekt auf das Tempo je Studie, in Prozent</text><g stroke="#E3E8F0" stroke-width="1"><line x1="260" y1="56" x2="260" y2="290"/><line x1="420" y1="56" x2="420" y2="290"/><line x1="500" y1="56" x2="500" y2="290"/><line x1="580" y1="56" x2="580" y2="290"/></g><line x1="340" y1="56" x2="340" y2="290" stroke="#16233D" stroke-width="1.5"/><g font-size="11" fill="#8A94A8" text-anchor="middle"><text x="260" y="306">−20%</text><text x="340" y="306">0</text><text x="420" y="306">+20%</text><text x="500" y="306">+40%</text><text x="580" y="306">+60%</text></g><g font-size="12.5" fill="#16233D"><text x="0" y="80" font-weight="600">Laboraufgabe, 95 Entwickler</text><text x="0" y="96" font-size="11" fill="#8A94A8">Peng et al. 2023</text><text x="0" y="126" font-weight="600">Feldexperimente, 4.867 Entwickler</text><text x="0" y="142" font-size="11" fill="#8A94A8">Cui et al. 2026, mehr erledigte Aufgaben</text><text x="0" y="172" font-weight="600">Google, 96 Engineers</text><text x="0" y="188" font-size="11" fill="#8A94A8">Paradis et al. 2024</text><text x="0" y="218" font-weight="600">Junge Engineers, neue Bibliothek</text><text x="0" y="234" font-size="11" fill="#8A94A8">Shen und Tamkin 2026</text><text x="0" y="264" font-weight="600">Erfahrene Entwickler, eigene Codebasis</text><text x="0" y="280" font-size="11" fill="#8A94A8">Becker et al. 2025 (METR), Tools Anfang 2025</text><rect x="340" y="70" width="224" height="22" fill="#0A7359"/><text x="570" y="86" font-weight="700" fill="#0A7359">+56%</text><rect x="340" y="116" width="104" height="22" fill="#0A7359"/><text x="450" y="132" font-weight="700" fill="#0A7359">+26%</text><rect x="340" y="162" width="84" height="22" fill="#0A7359" opacity=".55"/><text x="430" y="178" font-weight="700" fill="#0A7359">+21%</text><circle cx="340" cy="219" r="5" fill="#fff" stroke="#16233D" stroke-width="1.5"/><text x="352" y="224" fill="#5B667C">nicht signifikant</text><rect x="264" y="254" width="76" height="22" fill="#16233D"/><text x="270" y="270" font-weight="700" fill="#FFFFFF">−19%</text><line x1="420" y1="250" x2="420" y2="280" stroke="#16233D" stroke-width="1.5" stroke-dasharray="3 3"/><text x="427" y="270" font-size="11.5" fill="#16233D">glaubten +20%</text></g></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Die Studien messen nicht alle dasselbe (Zeit pro Aufgabe oder Zahl erledigter Aufgaben), vergleichen Sie also vor allem die Richtung. Der hellere Balken hat eine große Unsicherheitsmarge.</figcaption></figure>

**Positive Effekte.** In einem Laborexperiment waren Entwickler mit Copilot bei einer klar abgegrenzten Aufgabe, einem HTTP Server in JavaScript, 56% schneller ([Peng et al. 2023](https://arxiv.org/abs/2302.06590)). Drei Feldexperimente bei Microsoft, Accenture und einem Fortune 100 Unternehmen mit zusammen 4.867 Entwicklern fanden 26% mehr erledigte Aufgaben, mit dem größten Gewinn bei Junioren und neuen Mitarbeitenden ([Cui et al. 2026](https://doi.org/10.1287/mnsc.2025.00535)). Ein RCT mit 96 Google Engineers kam auf rund 21% schneller, mit großer Unsicherheitsmarge ([Paradis et al. 2024](https://arxiv.org/abs/2410.12944)).

**Negative Effekte.** In der METR Studie arbeiteten 16 erfahrene Open Source Entwickler an 246 echten Aufgaben in ihren eigenen Projekten mit durchschnittlich 1,1 Millionen Codezeilen. Mit KI dauerten die Aufgaben 19% länger. Vorab erwarteten sie 24% Zeitgewinn, hinterher glaubten sie noch immer, 20% schneller gewesen zu sein. Weniger als 44% der KI Vorschläge wurden übernommen und rund 9% der Zeit ging in das Prüfen und Aufräumen von KI Output ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)).

**Die Folgestudie von 2026.** METR startete im August 2025 eine neue Studie mit 57 Entwicklern, mehr als 800 Aufgaben und neueren Tools. Die zehn Teilnehmenden aus der ersten Studie arbeiteten nun mit KI schätzungsweise 18% schneller, neue Teilnehmende 4%. In beiden Gruppen schließt die Unsicherheitsmarge eine Verlangsamung von bis zu 9% nicht aus. METR selbst spricht von schwacher Evidenz: Entwickler, die nicht mehr ohne KI arbeiten wollen, stiegen aus oder hielten Aufgaben zurück. Der tatsächliche Gewinn liegt also möglicherweise höher ([METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)). Wir verfolgen diese Forschung weiter und aktualisieren diesen Artikel, sobald es bessere Zahlen gibt.

**Vom Code zur funktionierenden Software.** Bei mehr als 500.000 GitHub Entwicklern stiegen die Commits um 30% (Autocomplete) bis 240% (autonome Agenten). Auf Projektebene sinkt der Effekt auf 80% und bei der Zahl der Releases auf 30%. Es erschienen viel mehr neue Apps, die Gesamtnutzung stieg jedoch nicht ([Demirer, Musolff und Yang 2026](https://www.nber.org/papers/w35275), Working Paper, ohne Peer Review). Auf Teamebene fand DORA 2024, dass 25% mehr KI Nutzung mit 1,5% weniger Liefergeschwindigkeit und 7,2% weniger Stabilität einhergeht ([DORA 2024](https://dora.dev/research/2024/dora-report/)).

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 240" role="img" aria-labelledby="bo-g2t bo-g2d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g2t">Mehr Code ist nicht mehr Software</title><desc id="bo-g2d">Bei mehr als 500.000 Entwicklern mit autonomen KI Agenten: Commits +240%, Projekte +80%, Releases +30%.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Mehr Code ist nicht mehr Software</text><text x="0" y="38" font-size="12" fill="#5B667C">Zuwachs bei Entwicklern mit autonomen KI Agenten, mehr als 500.000 Entwickler</text><g font-size="13" fill="#16233D"><text x="0" y="86" font-weight="600">Commits</text><text x="0" y="102" font-size="11" fill="#8A94A8">geschriebener Code</text><rect x="170" y="72" width="420" height="30" fill="#0A7359" opacity="1"/><text x="598" y="93" font-size="16" font-weight="700" fill="#0A7359">+240%</text><text x="0" y="146" font-weight="600">Projekte</text><text x="0" y="162" font-size="11" fill="#8A94A8">neue Projekte</text><rect x="170" y="132" width="140" height="30" fill="#0A7359" opacity=".7"/><text x="318" y="153" font-size="16" font-weight="700" fill="#0A7359">+80%</text><text x="0" y="206" font-weight="600">Releases</text><text x="0" y="222" font-size="11" fill="#8A94A8">Software, die live geht</text><rect x="170" y="192" width="53" height="30" fill="#16233D" opacity="1"/><text x="231" y="213" font-size="16" font-weight="700" fill="#16233D">+30%</text></g><line x1="170" y1="62" x2="170" y2="230" stroke="#16233D" stroke-width="1.5"/></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Review, Tests und Freigabe bleiben der Engpass. Quelle: Demirer, Musolff und Yang 2026, NBER Working Paper 35275 (ohne Peer Review).</figcaption></figure>

**Was die Reviews sagen.** Ein systematisches Review von 45 Studien wertete 63,5% der Ergebnisse als positiv. Bei statistisch geprüften Ergebnissen sinkt das auf 53,9% und 13,2% sind sogar negativ. Produktivität wird so unterschiedlich gemessen, dass Studien oft nur in der Richtung vergleichbar sind, nicht in der Größe ([Wittig, Mailach und Siegmund 2026](https://arxiv.org/abs/2611.21632)). Ein zweites Review von 37 begutachteten Studien kommt zu einem ähnlich gemischten Bild ([Mohamed, Assi und Guizani 2026](https://arxiv.org/abs/2507.03156)).

**Bedeutung für die Frage:** Der Zeitgewinn ist bei kleinen, neuen und klar abgegrenzten Aufgaben am größten. Je größer, älter und kritischer die Software, desto kleiner oder sogar negativ der Effekt. Zudem überschätzen Nutzer ihren eigenen Gewinn systematisch.

## Qualität, Sicherheit und Wartung

KI Code ist nicht automatisch schlechter, aber nur so sicher und wartbar wie die Person, die ihn prüft. Ohne diese Expertise häufen sich Risiken unsichtbar an.

**Sicherheit.** Von 1.689 Programmen, die Copilot 2021 für sicherheitsrelevante Szenarien schrieb, enthielten rund 40% eine Schwachstelle aus den bekannten CWE Top 25 ([Pearce et al. 2025](https://doi.org/10.1145/3610721)). In einer Nutzerstudie mit 47 Teilnehmenden schrieben Personen mit KI Assistent weniger sicheren Code und waren zugleich häufiger überzeugt, dass ihr Code sicher sei ([Perry et al. 2023](https://doi.org/10.1145/3576915.3623157)). Diese Kombination aus mehr Fehlern und mehr Selbstvertrauen ist genau das Risiko für ein Unternehmen ohne eigenen Entwickler. Welche Lücken in der Praxis am häufigsten auftauchen, lesen Sie in [Mit KI gebaute Software: die fünf Risiken](/de/blog/software-built-with-ai).

**Wartbarkeit.** Ein präregistriertes Experiment mit 151 Teilnehmenden ließ eine zweite Gruppe von Entwicklern auf Code weiterbauen, der mit oder ohne KI geschrieben war. Es gab keinen signifikanten Unterschied darin, wie leicht dieser Code zu warten war ([Borg et al. 2026](https://doi.org/10.1007/s10664-026-10889-1)). Wichtig: Der ursprüngliche Code stammte von erfahrenen Entwicklern, die den KI Output selbst beurteilten. Das Ergebnis sagt also nichts über Code, den jemand ohne Programmierkenntnisse generiert.

**Wartung als Kostenfaktor.** Klassische Forschung zur Softwarewartung zeigt, dass Wartung mindestens die Hälfte des gesamten Aufwands über die Lebensdauer einer Software beansprucht (Lientz und Swanson 1980). KI senkt vor allem die Kosten der ersten Version. Updates, Sicherheitspatches, sich ändernde Schnittstellen und neue Wünsche bleiben. Dort liegt der größte Teil der Rechnung.

**Bedeutung für die Frage:** Ein Unternehmen, das selbst mit KI baut, holt sich die Baukosten ins Haus, aber auch das volle Sicherheits und Wartungsrisiko. Am größten ist dieses Risiko bei Software mit personenbezogenen Daten, Zahlungen oder Schnittstellen zu anderen Systemen.

## Fähigkeiten und Verständnis des eigenen Codes

Wer der KI das Denken überlässt, versteht die eigene Software schlechter. Das trifft den Kern des Eigenbaus: Jemand muss den Code später lesen, debuggen und anpassen können.

In einem RCT mit 52 überwiegend jungen Engineers lernten die Teilnehmenden eine neue Programmierbibliothek, mit oder ohne KI. Die KI Gruppe war im Schnitt nicht signifikant schneller, schnitt aber in einem Test zu Verständnis, Code lesen und Debugging 15,4% schlechter ab (Cohen's d 0,74; p 0,01). Wer alles an die KI delegierte, schnitt am schlechtesten ab. Wer die KI nutzte, um Erklärungen zu erfragen oder generierten Code zuerst zu verstehen, behielt den Lerneffekt weitgehend ([Shen und Tamkin 2026](https://arxiv.org/abs/2601.20245), Preprint).

Das passt zum METR Befund, dass selbst erfahrene Entwickler ihren Gewinn durch KI überschätzen ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)). Eine zusätzliche Erkenntnis aus der Forschung zu professionellen Entwicklern: Sie lassen KI Agenten nicht blind arbeiten, sondern steuern und prüfen sie Schritt für Schritt ([Huang et al. 2025](https://arxiv.org/abs/2512.14012), Preprint).

**Bedeutung für die Frage:** KI verlagert die nötige Expertise vom Schreiben zum Beurteilen. Einem Unternehmen ohne jemanden, der Code beurteilen kann, fehlt genau die Fähigkeit, die KI nicht ersetzt.

## Make or Buy: was die Forschung zum IT Outsourcing sagt

Outsourcing führt in 63% der untersuchten Fälle zu positiven Ergebnissen, der Erfolg hängt aber weniger vom Anbieter ab als davon, wie gut der Kunde die Zusammenarbeit steuert.

Das umfassendste Review bündelt 1.170 Befunde aus 257 empirischen Artikeln zum IT Outsourcing ([Lacity, Yan und Khan 2017](https://doi.org/10.24251/HICSS.2017.632)). Die wichtigsten Muster:

| Faktor | Richtung | Konsistenz in den Studien |
|---|---|---|
| Kostensenkung als Motiv | Für Auslagern | 47 von 50 Befunden |
| Kritische Rolle des Systems für das Unternehmen | Für intern halten | 12 von 17 |
| Starke Verflechtung mit anderen Systemen | Für intern halten | 5 von 5 |
| Hohe Transaktionskosten | Für intern halten | 11 von 13 |
| Kommunikation zwischen Kunde und Anbieter | Besseres Ergebnis | 14 von 14 |
| Wissensaustausch | Besseres Ergebnis | 21 von 23 |
| Vertrauen | Besseres Ergebnis | 13 von 16 |
| Lieferanten und Vertragsmanagement durch den Kunden | Besseres Ergebnis | 14 von 14 und 11 von 11 |
| Technische Kompetenz des Anbieters | Besseres Ergebnis | 15 von 17 |
| Hohe Unsicherheit über das Benötigte | Schlechteres Ergebnis | 14 von 20 |
| Schwer messbare Leistungen | Schlechteres Ergebnis | 6 von 9 |

Die Autoren warnen selbst, dass dies keine formale Metaanalyse ist und viele Studien qualitativ sind. Dennoch ist das Muster seit ihrem vorigen Review konsistent ([Lacity et al. 2010](https://doi.org/10.1057/jit.2010.21)).

**Was ändert KI daran?** Die Theorie sagt: Behalte intern, was kritisch und stark verflochten ist, lagere aus, was abgegrenzt und messbar ist. KI senkt die Baukosten, nicht aber die Transaktionskosten für Spezifizieren, Prüfen und Warten. Die bleiben, ob Sie selbst bauen oder auslagern.

**Bedeutung für die Frage:** Die Wahl ist nicht schwarz oder weiß. Outsourcing funktioniert am besten, wenn der Kunde selbst genug versteht, um den Partner zu steuern, und wenn Vereinbarungen zu Eigentum, Wissenstransfer und Wartung klar sind.

## Software von Menschen, die keine Entwickler sind

Dass Mitarbeitende selbst Software bauen, ist nicht neu: erst mit Excel und Access, dann mit Low Code Plattformen und jetzt mit Vibe Coding. Die Forschung zu diesen früheren Wellen zeigt jedes Mal dasselbe: schneller Gewinn für den Nutzer, versteckte Risiken für die Organisation.

**Tabellenkalkulationen.** Die Forschung zu Fehlern in Tabellenkalkulationen ist sich einig: Fehler sind häufig, auch in Modellen, auf die sich Entscheidungen stützen. Die Ersteller unterschätzen zudem, wie häufig ([Panko 1998](https://doi.org/10.4018/joeuc.1998040102)).

**Low Code und Citizen Development.** Ein systematisches Review wissenschaftlicher und praxisnaher Quellen zum Citizen Development nennt neben Tempo und Nähe zur Arbeit auch Governance, Qualität, Sicherheit und Plattformabhängigkeit als wiederkehrende Themen ([Binzer und Winkler 2022](https://doi.org/10.1007/978-3-031-20706-8_17)).

**Vibe Coding.** Ein Review von 101 Praxisquellen beschreibt ein Paradox zwischen Tempo und Qualität: Nutzer bauen schnell etwas Funktionierendes, doch der Code wird oft weder gelesen noch getestet und Probleme tauchen später auf ([Fawzy, Tahir und Blincoe 2026](https://doi.org/10.1145/3786583.3786866)). Da es sich um graue Literatur handelt (Blogs, Foren, Videos), ist das Evidenzniveau niedrig bis mittel.

**Bedeutung für die Frage:** KI senkt die Schwelle zum Eigenbau so stark wie nie, die Lehren aus Tabellenkalkulationen und Low Code gelten aber weiterhin. Für einen Prototyp oder ein internes Hilfsmittel ist das akzeptabel. Für Software, auf die sich Kunden, Rechnungen oder Produktion stützen, nicht.

## Wann selbst bauen, wann auslagern

Die Evidenz zeigt nicht auf eine einzige Antwort, sondern auf eine Wahl je Anwendung. Je kritischer und verflochtener die Software, desto stärker das Argument für einen Partner.

| Situation | Empfehlung | Begründung laut Literatur |
|---|---|---|
| Prototyp, Demo oder einmalige Analyse | Selbst mit KI bauen | Größter Zeitgewinn bei kleinen, neuen Aufgaben; Fehler haben wenig Folgen |
| Internes Hilfsmittel ohne Kundendaten, wenige Nutzer | Selbst bauen, mit festem Verantwortlichen | Vertretbares Risiko; die Lehren aus Tabellenkalkulationen und Low Code gelten weiter |
| Software mit personenbezogenen Daten, Zahlungen oder Kundenzugang | Partner oder mindestens ein externes Review | Viele Schwachstellen in KI Code und Selbstüberschätzung bei Nutzern |
| Geschäftskritischer Kern (CRM, Angebote, Planung, Produktion) | Partner, mit Eigentum am Code beim Unternehmen | Kritische und verflochtene Systeme verlangen Expertise und Kontinuität; Wartung ist der größte Kostenpunkt |
| Schnittstellen zwischen mehreren Systemen | Partner | Verflechtung erhöht Transaktionskosten und Risiko |
| Unternehmen mit eigenem Entwickler | Selbst mit KI bauen, mit Review und Tests | KI stärkt, wer Code beurteilen kann; Gewinn am größten bei Junioren unter Anleitung |

**Ein hybrides Modell passt am besten zur Evidenz.** Das Unternehmen bleibt Eigentümer von Code und Wissen und behält so die strategische Kontrolle, die die Make or Buy Literatur empfiehlt. Ein Partner liefert die Expertise, die KI nicht ersetzt: Architektur, Sicherheit, Review und Wartung. Kleine Anpassungen kann das Unternehmen selbst mit KI vornehmen, innerhalb des Rahmens, den der Partner absichert.

**Voraussetzungen für erfolgreiches Outsourcing:** klare Kommunikation, Wissensaustausch, ein Vertrag mit klaren Vereinbarungen zu Eigentum und Wartung und jemand auf Kundenseite, der die Zusammenarbeit aktiv steuert.

<div style="margin:2.5rem 0;padding:1.5rem 1.75rem;border-radius:0.75rem;background:#E9F3EE;border:1px solid #C7EBD8">
  <strong style="display:block;font-size:1.15rem;color:#16233D;margin-bottom:0.4rem">Unsicher zwischen Eigenbau und Auslagern?</strong>
  <p style="margin:0 0 1rem;color:#5B667C"><span class="brand-mark">semanu</span> baut <a href="/de/services/business-software">maßgeschneiderte Unternehmenssoftware</a> mit KI als Motor. Sie bleiben Eigentümer des Codes, wir kümmern uns um Architektur, Sicherheit und Wartung. Erzählen Sie uns, was Sie bauen möchten. Gemeinsam legen wir fest, was Sie selbst machen und was besser bei einem Partner liegt. Denken Sie an ein <a href="/de/services/custom-erp">individuelles ERP</a>? Den Richtpreis dafür berechnen Sie sofort selbst.</p>
  <a href="/de/contact"><strong>Kontakt aufnehmen →</strong></a>
</div>

## Grenzen und offene Fragen

- **Kein direkter Vergleich.** Keine Studie misst bei KMU, was der Eigenbau mit KI im Vergleich zum Auslagern bringt. Die Schlussfolgerungen verbinden Forschung zu KI Produktivität, Codequalität und IT Outsourcing.
- **Die Probanden sind Entwickler.** Fast alle KI Studien testen professionelle Programmierer. Für Menschen ohne Programmiererfahrung sind die Risiken vermutlich größer, das ist aber kaum gemessen.
- **Die Tools ändern sich schnell.** Die meisten RCTs nutzen Tools aus 2023 bis Anfang 2025. Neuere Agenten schneiden vielleicht besser ab und die Folgestudie von METR weist in diese Richtung; die großen Datensätze aus 2026 zeigen aber, dass auch sie bei Review und Freigabe hängen bleiben.
- **Kurze Frist.** Rund 76% der Studien messen nur einmal. Zu den Kosten von KI Code nach drei bis fünf Jahren Wartung gibt es noch keine starke Evidenz.
- **Die Outsourcing Forschung stammt aus der Zeit vor KI.** Die obigen Faktoren sind robust, ob KI das Gleichgewicht zwischen intern und extern verschiebt, ist aber noch nicht empirisch geprüft.

## Häufige Fragen

**Ist der Eigenbau mit KI günstiger als Auslagern?**
Für die erste Version oft schon. Wartung beansprucht jedoch mindestens die Hälfte des gesamten Aufwands über die Lebensdauer einer Software und dieser Teil wird durch KI kaum günstiger. Für einfache, unkritische Tools lohnt sich der Eigenbau. Für geschäftskritische Software selten.

**Wie viel schneller arbeiten Entwickler mit KI?**
Das hängt stark von der Aufgabe ab. Feldexperimente fanden 26% mehr erledigte Aufgaben und Labortests bis zu 56% Zeitgewinn. Erfahrene Entwickler in großen, bestehenden Codebasen waren in einer randomisierten Studie dagegen 19% langsamer mit Tools von Anfang 2025. Eine Folgestudie von 2026 deutet vorsichtig auf eine Beschleunigung hin.

**Ist Code von KI weniger sicher?**
In einer Analyse von 2021 mit 1.689 Programmen für sicherheitsrelevante Aufgaben enthielten rund 40% eine bekannte Schwachstelle. Nutzer eines KI Assistenten schrieben in einem Experiment weniger sicheren Code und waren zugleich häufiger überzeugt, dass er sicher sei. Ein Review durch jemanden mit Expertise bleibt nötig.

**Was ist ein hybrides Modell?**
Das Unternehmen bleibt Eigentümer von Code und Wissen. Ein Partner übernimmt Architektur, Sicherheit, Review und Wartung. Kleine Anpassungen kann das Unternehmen selbst mit KI vornehmen, innerhalb des Rahmens, den der Partner absichert.

## Quellen

**KI und Produktivität**

- Becker, J., Rush, N. et al. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. [arXiv 2507.09089](https://arxiv.org/abs/2507.09089). Folgestudie: We are Changing our Developer Productivity Experiment Design, METR, 2026. [metr.org](https://metr.org/blog/2026-02-24-uplift-update/)
- Cui, Z. K., Demirer, M., Jaffe, S., Musolff, L., Peng, S. und Salz, T. (2026). The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers. Management Science. [doi 10.1287/mnsc.2025.00535](https://doi.org/10.1287/mnsc.2025.00535)
- Demirer, M., Musolff, L. und Yang (2026). NBER Working Paper 35275. [nber.org/papers/w35275](https://www.nber.org/papers/w35275)
- DORA (2024). Accelerate State of DevOps Report 2024. Google Cloud. [dora.dev](https://dora.dev/research/2024/dora-report/)
- Paradis, E., Grey, K. et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. [arXiv 2410.12944](https://arxiv.org/abs/2410.12944)
- Peng, S., Kalliamvakou, E. et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)

**Qualität, Sicherheit und Fähigkeiten**

- Borg, M., Hewett, D., Hagatulah, N. et al. (2026). Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability. Empirical Software Engineering. [doi 10.1007/s10664-026-10889-1](https://doi.org/10.1007/s10664-026-10889-1)
- Huang, R., Reyna, A. et al. (2025). Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025. [arXiv 2512.14012](https://arxiv.org/abs/2512.14012)
- Pearce, H., Ahmad, B., Tan, B. et al. (2025). Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions. Communications of the ACM. [doi 10.1145/3610721](https://doi.org/10.1145/3610721)
- Perry, N., Srivastava, M., Kumar, D. und Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? ACM CCS. [doi 10.1145/3576915.3623157](https://doi.org/10.1145/3576915.3623157)
- Shen, J. H. und Tamkin, A. (2026). How AI Impacts Skill Formation. [arXiv 2601.20245](https://arxiv.org/abs/2601.20245)

**Systematische Reviews**

- Geruslu, V., Aliyeva, Z. et al. (2026). Factors Influencing the Quality of AI-Generated Code: A Synthesis of Empirical Evidence. [arXiv 2603.25146](https://arxiv.org/abs/2603.25146)
- Mohamed, A., Assi, M. und Guizani, M. (2026). The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study. ACM TOSEM. [arXiv 2507.03156](https://arxiv.org/abs/2507.03156)
- Sergeyuk, A., Zakharov, I. et al. (2026). Human-AI Experience in Integrated Development Environments: A Systematic Literature Review. Empirical Software Engineering 31, 55. [arXiv 2503.06195](https://arxiv.org/abs/2503.06195)
- Wittig, A., Mailach, A. und Siegmund, J. (2026). Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity. ASE 2026. [arXiv 2611.21632](https://arxiv.org/abs/2611.21632)

**Outsourcing und Software von Nichtentwicklern**

- Binzer, B. und Winkler, T. J. (2022). Democratizing Software Development: A Systematic Multivocal Literature Review and Research Agenda on Citizen Development. [doi 10.1007/978-3-031-20706-8_17](https://doi.org/10.1007/978-3-031-20706-8_17)
- Fawzy, A., Tahir, A. und Blincoe, K. (2026). Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook, a Grey Literature Review. [doi 10.1145/3786583.3786866](https://doi.org/10.1145/3786583.3786866)
- Lacity, M. C., Khan, S., Yan, A. und Willcocks, L. P. (2010). A Review of the IT Outsourcing Empirical Literature and Future Research Directions. Journal of Information Technology. [doi 10.1057/jit.2010.21](https://doi.org/10.1057/jit.2010.21)
- Lacity, M. C., Yan, A. und Khan, S. A. (2017). Review of 23 Years of Empirical Research on Information Technology Outsourcing Decisions and Outcomes. Proceedings of the 50th Hawaii International Conference on System Sciences. [doi 10.24251/HICSS.2017.632](https://doi.org/10.24251/HICSS.2017.632)
- Lientz, B. P. und Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
- Panko, R. R. (1998). What We Know About Spreadsheet Errors. Journal of End User Computing. [doi 10.4018/joeuc.1998040102](https://doi.org/10.4018/joeuc.1998040102)

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Ist der Eigenbau mit KI günstiger als Auslagern?","acceptedAnswer":{"@type":"Answer","text":"Für die erste Version oft schon. Wartung beansprucht jedoch mindestens die Hälfte des gesamten Aufwands über die Lebensdauer einer Software und dieser Teil wird durch KI kaum günstiger. Für einfache, unkritische Tools lohnt sich der Eigenbau. Für geschäftskritische Software selten."}},{"@type":"Question","name":"Wie viel schneller arbeiten Entwickler mit KI?","acceptedAnswer":{"@type":"Answer","text":"Das hängt stark von der Aufgabe ab. Feldexperimente fanden 26% mehr erledigte Aufgaben und Labortests bis zu 56% Zeitgewinn. Erfahrene Entwickler in großen, bestehenden Codebasen waren in einer randomisierten Studie dagegen 19% langsamer mit Tools von Anfang 2025. Eine Folgestudie von 2026 deutet vorsichtig auf eine Beschleunigung hin."}},{"@type":"Question","name":"Ist Code von KI weniger sicher?","acceptedAnswer":{"@type":"Answer","text":"In einer Analyse von 2021 mit 1.689 Programmen für sicherheitsrelevante Aufgaben enthielten rund 40% eine bekannte Schwachstelle. Nutzer eines KI Assistenten schrieben in einem Experiment weniger sicheren Code und waren zugleich häufiger überzeugt, dass er sicher sei. Ein Review durch jemanden mit Expertise bleibt nötig."}},{"@type":"Question","name":"Was ist ein hybrides Modell?","acceptedAnswer":{"@type":"Answer","text":"Das Unternehmen bleibt Eigentümer von Code und Wissen. Ein Partner übernimmt Architektur, Sicherheit, Review und Wartung. Kleine Anpassungen kann das Unternehmen selbst mit KI vornehmen, innerhalb des Rahmens, den der Partner absichert."}}]}
</script>
