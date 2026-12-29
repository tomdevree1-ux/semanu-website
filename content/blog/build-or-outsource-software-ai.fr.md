---
title: "Développer avec l'IA ou externaliser ?"
description: "Faut-il développer son logiciel d'entreprise soi-même avec l'IA ou l'externaliser ? Revue de 21 sources sur vitesse, sécurité, maintenance et make or buy."
date: "2027-01-02"
updated: "2027-01-02"
author: "Tom de Vree"
authorImage: "/team/tom.png"
cover: "/blog/build-or-outsource-software-ai-cover.jpg"
coverAlt: "Statue du Penseur de Rodin dans un jardin, le menton posé sur la main"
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

Nous avons examiné s'il est rentable en 2027 de développer son logiciel d'entreprise soi-même avec l'IA ou de le faire développer. Nous nous sommes appuyés pour cela sur 21 sources différentes : expériences randomisées, revues systématiques et vingt ans de recherche sur l'externalisation informatique. Voici nos conclusions, en toute honnêteté.

<p class="blog-tldr"><strong>En bref :</strong> les outils d'IA rendent l'écriture du code moins chère, mais pas sa spécification, sa vérification, sa sécurisation ni sa maintenance. Ce sont précisément ces tâches qui déterminent si le développement en interne est rentable. Pour des solutions simples, développer soi-même avec l'IA se défend. Pour un logiciel critique avec des données clients, des intégrations et une longue durée de vie, les preuves plaident pour un partenaire ou pour un modèle hybride dans lequel vous restez propriétaire du code et un partenaire assure la qualité, la sécurité et la maintenance.</p>

## L'essentiel en cinq points

1. **Le gain de vitesse est réel mais dépend fortement du contexte.**<br>Des expériences de terrain randomisées auprès de 4 867 développeurs constatent 26 % de tâches achevées en plus avec l'IA. Une étude randomisée avec des développeurs expérimentés dans des applications existantes constate au contraire un ralentissement de 19 % avec des outils du début de 2025. La suite publiée en 2026 suggère prudemment une accélération.
2. **Plus de code ne signifie pas plus de logiciels qui fonctionnent.**<br>Chez plus de 500 000 développeurs, le volume de code a augmenté jusqu'à 240 % mais le nombre de vraies mises en production de 30 % seulement. La revue, les tests et la mise en production restent le goulot d'étranglement.
3. **La sécurité exige de l'expertise.**<br>Dans un test de 2021 portant sur des tâches sensibles en matière de sécurité, environ 40 % du code de l'IA contenait une vulnérabilité. Ceux qui travaillent avec l'IA écrivent plus souvent du code non sécurisé et pensent en même temps plus souvent que leur code est sûr.
4. **La compréhension baisse quand l'IA réfléchit à votre place.**<br>Ceux qui font générer du code sans le comprendre obtiennent des résultats nettement plus faibles en compréhension et en débogage.
5. **L'externalisation réussit ou échoue selon les capacités du client lui-même.**<br>Vingt ans de recherche sur l'externalisation informatique montrent que les bons résultats dépendent de la gestion des fournisseurs, de la gestion des contrats, de la communication et de la confiance. Les systèmes critiques et fortement imbriqués restent plus souvent en interne.

Il n'existe toutefois encore aucune étude qui mesure ce choix directement dans les PME. Notre conclusion est donc une synthèse de recherches voisines.

## Question de recherche et périmètre

**Question de recherche :** les entreprises doivent-elles développer leur logiciel elles-mêmes avec des outils d'IA ou ont-elles intérêt à le confier à un partenaire spécialisé ?

La question se décompose en cinq sous-questions, chacune avec son propre courant de recherche :

- Combien plus vite développe-t-on un logiciel avec des outils d'IA ?
- Qu'advient-il de la qualité, de la sécurité et de la maintenance ?
- Les gens comprennent-ils encore le code qu'ils créent avec l'IA ?
- Que dit la recherche sur le make or buy et l'externalisation informatique sur les conditions de réussite de l'externalisation ?
- Que savons-nous des logiciels construits par des personnes qui ne sont pas développeurs ?

**Périmètre :** l'étude porte sur les logiciels d'entreprise sur mesure (portails, configurateurs, outils internes, intégrations), pas sur les progiciels standard. Les outils d'IA sont des assistants de codage, des éditeurs de code IA et des agents qui écrivent du code de façon autonome. Le point de départ est une PME sans équipe de développement interne.

## Méthode et critères de qualité

