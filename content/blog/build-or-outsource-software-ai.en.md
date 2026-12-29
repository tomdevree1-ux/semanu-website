---
title: "Build with AI yourself or outsource?"
description: "Should you build business software yourself with AI or outsource it? A literature review of 21 sources on speed, security, maintenance and make or buy."
date: "2027-01-02"
updated: "2027-01-02"
author: "Tom de Vree"
authorImage: "/team/tom.png"
cover: "/blog/build-or-outsource-software-ai-cover.jpg"
coverAlt: "Statue of The Thinker by Rodin in a garden, chin resting on his hand"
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

We looked at whether it pays off in 2027 to build your business software yourself with AI or to have it built. We based this on 21 different sources: randomised experiments, systematic reviews and twenty years of research on IT outsourcing. These are our honest findings.

<p class="blog-tldr"><strong>In short:</strong> AI tools make writing code cheaper but not specifying, reviewing, securing and maintaining it. Those are exactly the tasks that decide whether building it yourself pays off. For simple solutions, building it yourself with AI is defensible. For business critical software with customer data, integrations and a long lifespan, the evidence points to a partner or to a hybrid model in which you keep ownership of the code and a partner takes care of quality, security and maintenance.</p>

## The core in five points

1. **The speed gain is real but depends heavily on context.**<br>Randomised field experiments with 4,867 software developers found 26% more completed tasks with AI. A randomised study with experienced developers in existing applications found a 19% slowdown instead with tools from early 2025. The 2026 follow-up cautiously points to a speedup.
2. **More code does not mean more working software.**<br>Across more than 500,000 developers, the amount of code rose by up to 240% but the number of actual releases by only 30%. Review, testing and release remain the bottleneck.
3. **Security requires expertise.**<br>In a 2021 test with security sensitive tasks, about 40% of the AI code contained a vulnerability. People who work with AI write insecure code more often and at the same time more often believe their code is secure.
4. **Understanding drops when AI does the thinking.**<br>People who generate code without understanding it score clearly lower on comprehension and debugging.
5. **Outsourcing succeeds or fails on the client's own capabilities.**<br>Twenty years of research on IT outsourcing show that good outcomes depend on supplier management, contract management, communication and trust. Critical and tightly interwoven systems are more often kept in house.

There is, however, no study yet that measures this choice directly in small and medium businesses. Our conclusion is therefore a synthesis of adjacent research.

## Research question and scope

**Research question:** should companies build their software themselves with AI tools or are they better off leaving it to a specialised partner?

The question breaks down into five sub questions, each with its own stream of research:

- How much faster do people build software with AI tools?
- What happens to quality, security and maintenance?
- Do people still understand the code they make with AI?
- What does research on make or buy and IT outsourcing say about when outsourcing works?
- What do we know about software built by people who are not developers?

**Scope:** the study is about custom business software (portals, configurators, internal tools, integrations), not off the shelf packages. AI tools are coding assistants, AI code editors and agents that write code on their own. The starting point is a small or medium business without its own development team.

## Method and quality criteria

We searched broadly in scientific databases and preprint servers (ACM, IEEE, Springer, Elsevier, INFORMS, arXiv, NBER) and in professional literature. A study only counts if it meets at least one of these criteria:

- **Randomised controlled trial (RCT)** with a control group and objective outcomes.
- **Peer reviewed** publication in a recognised journal or at a recognised conference.
- **Systematic review** with an explicit search and selection method.
- **Large scale observational study** with a transparent method, even if not yet peer reviewed (explicitly marked as such).

Reports from vendors of AI tools or code analysis, blogs and surveys are excluded if the method is not public. Studies a vendor took part in only count if the method is public. The table then names the vendor.