Nous avons cherché largement dans les bases de données scientifiques et les serveurs de prépublications (ACM, IEEE, Springer, Elsevier, INFORMS, arXiv, NBER) ainsi que dans la littérature professionnelle. Une étude n'est retenue que si elle remplit au moins un de ces critères :

- **Essai randomisé contrôlé (RCT)** avec un groupe témoin et des résultats objectifs.
- **Publication évaluée par les pairs** dans une revue ou une conférence reconnue.
- **Revue systématique** avec une méthode de recherche et de sélection explicite.
- **Étude observationnelle à grande échelle** avec une méthode transparente, même sans évaluation par les pairs (explicitement signalée).

Les rapports d'éditeurs d'outils d'IA ou d'analyse de code, les blogs et les enquêtes sont exclus si la méthode n'est pas publique. Les études auxquelles un éditeur a participé ne comptent que si leur méthode est publique. Le tableau indique alors le nom de l'éditeur.

| Source | Type | Taille | Niveau de preuve |
|---|---|---|---|
| Cui et al. 2026 (avec Microsoft), Management Science | 3 RCT de terrain | 4 867 développeurs | Élevé |
| Becker et al. 2025 (METR) | RCT | 16 développeurs expérimentés, 246 tâches | Élevé, petit échantillon |
| Peng et al. 2023 (GitHub et Microsoft) | RCT en laboratoire | 95 développeurs | Élevé, une tâche artificielle |
| Paradis et al. 2024 (Google) | RCT | 96 ingénieurs | Élevé, prépublication |
| Borg et al. 2026, Empirical Software Engineering | Expérience préenregistrée | 151 participants | Élevé |
| Shen et Tamkin 2026 (Anthropic) | RCT | 52 ingénieurs | Élevé, prépublication |
| Perry et al. 2023, ACM CCS | Étude utilisateurs | 47 participants | Élevé |
| Pearce et al. 2022, IEEE S&P (CACM 2025) | Analyse systématique de code | 1 689 programmes | Élevé |
| Demirer, Musolff et Yang 2026, NBER | Observationnelle | ±500 000 développeurs | Moyen, non évaluée par les pairs |
| DORA 2024 (Google) | Enquête avec modèle statistique | ±3 000 répondants | Moyen |
| Wittig, Mailach et Siegmund 2026 | Revue systématique | 45 études | Élevé |
| Mohamed, Assi et Guizani 2026, ACM TOSEM | Revue systématique | 37 études | Élevé |
| Sergeyuk et al. 2026 | Revue systématique | 90 études | Élevé |
| Geruslu et Aliyeva 2026 | Revue systématique | 24 études | Moyen, prépublication |
| Lacity, Yan et Khan 2017, HICSS | Revue systématique | 1 170 constats | Élevé |
| Fawzy, Tahir et Blincoe 2026 | Revue de littérature grise | 101 sources | Faible à moyen |

## Productivité des outils de codage IA