| Source | Type | Size | Level of evidence |
|---|---|---|---|
| Cui et al. 2026 (with Microsoft), Management Science | 3 field RCTs | 4,867 developers | High |
| Becker et al. 2025 (METR) | RCT | 16 experienced developers, 246 tasks | High, small sample |
| Peng et al. 2023 (GitHub and Microsoft) | Lab RCT | 95 developers | High, one artificial task |
| Paradis et al. 2024 (Google) | RCT | 96 engineers | High, preprint |
| Borg et al. 2026, Empirical Software Engineering | Preregistered experiment | 151 participants | High |
| Shen and Tamkin 2026 (Anthropic) | RCT | 52 engineers | High, preprint |
| Perry et al. 2023, ACM CCS | User study | 47 participants | High |
| Pearce et al. 2022, IEEE S&P (CACM 2025) | Systematic code analysis | 1,689 programs | High |
| Demirer, Musolff and Yang 2026, NBER | Observational | ±500,000 developers | Medium, not peer reviewed |
| DORA 2024 (Google) | Survey with statistical model | ±3,000 respondents | Medium |
| Wittig, Mailach and Siegmund 2026 | Systematic review | 45 studies | High |
| Mohamed, Assi and Guizani 2026, ACM TOSEM | Systematic review | 37 studies | High |
| Sergeyuk et al. 2026 | Systematic review | 90 studies | High |
| Geruslu and Aliyeva 2026 | Systematic review | 24 studies | Medium, preprint |
| Lacity, Yan and Khan 2017, HICSS | Systematic review | 1,170 findings | High |
| Fawzy, Tahir and Blincoe 2026 | Grey literature review | 101 sources | Low to medium |

## Productivity of AI coding tools

AI tools speed up well defined programming tasks by roughly 20 to 55%, but for experienced developers in large existing codebases the effect can turn into a slowdown. Context matters more than the tool.

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 315" role="img" aria-labelledby="bo-g1t bo-g1d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g1t">Faster with AI? It depends on the context</title><desc id="bo-g1d">Peng 2023: 56% faster. Cui 2026: 26% more completed tasks. Paradis 2024: about 21% faster. Shen and Tamkin 2026: no significant difference. Becker 2025 (METR): 19% slower with tools from early 2025, while the developers believed they were 20% faster.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Faster with AI? It depends on the context</text><text x="0" y="38" font-size="12" fill="#5B667C">Effect on pace per study, in percent</text><g stroke="#E3E8F0" stroke-width="1"><line x1="260" y1="56" x2="260" y2="290"/><line x1="420" y1="56" x2="420" y2="290"/><line x1="500" y1="56" x2="500" y2="290"/><line x1="580" y1="56" x2="580" y2="290"/></g><line x1="340" y1="56" x2="340" y2="290" stroke="#16233D" stroke-width="1.5"/><g font-size="11" fill="#8A94A8" text-anchor="middle"><text x="260" y="306">−20%</text><text x="340" y="306">0</text><text x="420" y="306">+20%</text><text x="500" y="306">+40%</text><text x="580" y="306">+60%</text></g><g font-size="12.5" fill="#16233D"><text x="0" y="80" font-weight="600">Lab task, 95 developers</text><text x="0" y="96" font-size="11" fill="#8A94A8">Peng et al. 2023</text><text x="0" y="126" font-weight="600">Field experiments, 4,867 developers</text><text x="0" y="142" font-size="11" fill="#8A94A8">Cui et al. 2026, more completed tasks</text><text x="0" y="172" font-weight="600">Google, 96 engineers</text><text x="0" y="188" font-size="11" fill="#8A94A8">Paradis et al. 2024</text><text x="0" y="218" font-weight="600">Junior engineers, new library</text><text x="0" y="234" font-size="11" fill="#8A94A8">Shen and Tamkin 2026</text><text x="0" y="264" font-weight="600">Experienced developers, own codebase</text><text x="0" y="280" font-size="11" fill="#8A94A8">Becker et al. 2025 (METR), early 2025 tools</text><rect x="340" y="70" width="224" height="22" fill="#0A7359"/><text x="570" y="86" font-weight="700" fill="#0A7359">+56%</text><rect x="340" y="116" width="104" height="22" fill="#0A7359"/><text x="450" y="132" font-weight="700" fill="#0A7359">+26%</text><rect x="340" y="162" width="84" height="22" fill="#0A7359" opacity=".55"/><text x="430" y="178" font-weight="700" fill="#0A7359">+21%</text><circle cx="340" cy="219" r="5" fill="#fff" stroke="#16233D" stroke-width="1.5"/><text x="352" y="224" fill="#5B667C">not significant</text><rect x="264" y="254" width="76" height="22" fill="#16233D"/><text x="270" y="270" font-weight="700" fill="#FFFFFF">−19%</text><line x1="420" y1="250" x2="420" y2="280" stroke="#16233D" stroke-width="1.5" stroke-dasharray="3 3"/><text x="427" y="270" font-size="11.5" fill="#16233D">believed +20%</text></g></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">The studies do not all measure the same thing (time per task or number of completed tasks), so compare mainly the direction. The lighter bar has a wide margin of uncertainty.</figcaption></figure>