Les outils d'IA accélèrent les tâches de programmation bien délimitées d'environ 20 à 55 %, mais pour des développeurs expérimentés dans de grandes bases de code existantes, l'effet peut se transformer en ralentissement. Le contexte compte plus que l'outil.

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 315" role="img" aria-labelledby="bo-g1t bo-g1d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g1t">Plus rapide avec l'IA ? Cela dépend du contexte</title><desc id="bo-g1d">Peng 2023 : 56 % plus rapide. Cui 2026 : 26 % de tâches achevées en plus. Paradis 2024 : environ 21 % plus rapide. Shen et Tamkin 2026 : pas de différence significative. Becker 2025 (METR) : 19 % plus lent avec des outils du début de 2025, alors que les développeurs pensaient être 20 % plus rapides.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Plus rapide avec l'IA ? Cela dépend du contexte</text><text x="0" y="38" font-size="12" fill="#5B667C">Effet sur le rythme par étude, en pourcentage</text><g stroke="#E3E8F0" stroke-width="1"><line x1="260" y1="56" x2="260" y2="290"/><line x1="420" y1="56" x2="420" y2="290"/><line x1="500" y1="56" x2="500" y2="290"/><line x1="580" y1="56" x2="580" y2="290"/></g><line x1="340" y1="56" x2="340" y2="290" stroke="#16233D" stroke-width="1.5"/><g font-size="11" fill="#8A94A8" text-anchor="middle"><text x="260" y="306">−20 %</text><text x="340" y="306">0</text><text x="420" y="306">+20 %</text><text x="500" y="306">+40 %</text><text x="580" y="306">+60 %</text></g><g font-size="12.5" fill="#16233D"><text x="0" y="80" font-weight="600">Tâche en labo, 95 développeurs</text><text x="0" y="96" font-size="11" fill="#8A94A8">Peng et al. 2023</text><text x="0" y="126" font-weight="600">Expériences de terrain, 4 867 dév.</text><text x="0" y="142" font-size="11" fill="#8A94A8">Cui et al. 2026, plus de tâches achevées</text><text x="0" y="172" font-weight="600">Google, 96 ingénieurs</text><text x="0" y="188" font-size="11" fill="#8A94A8">Paradis et al. 2024</text><text x="0" y="218" font-weight="600">Ingénieurs juniors, nouvelle bibliothèque</text><text x="0" y="234" font-size="11" fill="#8A94A8">Shen et Tamkin 2026</text><text x="0" y="264" font-weight="600">Développeurs expérimentés, leur code</text><text x="0" y="280" font-size="11" fill="#8A94A8">Becker et al. 2025 (METR), outils début 2025</text><rect x="340" y="70" width="224" height="22" fill="#0A7359"/><text x="570" y="86" font-weight="700" fill="#0A7359">+56 %</text><rect x="340" y="116" width="104" height="22" fill="#0A7359"/><text x="450" y="132" font-weight="700" fill="#0A7359">+26 %</text><rect x="340" y="162" width="84" height="22" fill="#0A7359" opacity=".55"/><text x="430" y="178" font-weight="700" fill="#0A7359">+21 %</text><circle cx="340" cy="219" r="5" fill="#fff" stroke="#16233D" stroke-width="1.5"/><text x="352" y="224" fill="#5B667C">non significatif</text><rect x="264" y="254" width="76" height="22" fill="#16233D"/><text x="270" y="270" font-weight="700" fill="#FFFFFF">−19 %</text><line x1="420" y1="250" x2="420" y2="280" stroke="#16233D" stroke-width="1.5" stroke-dasharray="3 3"/><text x="427" y="270" font-size="11.5" fill="#16233D">pensaient +20 %</text></g></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Les études ne mesurent pas toutes la même chose (temps par tâche ou nombre de tâches achevées), comparez donc surtout la direction. La barre plus claire a une large marge d'incertitude.</figcaption></figure>