**Positive effects.** In a lab experiment, developers using Copilot were 56% faster at one well defined task, an HTTP server in JavaScript ([Peng et al. 2023](https://arxiv.org/abs/2302.06590)). Three field experiments at Microsoft, Accenture and a Fortune 100 company with 4,867 developers in total found 26% more completed tasks, with the biggest gains for juniors and new hires ([Cui et al. 2026](https://doi.org/10.1287/mnsc.2025.00535)). An RCT with 96 Google engineers came out at about 21% faster, with a wide margin of uncertainty ([Paradis et al. 2024](https://arxiv.org/abs/2410.12944)).

**Negative effects.** In the METR study, 16 experienced open source developers worked on 246 real tasks in their own projects of on average 1.1 million lines of code. With AI, tasks took 19% longer. Beforehand they expected to save 24% and afterwards they still believed they had been 20% faster. Fewer than 44% of the AI suggestions were accepted and about 9% of the time went into reviewing and cleaning up AI output ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)).

**The 2026 follow-up.** In August 2025, METR started a new study with 57 developers, more than 800 tasks and newer tools. The ten participants from the first study were now an estimated 18% faster with AI, new participants 4%. In both groups the margin of uncertainty does not rule out a slowdown of up to 9%. METR itself calls this weak evidence: developers who no longer want to work without AI dropped out or held tasks back. The real gain may therefore be higher ([METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)). We are following this research and will update this article when better figures are available.

**From code to working software.** Across more than 500,000 GitHub developers, commits rose by 30% (autocomplete) up to 240% (autonomous agents). The effect drops to 80% at project level and to 30% for the number of releases. Many more new apps appeared but total usage did not rise ([Demirer, Musolff and Yang 2026](https://www.nber.org/papers/w35275), working paper, not peer reviewed). At team level, DORA 2024 found that 25% more AI use goes together with 1.5% lower delivery throughput and 7.2% lower stability ([DORA 2024](https://dora.dev/research/2024/dora-report/)).

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 240" role="img" aria-labelledby="bo-g2t bo-g2d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g2t">More code is not more software</title><desc id="bo-g2d">Across more than 500,000 developers using autonomous AI agents: commits +240%, projects +80%, releases +30%.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">More code is not more software</text><text x="0" y="38" font-size="12" fill="#5B667C">Increase among developers using autonomous AI agents, more than 500,000 developers</text><g font-size="13" fill="#16233D"><text x="0" y="86" font-weight="600">Commits</text><text x="0" y="102" font-size="11" fill="#8A94A8">code being written</text><rect x="170" y="72" width="420" height="30" fill="#0A7359" opacity="1"/><text x="598" y="93" font-size="16" font-weight="700" fill="#0A7359">+240%</text><text x="0" y="146" font-weight="600">Projects</text><text x="0" y="162" font-size="11" fill="#8A94A8">new projects</text><rect x="170" y="132" width="140" height="30" fill="#0A7359" opacity=".7"/><text x="318" y="153" font-size="16" font-weight="700" fill="#0A7359">+80%</text><text x="0" y="206" font-weight="600">Releases</text><text x="0" y="222" font-size="11" fill="#8A94A8">software that goes live</text><rect x="170" y="192" width="53" height="30" fill="#16233D" opacity="1"/><text x="231" y="213" font-size="16" font-weight="700" fill="#16233D">+30%</text></g><line x1="170" y1="62" x2="170" y2="230" stroke="#16233D" stroke-width="1.5"/></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Review, testing and release remain the bottleneck. Source: Demirer, Musolff and Yang 2026, NBER working paper 35275 (not peer reviewed).</figcaption></figure>

**What the reviews say.** A systematic review of 45 studies coded 63.5% of results as positive. Among statistically tested results that drops to 53.9% and 13.2% are even negative. Productivity is measured in so many ways that studies are often comparable only in direction, not in size ([Wittig, Mailach and Siegmund 2026](https://arxiv.org/abs/2611.21632)). A second review of 37 peer reviewed studies reaches a similarly mixed picture ([Mohamed, Assi and Guizani 2026](https://arxiv.org/abs/2507.03156)).

**What it means for the question:** the speed gain is largest for small, new and well defined tasks. The larger, older and more critical the software, the smaller or even negative the effect. On top of that, users systematically overestimate their own gain.

## Quality, security and maintenance

AI code is not automatically worse, but it is only as secure and maintainable as the person who reviews it. Without that expertise, risks pile up unseen.

**Security.** Of 1,689 programs that Copilot wrote in 2021 for security sensitive scenarios, about 40% contained a vulnerability from the well known CWE top 25 ([Pearce et al. 2025](https://doi.org/10.1145/3610721)). In a user study with 47 participants, people with an AI assistant wrote less secure code and were also more often convinced that their code was secure ([Perry et al. 2023](https://doi.org/10.1145/3576915.3623157)). That combination of more errors and more confidence is exactly the risk for a company without its own developer. The gaps that show up most often in practice are covered in [software built with AI: the five risks](/en/blog/software-built-with-ai).

**Maintainability.** A preregistered experiment with 151 participants had a second group of developers continue building on code written with or without AI. There was no significant difference in how easy that code was to maintain ([Borg et al. 2026](https://doi.org/10.1007/s10664-026-10889-1)). Important: the original code came from experienced developers who judged the AI output themselves. The result therefore says nothing about code generated by someone without programming knowledge.

**Maintenance as a cost item.** Classic research on software maintenance shows that maintenance takes up at least half of all effort over the lifetime of software (Lientz and Swanson 1980). AI mainly lowers the cost of the first version. Updates, security patches, changing integrations and new requests remain. That is where most of the bill lies.

**What it means for the question:** a company that builds with AI itself brings the build cost in house but also the full security and maintenance risk. That risk is greatest for software with personal data, payments or integrations with other systems.

## Skills and understanding of your own code

When AI does the thinking, people understand their own software less well. That goes to the heart of building it yourself: someone has to be able to read, debug and change the code later.

In an RCT with 52 mostly junior engineers, participants learned a new programming library with or without AI. On average the AI group was not significantly faster but scored 15.4% lower on a test of comprehension, code reading and debugging (Cohen's d 0.74; p 0.01). Those who delegated everything to the AI scored lowest. Those who used AI to ask for explanations or to understand generated code first largely kept the learning effect ([Shen and Tamkin 2026](https://arxiv.org/abs/2601.20245), preprint).

This matches the METR finding that even experienced developers overestimate their own gain from AI ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)). An additional insight from research on professional developers: they do not let AI agents work blindly but steer and check them step by step ([Huang et al. 2025](https://arxiv.org/abs/2512.14012), preprint).

**What it means for the question:** AI shifts the required expertise from writing to judging. A company without anyone who can judge code lacks exactly the skill that AI does not replace.

## Make or buy: what research on IT outsourcing says

Outsourcing produces positive outcomes in 63% of the cases studied, but success depends less on the supplier than on how well the client steers the collaboration.

The most complete review brings together 1,170 findings from 257 empirical articles on IT outsourcing ([Lacity, Yan and Khan 2017](https://doi.org/10.24251/HICSS.2017.632)). The main patterns:

| Factor | Direction | Consistency across studies |
|---|---|---|
| Cost reduction as a motive | For outsourcing | 47 of 50 findings |
| Critical role of the system for the business | For keeping in house | 12 of 17 |
| Strong interdependence with other systems | For keeping in house | 5 of 5 |
| High transaction costs | For keeping in house | 11 of 13 |
| Communication between client and supplier | Better outcome | 14 of 14 |
| Knowledge sharing | Better outcome | 21 of 23 |
| Trust | Better outcome | 13 of 16 |
| Supplier and contract management by the client | Better outcome | 14 of 14 and 11 of 11 |
| Technical capability of the supplier | Better outcome | 15 of 17 |
| High uncertainty about what is needed | Worse outcome | 14 of 20 |
| Performance that is hard to measure | Worse outcome | 6 of 9 |

The authors themselves warn that this is not a formal meta analysis and that many studies are qualitative. Still, the pattern has been consistent since their previous review ([Lacity et al. 2010](https://doi.org/10.1057/jit.2010.21)).

**What does AI change?** The theory says: keep in house what is critical and tightly interwoven, outsource what is well defined and measurable. AI lowers the build cost but not the transaction costs of specifying, reviewing and maintaining. Those remain, whether you build it yourself or outsource it.

**What it means for the question:** the choice is not black or white. Outsourcing works best when the client understands enough to steer the partner and when agreements on ownership, knowledge transfer and maintenance are clear.

## Software built by people who are not developers

Employees making their own software is nothing new: first with Excel and Access, then with low code platforms and now with vibe coding. Research on those earlier waves shows the same thing every time: quick wins for the user, hidden risks for the organisation.

**Spreadsheets.** Research on spreadsheet errors is unanimous: errors are common, also in models that decisions rely on. Their makers also underestimate how common ([Panko 1998](https://doi.org/10.4018/joeuc.1998040102)).

**Low code and citizen development.** A systematic review of scientific and practitioner sources on citizen development names, besides speed and closeness to the work, governance, quality, security and platform dependence as recurring themes ([Binzer and Winkler 2022](https://doi.org/10.1007/978-3-031-20706-8_17)).

**Vibe coding.** A review of 101 practitioner sources describes a paradox between speed and quality: users quickly build something that works but the code is often neither read nor tested and problems surface later ([Fawzy, Tahir and Blincoe 2026](https://doi.org/10.1145/3786583.3786866)). Because this is grey literature (blogs, forums, videos), the level of evidence is low to medium.

**What it means for the question:** AI lowers the threshold to build something yourself more than ever, but the lessons from spreadsheets and low code still apply. For a prototype or internal tool that is acceptable. For software that customers, invoices or production rely on it is not.

## When to build yourself, when to outsource

The evidence does not point to one answer but to a choice per application. The more critical and interwoven the software, the stronger the case for a partner.

| Situation | Advice | Why, according to the literature |
|---|---|---|
| Prototype, demo or one off analysis | Build it yourself with AI | Largest speed gain on small, new tasks; errors have little impact |
| Internal tool without customer data, few users | Build it yourself, with a fixed owner | Acceptable risk; the lessons from spreadsheets and low code still apply |
| Software with personal data, payments or customer access | Partner, or at least an external review | Many vulnerabilities in AI code and overconfidence among users |
| Business critical core (CRM, quotes, planning, production) | Partner, with code ownership at the company | Critical and interwoven systems require expertise and continuity; maintenance is the largest cost |
| Integrations between several systems | Partner | Interdependence raises transaction costs and risk |
| Company with its own developer | Build it yourself with AI, with review and tests | AI strengthens those who can judge code; gains largest for juniors under supervision |

**A hybrid model fits the evidence best.** The company keeps ownership of the code and the knowledge and so keeps the strategic control that the make or buy literature recommends. A partner provides the expertise that AI does not replace: architecture, security, review and maintenance. The company can make small changes itself with AI, within the boundaries the partner safeguards.

**Conditions for successful outsourcing:** clear communication, knowledge sharing, a contract with clear agreements on ownership and maintenance and someone on the client side who actively steers the collaboration.

<div style="margin:2.5rem 0;padding:1.5rem 1.75rem;border-radius:0.75rem;background:#E9F3EE;border:1px solid #C7EBD8">
  <strong style="display:block;font-size:1.15rem;color:#16233D;margin-bottom:0.4rem">Torn between building yourself and outsourcing?</strong>
  <p style="margin:0 0 1rem;color:#5B667C"><span class="brand-mark">semanu</span> builds <a href="/en/services/business-software">custom business software</a> with AI as the engine. You keep ownership of the code, we take care of architecture, security and maintenance. Tell us what you want to build. Together we decide what you do yourself and what belongs with a partner. Thinking of a <a href="/en/services/custom-erp">custom ERP</a>? You can work out its indicative price yourself right away.</p>
  <a href="/en/contact"><strong>Get in touch →</strong></a>
</div>

## Limitations and open questions

- **No direct comparison.** No study measures in small and medium businesses what building with AI yields compared to outsourcing. The conclusions combine research on AI productivity, code quality and IT outsourcing.
- **Participants are developers.** Almost all AI studies test professional programmers. For people without programming experience the risks are probably greater but that has barely been measured.
- **The tools change fast.** Most RCTs use tools from 2023 to early 2025. Newer agents may score better and the METR follow-up points in that direction; the large scale data from 2026 do show that they too get stuck on review and release.
- **Short term.** About 76% of the studies measure only once. There is no strong evidence yet on the cost of AI code after three to five years of maintenance.
- **Outsourcing research predates AI.** The factors above are robust but whether AI shifts the balance between in house and external has not yet been tested empirically.

## Frequently asked questions

**Is building software yourself with AI cheaper than outsourcing?**
For the first version it often is. Maintenance, however, takes up at least half of all effort over the lifetime of software and AI barely makes that part cheaper. For simple, non critical tools, building it yourself pays off. For business critical software it rarely does.

**How much faster do developers work with AI?**
That depends heavily on the task. Field experiments found 26% more completed tasks and lab tests up to 56% time savings. In a randomised study, experienced developers in large existing codebases were actually 19% slower with tools from early 2025. A 2026 follow-up cautiously points to a speedup.

**Is AI code less secure?**
In a 2021 analysis of 1,689 programs for security sensitive tasks, about 40% contained a known vulnerability. In an experiment, users of an AI assistant wrote less secure code and were at the same time more often convinced that their code was secure. A review by someone with expertise remains necessary.

**What is a hybrid model?**
The company keeps ownership of the code and the knowledge. A partner takes care of architecture, security, review and maintenance. The company can make small changes itself with AI, within the boundaries the partner safeguards.

## Sources

**AI and productivity**

- Becker, J., Rush, N. et al. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. [arXiv 2507.09089](https://arxiv.org/abs/2507.09089). Follow-up: We are Changing our Developer Productivity Experiment Design, METR, 2026. [metr.org](https://metr.org/blog/2026-02-24-uplift-update/)
- Cui, Z. K., Demirer, M., Jaffe, S., Musolff, L., Peng, S. and Salz, T. (2026). The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers. Management Science. [doi 10.1287/mnsc.2025.00535](https://doi.org/10.1287/mnsc.2025.00535)
- Demirer, M., Musolff, L. and Yang (2026). NBER Working Paper 35275. [nber.org/papers/w35275](https://www.nber.org/papers/w35275)
- DORA (2024). Accelerate State of DevOps Report 2024. Google Cloud. [dora.dev](https://dora.dev/research/2024/dora-report/)
- Paradis, E., Grey, K. et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. [arXiv 2410.12944](https://arxiv.org/abs/2410.12944)
- Peng, S., Kalliamvakou, E. et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)

**Quality, security and skills**

- Borg, M., Hewett, D., Hagatulah, N. et al. (2026). Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability. Empirical Software Engineering. [doi 10.1007/s10664-026-10889-1](https://doi.org/10.1007/s10664-026-10889-1)
- Huang, R., Reyna, A. et al. (2025). Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025. [arXiv 2512.14012](https://arxiv.org/abs/2512.14012)
- Pearce, H., Ahmad, B., Tan, B. et al. (2025). Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions. Communications of the ACM. [doi 10.1145/3610721](https://doi.org/10.1145/3610721)
- Perry, N., Srivastava, M., Kumar, D. and Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? ACM CCS. [doi 10.1145/3576915.3623157](https://doi.org/10.1145/3576915.3623157)
- Shen, J. H. and Tamkin, A. (2026). How AI Impacts Skill Formation. [arXiv 2601.20245](https://arxiv.org/abs/2601.20245)

**Systematic reviews**

- Geruslu, V., Aliyeva, Z. et al. (2026). Factors Influencing the Quality of AI-Generated Code: A Synthesis of Empirical Evidence. [arXiv 2603.25146](https://arxiv.org/abs/2603.25146)
- Mohamed, A., Assi, M. and Guizani, M. (2026). The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study. ACM TOSEM. [arXiv 2507.03156](https://arxiv.org/abs/2507.03156)
- Sergeyuk, A., Zakharov, I. et al. (2026). Human-AI Experience in Integrated Development Environments: A Systematic Literature Review. Empirical Software Engineering 31, 55. [arXiv 2503.06195](https://arxiv.org/abs/2503.06195)
- Wittig, A., Mailach, A. and Siegmund, J. (2026). Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity. ASE 2026. [arXiv 2611.21632](https://arxiv.org/abs/2611.21632)

**Outsourcing and software built by non developers**

- Binzer, B. and Winkler, T. J. (2022). Democratizing Software Development: A Systematic Multivocal Literature Review and Research Agenda on Citizen Development. [doi 10.1007/978-3-031-20706-8_17](https://doi.org/10.1007/978-3-031-20706-8_17)
- Fawzy, A., Tahir, A. and Blincoe, K. (2026). Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook, a Grey Literature Review. [doi 10.1145/3786583.3786866](https://doi.org/10.1145/3786583.3786866)
- Lacity, M. C., Khan, S., Yan, A. and Willcocks, L. P. (2010). A Review of the IT Outsourcing Empirical Literature and Future Research Directions. Journal of Information Technology. [doi 10.1057/jit.2010.21](https://doi.org/10.1057/jit.2010.21)
- Lacity, M. C., Yan, A. and Khan, S. A. (2017). Review of 23 Years of Empirical Research on Information Technology Outsourcing Decisions and Outcomes. Proceedings of the 50th Hawaii International Conference on System Sciences. [doi 10.24251/HICSS.2017.632](https://doi.org/10.24251/HICSS.2017.632)
- Lientz, B. P. and Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
- Panko, R. R. (1998). What We Know About Spreadsheet Errors. Journal of End User Computing. [doi 10.4018/joeuc.1998040102](https://doi.org/10.4018/joeuc.1998040102)

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Is building software yourself with AI cheaper than outsourcing?","acceptedAnswer":{"@type":"Answer","text":"For the first version it often is. Maintenance, however, takes up at least half of all effort over the lifetime of software and AI barely makes that part cheaper. For simple, non critical tools, building it yourself pays off. For business critical software it rarely does."}},{"@type":"Question","name":"How much faster do developers work with AI?","acceptedAnswer":{"@type":"Answer","text":"That depends heavily on the task. Field experiments found 26% more completed tasks and lab tests up to 56% time savings. In a randomised study, experienced developers in large existing codebases were actually 19% slower with tools from early 2025. A 2026 follow-up cautiously points to a speedup."}},{"@type":"Question","name":"Is AI code less secure?","acceptedAnswer":{"@type":"Answer","text":"In a 2021 analysis of 1,689 programs for security sensitive tasks, about 40% contained a known vulnerability. In an experiment, users of an AI assistant wrote less secure code and were at the same time more often convinced that their code was secure. A review by someone with expertise remains necessary."}},{"@type":"Question","name":"What is a hybrid model?","acceptedAnswer":{"@type":"Answer","text":"The company keeps ownership of the code and the knowledge. A partner takes care of architecture, security, review and maintenance. The company can make small changes itself with AI, within the boundaries the partner safeguards."}}]}
</script>