**Effets positifs.** Dans une expérience en laboratoire, des développeurs utilisant Copilot ont été 56 % plus rapides sur une tâche bien délimitée, un serveur HTTP en JavaScript ([Peng et al. 2023](https://arxiv.org/abs/2302.06590)). Trois expériences de terrain chez Microsoft, Accenture et une entreprise du Fortune 100, avec au total 4 867 développeurs, ont constaté 26 % de tâches achevées en plus, avec le gain le plus important chez les juniors et les nouvelles recrues ([Cui et al. 2026](https://doi.org/10.1287/mnsc.2025.00535)). Un RCT avec 96 ingénieurs de Google a abouti à environ 21 % plus vite, avec une large marge d'incertitude ([Paradis et al. 2024](https://arxiv.org/abs/2410.12944)).

**Effets négatifs.** Dans l'étude METR, 16 développeurs open source expérimentés ont travaillé sur 246 vraies tâches dans leurs propres projets de 1,1 million de lignes de code en moyenne. Avec l'IA, les tâches ont pris 19 % de temps en plus. Avant, ils s'attendaient à gagner 24 % de temps et après, ils pensaient toujours avoir été 20 % plus rapides. Moins de 44 % des propositions de l'IA ont été acceptées et environ 9 % du temps a servi à vérifier et nettoyer la production de l'IA ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)).

**La suite de 2026.** En août 2025, METR a lancé une nouvelle étude avec 57 développeurs, plus de 800 tâches et des outils plus récents. Les dix participants de la première étude ont cette fois été environ 18 % plus rapides avec l'IA, les nouveaux participants 4 %. Dans les deux groupes, la marge d'incertitude n'exclut pas un ralentissement allant jusqu'à 9 %. METR parle elle-même de preuves faibles : des développeurs qui ne veulent plus travailler sans IA ont abandonné ou ont mis des tâches de côté. Le gain réel est donc peut-être plus élevé ([METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)). Nous suivons ces recherches et mettrons cet article à jour dès que de meilleurs chiffres seront disponibles.

**Du code au logiciel qui fonctionne.** Chez plus de 500 000 développeurs GitHub, les commits ont augmenté de 30 % (autocomplétion) jusqu'à 240 % (agents autonomes). L'effet tombe à 80 % au niveau des projets et à 30 % pour le nombre de mises en production. Beaucoup plus de nouvelles applications sont apparues mais l'usage total n'a pas augmenté ([Demirer, Musolff et Yang 2026](https://www.nber.org/papers/w35275), document de travail, non évalué par les pairs). Au niveau des équipes, DORA 2024 a constaté que 25 % d'usage de l'IA en plus va de pair avec 1,5 % de débit de livraison en moins et 7,2 % de stabilité en moins ([DORA 2024](https://dora.dev/research/2024/dora-report/)).

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 240" role="img" aria-labelledby="bo-g2t bo-g2d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g2t">Plus de code n'est pas plus de logiciel</title><desc id="bo-g2d">Chez plus de 500 000 développeurs utilisant des agents IA autonomes : commits +240 %, projets +80 %, mises en production +30 %.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Plus de code n'est pas plus de logiciel</text><text x="0" y="38" font-size="12" fill="#5B667C">Hausse chez les développeurs qui utilisent des agents IA autonomes, plus de 500 000 développeurs</text><g font-size="13" fill="#16233D"><text x="0" y="86" font-weight="600">Commits</text><text x="0" y="102" font-size="11" fill="#8A94A8">code écrit</text><rect x="170" y="72" width="420" height="30" fill="#0A7359" opacity="1"/><text x="598" y="93" font-size="16" font-weight="700" fill="#0A7359">+240 %</text><text x="0" y="146" font-weight="600">Projets</text><text x="0" y="162" font-size="11" fill="#8A94A8">nouveaux projets</text><rect x="170" y="132" width="140" height="30" fill="#0A7359" opacity=".7"/><text x="318" y="153" font-size="16" font-weight="700" fill="#0A7359">+80 %</text><text x="0" y="206" font-weight="600">Mises en production</text><text x="0" y="222" font-size="11" fill="#8A94A8">logiciel mis en ligne</text><rect x="170" y="192" width="53" height="30" fill="#16233D" opacity="1"/><text x="231" y="213" font-size="16" font-weight="700" fill="#16233D">+30 %</text></g><line x1="170" y1="62" x2="170" y2="230" stroke="#16233D" stroke-width="1.5"/></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">La revue, les tests et la mise en production restent le goulot d'étranglement. Source : Demirer, Musolff et Yang 2026, document de travail NBER 35275 (non évalué par les pairs).</figcaption></figure>

**Ce que disent les revues.** Une revue systématique de 45 études a classé 63,5 % des résultats comme positifs. Parmi les résultats testés statistiquement, ce chiffre tombe à 53,9 % et 13,2 % sont même négatifs. La productivité est mesurée de tant de façons que les études ne sont souvent comparables qu'en direction, pas en ampleur ([Wittig, Mailach et Siegmund 2026](https://arxiv.org/abs/2611.21632)). Une deuxième revue de 37 études évaluées par les pairs aboutit à un tableau tout aussi mitigé ([Mohamed, Assi et Guizani 2026](https://arxiv.org/abs/2507.03156)).

**Ce que cela signifie :** le gain de vitesse est le plus grand pour les tâches petites, nouvelles et bien délimitées. Plus le logiciel est grand, ancien et critique, plus l'effet est faible, voire négatif. En outre, les utilisateurs surestiment systématiquement leur propre gain.

## Qualité, sécurité et maintenance

Le code IA n'est pas automatiquement moins bon, mais il n'est aussi sûr et maintenable que la personne qui le vérifie. Sans cette expertise, les risques s'accumulent sans qu'on les voie.

**Sécurité.** Sur 1 689 programmes écrits par Copilot en 2021 pour des scénarios sensibles en matière de sécurité, environ 40 % contenaient une vulnérabilité du célèbre CWE top 25 ([Pearce et al. 2025](https://doi.org/10.1145/3610721)). Dans une étude utilisateurs avec 47 participants, les personnes aidées d'un assistant IA ont écrit du code moins sûr et étaient en même temps plus souvent convaincues que leur code était sûr ([Perry et al. 2023](https://doi.org/10.1145/3576915.3623157)). Cette combinaison de plus d'erreurs et de plus d'assurance est précisément le risque pour une entreprise sans développeur interne. Les failles les plus fréquentes en pratique sont détaillées dans [logiciel construit avec l'IA : les cinq risques](/fr/blog/software-built-with-ai).

**Maintenabilité.** Une expérience préenregistrée avec 151 participants a fait poursuivre par un second groupe de développeurs du code écrit avec ou sans IA. Aucune différence significative n'est apparue dans la facilité de maintenance de ce code ([Borg et al. 2026](https://doi.org/10.1007/s10664-026-10889-1)). Point important : le code d'origine venait de développeurs expérimentés qui jugeaient eux-mêmes la production de l'IA. Le résultat ne dit donc rien du code généré par quelqu'un sans connaissances en programmation.

**La maintenance comme poste de coût.** La recherche classique sur la maintenance logicielle montre que la maintenance absorbe au moins la moitié de tout l'effort sur la durée de vie d'un logiciel (Lientz et Swanson 1980). L'IA réduit surtout le coût de la première version. Les mises à jour, les correctifs de sécurité, les intégrations qui changent et les nouvelles demandes restent. C'est là que se trouve la plus grande partie de la facture.

**Ce que cela signifie :** une entreprise qui développe elle-même avec l'IA internalise le coût de développement, mais aussi la totalité du risque de sécurité et de maintenance. Ce risque est le plus élevé pour les logiciels qui traitent des données personnelles, des paiements ou des intégrations avec d'autres systèmes.

## Compétences et compréhension de son propre code

Quand l'IA réfléchit à votre place, vous comprenez moins bien votre propre logiciel. Cela touche au cœur du développement en interne : quelqu'un doit pouvoir lire, déboguer et modifier le code plus tard.

Dans un RCT avec 52 ingénieurs majoritairement juniors, les participants ont appris une nouvelle bibliothèque de programmation, avec ou sans IA. En moyenne, le groupe IA n'a pas été significativement plus rapide mais a obtenu 15,4 % de moins à un test de compréhension, de lecture de code et de débogage (d de Cohen 0,74 ; p 0,01). Ceux qui déléguaient tout à l'IA ont obtenu les moins bons résultats. Ceux qui utilisaient l'IA pour demander des explications ou pour comprendre d'abord le code généré ont largement conservé l'effet d'apprentissage ([Shen et Tamkin 2026](https://arxiv.org/abs/2601.20245), prépublication).

Cela rejoint le constat de METR selon lequel même des développeurs expérimentés surestiment leur gain grâce à l'IA ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)). Un enseignement supplémentaire de la recherche sur les développeurs professionnels : ils ne laissent pas les agents IA travailler à l'aveugle mais les pilotent et les contrôlent étape par étape ([Huang et al. 2025](https://arxiv.org/abs/2512.14012), prépublication).

**Ce que cela signifie :** l'IA déplace l'expertise nécessaire de l'écriture vers le jugement. Une entreprise sans personne capable de juger du code manque précisément de la compétence que l'IA ne remplace pas.

## Make or buy : ce que dit la recherche sur l'externalisation informatique

L'externalisation donne des résultats positifs dans 63 % des cas étudiés, mais le succès dépend moins du fournisseur que de la façon dont le client pilote la collaboration.

La revue la plus complète réunit 1 170 constats issus de 257 articles empiriques sur l'externalisation informatique ([Lacity, Yan et Khan 2017](https://doi.org/10.24251/HICSS.2017.632)). Les principaux schémas :

| Facteur | Effet | Cohérence dans les études |
|---|---|---|
| Réduction des coûts comme motif | En faveur de l'externalisation | 47 constats sur 50 |
| Rôle critique du système pour l'entreprise | En faveur de l'interne | 12 sur 17 |
| Forte imbrication avec d'autres systèmes | En faveur de l'interne | 5 sur 5 |
| Coûts de transaction élevés | En faveur de l'interne | 11 sur 13 |
| Communication entre client et fournisseur | Meilleur résultat | 14 sur 14 |
| Partage des connaissances | Meilleur résultat | 21 sur 23 |
| Confiance | Meilleur résultat | 13 sur 16 |
| Gestion des fournisseurs et des contrats par le client | Meilleur résultat | 14 sur 14 et 11 sur 11 |
| Compétence technique du fournisseur | Meilleur résultat | 15 sur 17 |
| Forte incertitude sur le besoin | Moins bon résultat | 14 sur 20 |
| Performances difficiles à mesurer | Moins bon résultat | 6 sur 9 |

Les auteurs avertissent eux-mêmes qu'il ne s'agit pas d'une méta-analyse formelle et que beaucoup d'études sont qualitatives. Le schéma est toutefois cohérent depuis leur revue précédente ([Lacity et al. 2010](https://doi.org/10.1057/jit.2010.21)).

**Qu'est-ce que l'IA change ?** La théorie dit : gardez en interne ce qui est critique et fortement imbriqué, externalisez ce qui est délimité et mesurable. L'IA réduit le coût de développement, mais pas les coûts de transaction liés à la spécification, à la vérification et à la maintenance. Ceux-là restent, que vous développiez vous-même ou que vous externalisiez.

**Ce que cela signifie :** le choix n'est pas noir ou blanc. L'externalisation fonctionne le mieux quand le client comprend assez pour piloter le partenaire et quand les accords sur la propriété, le transfert de connaissances et la maintenance sont clairs.

## Logiciels créés par des personnes qui ne sont pas développeurs

Que des collaborateurs créent eux-mêmes des logiciels n'est pas nouveau : d'abord avec Excel et Access, puis avec des plateformes low code et maintenant avec le vibe coding. La recherche sur ces vagues précédentes montre chaque fois la même chose : un gain rapide pour l'utilisateur, des risques cachés pour l'organisation.

**Tableurs.** La recherche sur les erreurs dans les tableurs est unanime : les erreurs sont fréquentes, y compris dans les modèles sur lesquels reposent des décisions. Leurs auteurs sous-estiment en outre leur fréquence ([Panko 1998](https://doi.org/10.4018/joeuc.1998040102)).

**Low code et citizen development.** Une revue systématique de sources scientifiques et professionnelles sur le citizen development cite, outre la vitesse et la proximité avec le métier, la gouvernance, la qualité, la sécurité et la dépendance à la plateforme comme thèmes récurrents ([Binzer et Winkler 2022](https://doi.org/10.1007/978-3-031-20706-8_17)).

**Vibe coding.** Une revue de 101 sources professionnelles décrit un paradoxe entre vitesse et qualité : les utilisateurs construisent vite quelque chose qui fonctionne mais le code n'est souvent ni lu ni testé et les problèmes apparaissent plus tard ([Fawzy, Tahir et Blincoe 2026](https://doi.org/10.1145/3786583.3786866)). Comme il s'agit de littérature grise (blogs, forums, vidéos), le niveau de preuve est faible à moyen.

**Ce que cela signifie :** l'IA abaisse plus que jamais le seuil pour créer quelque chose soi-même, mais les leçons des tableurs et du low code restent valables. Pour un prototype ou un outil interne, c'est acceptable. Pour un logiciel sur lequel reposent des clients, des factures ou la production, ça ne l'est pas.

## Quand développer soi-même, quand externaliser

Les preuves ne désignent pas une seule réponse mais un choix par application. Plus le logiciel est critique et imbriqué, plus l'argument en faveur d'un partenaire est fort.

| Situation | Conseil | Pourquoi, selon la littérature |
|---|---|---|
| Prototype, démo ou analyse ponctuelle | Développer soi-même avec l'IA | Gain de vitesse maximal sur les petites tâches nouvelles ; les erreurs ont peu de conséquences |
| Outil interne sans données clients, peu d'utilisateurs | Développer soi-même, avec un responsable attitré | Risque acceptable ; les leçons des tableurs et du low code restent valables |
| Logiciel avec données personnelles, paiements ou accès clients | Partenaire, ou au moins une revue externe | Nombreuses vulnérabilités dans le code IA et excès de confiance chez les utilisateurs |
| Cœur critique de l'entreprise (CRM, devis, planning, production) | Partenaire, avec la propriété du code chez l'entreprise | Les systèmes critiques et imbriqués exigent expertise et continuité ; la maintenance est le premier poste de coût |
| Intégrations entre plusieurs systèmes | Partenaire | L'imbrication augmente les coûts de transaction et le risque |
| Entreprise avec son propre développeur | Développer soi-même avec l'IA, avec revue et tests | L'IA renforce ceux qui savent juger du code ; gain maximal chez les juniors encadrés |

**Un modèle hybride correspond le mieux aux preuves.** L'entreprise reste propriétaire du code et des connaissances et garde ainsi le contrôle stratégique que recommande la littérature sur le make or buy. Un partenaire apporte l'expertise que l'IA ne remplace pas : architecture, sécurité, revue et maintenance. L'entreprise peut faire elle-même de petites modifications avec l'IA, dans le cadre que le partenaire garantit.

**Conditions d'une externalisation réussie :** une communication claire, le partage des connaissances, un contrat avec des accords clairs sur la propriété et la maintenance et quelqu'un côté client qui pilote activement la collaboration.

<div style="margin:2.5rem 0;padding:1.5rem 1.75rem;border-radius:0.75rem;background:#E9F3EE;border:1px solid #C7EBD8">
  <strong style="display:block;font-size:1.15rem;color:#16233D;margin-bottom:0.4rem">Vous hésitez entre développer en interne et externaliser ?</strong>
  <p style="margin:0 0 1rem;color:#5B667C"><span class="brand-mark">semanu</span> développe des <a href="/fr/services/business-software">logiciels d'entreprise sur mesure</a> avec l'IA comme moteur. Vous restez propriétaire du code, nous nous occupons de l'architecture, de la sécurité et de la maintenance. Dites-nous ce que vous voulez construire. Ensemble, nous déterminons ce que vous faites vous-même et ce qui revient plutôt à un partenaire. Vous pensez à un <a href="/fr/services/custom-erp">ERP sur mesure</a> ? Vous en calculez vous-même le prix indicatif.</p>
  <a href="/fr/contact"><strong>Nous contacter →</strong></a>
</div>

## Limites et questions ouvertes

- **Pas de comparaison directe.** Aucune étude ne mesure dans les PME ce que rapporte le développement avec l'IA par rapport à l'externalisation. Les conclusions combinent la recherche sur la productivité de l'IA, la qualité du code et l'externalisation informatique.
- **Les participants sont des développeurs.** Presque toutes les études sur l'IA testent des programmeurs professionnels. Pour des personnes sans expérience de la programmation, les risques sont probablement plus grands mais cela n'a guère été mesuré.
- **Les outils évoluent vite.** La plupart des RCT utilisent des outils de 2023 à début 2025. Les agents plus récents font peut-être mieux et la suite de l'étude METR va dans ce sens ; les données à grande échelle de 2026 montrent toutefois qu'eux aussi bloquent sur la revue et la mise en production.
- **Court terme.** Environ 76 % des études ne mesurent qu'une seule fois. Il n'existe pas encore de preuve solide sur le coût du code IA après trois à cinq ans de maintenance.
- **La recherche sur l'externalisation est antérieure à l'IA.** Les facteurs ci-dessus sont robustes mais on n'a pas encore vérifié empiriquement si l'IA déplace l'équilibre entre interne et externe.

## Questions fréquentes

**Développer soi-même avec l'IA est-il moins cher que d'externaliser ?**
Pour la première version, souvent oui. La maintenance absorbe toutefois au moins la moitié de tout l'effort sur la durée de vie d'un logiciel et l'IA ne rend guère cette partie moins chère. Pour des outils simples et non critiques, développer soi-même est rentable. Pour un logiciel critique, rarement.

**Combien plus vite les développeurs travaillent-ils avec l'IA ?**
Cela dépend fortement de la tâche. Des expériences de terrain constatent 26 % de tâches achevées en plus et des tests en laboratoire jusqu'à 56 % de temps gagné. Dans une étude randomisée, des développeurs expérimentés dans de grandes bases de code existantes ont au contraire été 19 % plus lents avec des outils du début de 2025. Une suite publiée en 2026 suggère prudemment une accélération.

**Le code de l'IA est-il moins sûr ?**
Dans une analyse de 2021 portant sur 1 689 programmes pour des tâches sensibles en matière de sécurité, environ 40 % contenaient une vulnérabilité connue. Dans une expérience, les utilisateurs d'un assistant IA ont écrit du code moins sûr tout en étant plus souvent convaincus qu'il était sûr. Une revue par quelqu'un d'expérimenté reste nécessaire.

**Qu'est-ce qu'un modèle hybride ?**
L'entreprise reste propriétaire du code et des connaissances. Un partenaire assure l'architecture, la sécurité, la revue et la maintenance. L'entreprise peut faire elle-même de petites modifications avec l'IA, dans le cadre que le partenaire garantit.

## Sources

**IA et productivité**

- Becker, J., Rush, N. et al. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. [arXiv 2507.09089](https://arxiv.org/abs/2507.09089). Suite : We are Changing our Developer Productivity Experiment Design, METR, 2026. [metr.org](https://metr.org/blog/2026-02-24-uplift-update/)
- Cui, Z. K., Demirer, M., Jaffe, S., Musolff, L., Peng, S. et Salz, T. (2026). The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers. Management Science. [doi 10.1287/mnsc.2025.00535](https://doi.org/10.1287/mnsc.2025.00535)
- Demirer, M., Musolff, L. et Yang (2026). NBER Working Paper 35275. [nber.org/papers/w35275](https://www.nber.org/papers/w35275)
- DORA (2024). Accelerate State of DevOps Report 2024. Google Cloud. [dora.dev](https://dora.dev/research/2024/dora-report/)
- Paradis, E., Grey, K. et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. [arXiv 2410.12944](https://arxiv.org/abs/2410.12944)
- Peng, S., Kalliamvakou, E. et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)

**Qualité, sécurité et compétences**

- Borg, M., Hewett, D., Hagatulah, N. et al. (2026). Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability. Empirical Software Engineering. [doi 10.1007/s10664-026-10889-1](https://doi.org/10.1007/s10664-026-10889-1)
- Huang, R., Reyna, A. et al. (2025). Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025. [arXiv 2512.14012](https://arxiv.org/abs/2512.14012)
- Pearce, H., Ahmad, B., Tan, B. et al. (2025). Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions. Communications of the ACM. [doi 10.1145/3610721](https://doi.org/10.1145/3610721)
- Perry, N., Srivastava, M., Kumar, D. et Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? ACM CCS. [doi 10.1145/3576915.3623157](https://doi.org/10.1145/3576915.3623157)
- Shen, J. H. et Tamkin, A. (2026). How AI Impacts Skill Formation. [arXiv 2601.20245](https://arxiv.org/abs/2601.20245)

**Revues systématiques**

- Geruslu, V., Aliyeva, Z. et al. (2026). Factors Influencing the Quality of AI-Generated Code: A Synthesis of Empirical Evidence. [arXiv 2603.25146](https://arxiv.org/abs/2603.25146)
- Mohamed, A., Assi, M. et Guizani, M. (2026). The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study. ACM TOSEM. [arXiv 2507.03156](https://arxiv.org/abs/2507.03156)
- Sergeyuk, A., Zakharov, I. et al. (2026). Human-AI Experience in Integrated Development Environments: A Systematic Literature Review. Empirical Software Engineering 31, 55. [arXiv 2503.06195](https://arxiv.org/abs/2503.06195)
- Wittig, A., Mailach, A. et Siegmund, J. (2026). Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity. ASE 2026. [arXiv 2611.21632](https://arxiv.org/abs/2611.21632)

**Externalisation et logiciels créés par des non-développeurs**

- Binzer, B. et Winkler, T. J. (2022). Democratizing Software Development: A Systematic Multivocal Literature Review and Research Agenda on Citizen Development. [doi 10.1007/978-3-031-20706-8_17](https://doi.org/10.1007/978-3-031-20706-8_17)
- Fawzy, A., Tahir, A. et Blincoe, K. (2026). Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook, a Grey Literature Review. [doi 10.1145/3786583.3786866](https://doi.org/10.1145/3786583.3786866)
- Lacity, M. C., Khan, S., Yan, A. et Willcocks, L. P. (2010). A Review of the IT Outsourcing Empirical Literature and Future Research Directions. Journal of Information Technology. [doi 10.1057/jit.2010.21](https://doi.org/10.1057/jit.2010.21)
- Lacity, M. C., Yan, A. et Khan, S. A. (2017). Review of 23 Years of Empirical Research on Information Technology Outsourcing Decisions and Outcomes. Proceedings of the 50th Hawaii International Conference on System Sciences. [doi 10.24251/HICSS.2017.632](https://doi.org/10.24251/HICSS.2017.632)
- Lientz, B. P. et Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
- Panko, R. R. (1998). What We Know About Spreadsheet Errors. Journal of End User Computing. [doi 10.4018/joeuc.1998040102](https://doi.org/10.4018/joeuc.1998040102)

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Développer soi-même avec l'IA est-il moins cher que d'externaliser ?","acceptedAnswer":{"@type":"Answer","text":"Pour la première version, souvent oui. La maintenance absorbe toutefois au moins la moitié de tout l'effort sur la durée de vie d'un logiciel et l'IA ne rend guère cette partie moins chère. Pour des outils simples et non critiques, développer soi-même est rentable. Pour un logiciel critique, rarement."}},{"@type":"Question","name":"Combien plus vite les développeurs travaillent-ils avec l'IA ?","acceptedAnswer":{"@type":"Answer","text":"Cela dépend fortement de la tâche. Des expériences de terrain constatent 26 % de tâches achevées en plus et des tests en laboratoire jusqu'à 56 % de temps gagné. Dans une étude randomisée, des développeurs expérimentés dans de grandes bases de code existantes ont au contraire été 19 % plus lents avec des outils du début de 2025. Une suite publiée en 2026 suggère prudemment une accélération."}},{"@type":"Question","name":"Le code de l'IA est-il moins sûr ?","acceptedAnswer":{"@type":"Answer","text":"Dans une analyse de 2021 portant sur 1 689 programmes pour des tâches sensibles en matière de sécurité, environ 40 % contenaient une vulnérabilité connue. Dans une expérience, les utilisateurs d'un assistant IA ont écrit du code moins sûr tout en étant plus souvent convaincus qu'il était sûr. Une revue par quelqu'un d'expérimenté reste nécessaire."}},{"@type":"Question","name":"Qu'est-ce qu'un modèle hybride ?","acceptedAnswer":{"@type":"Answer","text":"L'entreprise reste propriétaire du code et des connaissances. Un partenaire assure l'architecture, la sécurité, la revue et la maintenance. L'entreprise peut faire elle-même de petites modifications avec l'IA, dans le cadre que le partenaire garantit."}}]}
</script>
