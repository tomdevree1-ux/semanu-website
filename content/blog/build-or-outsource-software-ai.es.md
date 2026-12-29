---
title: "¿Desarrollar con IA o externalizar?"
description: "¿Conviene desarrollar el software de empresa con IA o externalizarlo? Revisión de 21 fuentes sobre velocidad, seguridad, mantenimiento y make or buy."
date: "2027-01-02"
updated: "2027-01-02"
author: "Tom de Vree"
authorImage: "/team/tom.png"
cover: "/blog/build-or-outsource-software-ai-cover.jpg"
coverAlt: "Estatua de El Pensador de Rodin en un jardín, con la barbilla apoyada en la mano"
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

Analizamos si en 2027 compensa desarrollar el software de tu empresa por tu cuenta con IA o encargarlo. Para ello nos basamos en 21 fuentes distintas: experimentos aleatorizados, revisiones sistemáticas y veinte años de investigación sobre la externalización de TI. Estas son nuestras conclusiones honestas.

<p class="blog-tldr"><strong>En resumen:</strong> las herramientas de IA abaratan escribir código pero no especificarlo, revisarlo, protegerlo ni mantenerlo. Precisamente esas tareas deciden si desarrollar por tu cuenta compensa. Para soluciones sencillas, desarrollar por tu cuenta con IA es defendible. Para software crítico con datos de clientes, integraciones y una larga vida útil, la evidencia apunta a un socio o a un modelo híbrido en el que tú sigues siendo propietario del código y un socio se encarga de la calidad, la seguridad y el mantenimiento.</p>

## Lo esencial en cinco puntos

1. **La ganancia de velocidad es real pero depende mucho del contexto.**<br>Experimentos de campo aleatorizados con 4.867 desarrolladores encontraron un 26% más de tareas completadas con IA. Un estudio aleatorizado con desarrolladores experimentados en aplicaciones existentes encontró en cambio un 19% de ralentización con herramientas de principios de 2025. La continuación de 2026 apunta con cautela a una aceleración.
2. **Más código no significa más software que funcione.**<br>En más de 500.000 desarrolladores, la cantidad de código aumentó hasta un 240% pero el número de lanzamientos reales solo un 30%. La revisión, las pruebas y la puesta en producción siguen siendo el cuello de botella.
3. **La seguridad exige experiencia.**<br>En una prueba de 2021 con tareas sensibles en seguridad, alrededor del 40% del código de la IA contenía una vulnerabilidad. Quien trabaja con IA escribe más a menudo código inseguro y, a la vez, cree más a menudo que su código es seguro.
4. **La comprensión baja cuando la IA piensa por ti.**<br>Quien genera código sin entenderlo obtiene resultados claramente peores en comprensión y depuración.
5. **La externalización funciona o fracasa según las capacidades del propio cliente.**<br>Veinte años de investigación sobre externalización de TI muestran que los buenos resultados dependen de la gestión de proveedores, la gestión de contratos, la comunicación y la confianza. Los sistemas críticos y muy entrelazados se mantienen más a menudo dentro de la empresa.

Sin embargo, todavía no existe ningún estudio que mida esta elección directamente en pymes. Nuestra conclusión es, por tanto, una síntesis de investigaciones afines.

## Pregunta de investigación y alcance

**Pregunta de investigación:** ¿deben las empresas desarrollar su software por su cuenta con herramientas de IA o es mejor dejarlo en manos de un socio especializado?

La pregunta se divide en cinco subpreguntas, cada una con su propia línea de investigación:

- ¿Cuánto más rápido se desarrolla software con herramientas de IA?
- ¿Qué ocurre con la calidad, la seguridad y el mantenimiento?
- ¿Las personas siguen entendiendo el código que crean con IA?
- ¿Qué dice la investigación sobre make or buy y externalización de TI sobre cuándo funciona externalizar?
- ¿Qué sabemos del software creado por personas que no son desarrolladores?

**Alcance:** el estudio trata del software empresarial a medida (portales, configuradores, herramientas internas, integraciones), no de paquetes estándar. Las herramientas de IA son asistentes de programación, editores de código con IA y agentes que escriben código por sí solos. El punto de partida es una pyme sin equipo de desarrollo propio.

## Método y criterios de calidad

Buscamos ampliamente en bases de datos científicas y servidores de preprints (ACM, IEEE, Springer, Elsevier, INFORMS, arXiv, NBER) y en literatura profesional. Un estudio solo cuenta si cumple al menos uno de estos criterios:

- **Ensayo controlado aleatorizado (RCT)** con grupo de control y resultados objetivos.
- **Publicación revisada por pares** en una revista o un congreso reconocidos.
- **Revisión sistemática** con un método explícito de búsqueda y selección.
- **Estudio observacional a gran escala** con un método transparente, aunque aún no esté revisado por pares (señalado expresamente).

Quedan excluidos los informes de proveedores de herramientas de IA o de análisis de código, los blogs y las encuestas si el método no es público. Los estudios en los que participó un proveedor solo cuentan si su método es público. La tabla indica entonces el nombre del proveedor.

| Fuente | Tipo | Tamaño | Nivel de evidencia |
|---|---|---|---|
| Cui et al. 2026 (con Microsoft), Management Science | 3 RCT de campo | 4.867 desarrolladores | Alto |
| Becker et al. 2025 (METR) | RCT | 16 desarrolladores experimentados, 246 tareas | Alto, muestra pequeña |
| Peng et al. 2023 (GitHub y Microsoft) | RCT de laboratorio | 95 desarrolladores | Alto, una tarea artificial |
| Paradis et al. 2024 (Google) | RCT | 96 ingenieros | Alto, preprint |
| Borg et al. 2026, Empirical Software Engineering | Experimento prerregistrado | 151 participantes | Alto |
| Shen y Tamkin 2026 (Anthropic) | RCT | 52 ingenieros | Alto, preprint |
| Perry et al. 2023, ACM CCS | Estudio con usuarios | 47 participantes | Alto |
| Pearce et al. 2022, IEEE S&P (CACM 2025) | Análisis sistemático de código | 1.689 programas | Alto |
| Demirer, Musolff y Yang 2026, NBER | Observacional | ±500.000 desarrolladores | Medio, sin revisión por pares |
| DORA 2024 (Google) | Encuesta con modelo estadístico | ±3.000 encuestados | Medio |
| Wittig, Mailach y Siegmund 2026 | Revisión sistemática | 45 estudios | Alto |
| Mohamed, Assi y Guizani 2026, ACM TOSEM | Revisión sistemática | 37 estudios | Alto |
| Sergeyuk et al. 2026 | Revisión sistemática | 90 estudios | Alto |
| Geruslu y Aliyeva 2026 | Revisión sistemática | 24 estudios | Medio, preprint |
| Lacity, Yan y Khan 2017, HICSS | Revisión sistemática | 1.170 hallazgos | Alto |
| Fawzy, Tahir y Blincoe 2026 | Revisión de literatura gris | 101 fuentes | Bajo a medio |

## Productividad de las herramientas de programación con IA

Las herramientas de IA aceleran las tareas de programación bien delimitadas entre un 20 y un 55% aproximadamente, pero en desarrolladores experimentados con grandes bases de código existentes el efecto puede convertirse en ralentización. El contexto pesa más que la herramienta.

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 315" role="img" aria-labelledby="bo-g1t bo-g1d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g1t">¿Más rápido con IA? Depende del contexto</title><desc id="bo-g1d">Peng 2023: 56% más rápido. Cui 2026: 26% más tareas completadas. Paradis 2024: alrededor de 21% más rápido. Shen y Tamkin 2026: sin diferencia significativa. Becker 2025 (METR): 19% más lento con herramientas de principios de 2025, aunque los desarrolladores creían ser un 20% más rápidos.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">¿Más rápido con IA? Depende del contexto</text><text x="0" y="38" font-size="12" fill="#5B667C">Efecto en el ritmo por estudio, en porcentaje</text><g stroke="#E3E8F0" stroke-width="1"><line x1="260" y1="56" x2="260" y2="290"/><line x1="420" y1="56" x2="420" y2="290"/><line x1="500" y1="56" x2="500" y2="290"/><line x1="580" y1="56" x2="580" y2="290"/></g><line x1="340" y1="56" x2="340" y2="290" stroke="#16233D" stroke-width="1.5"/><g font-size="11" fill="#8A94A8" text-anchor="middle"><text x="260" y="306">−20%</text><text x="340" y="306">0</text><text x="420" y="306">+20%</text><text x="500" y="306">+40%</text><text x="580" y="306">+60%</text></g><g font-size="12.5" fill="#16233D"><text x="0" y="80" font-weight="600">Tarea de laboratorio, 95 desarrolladores</text><text x="0" y="96" font-size="11" fill="#8A94A8">Peng et al. 2023</text><text x="0" y="126" font-weight="600">Experimentos de campo, 4.867 desarr.</text><text x="0" y="142" font-size="11" fill="#8A94A8">Cui et al. 2026, más tareas completadas</text><text x="0" y="172" font-weight="600">Google, 96 ingenieros</text><text x="0" y="188" font-size="11" fill="#8A94A8">Paradis et al. 2024</text><text x="0" y="218" font-weight="600">Ingenieros junior, nueva biblioteca</text><text x="0" y="234" font-size="11" fill="#8A94A8">Shen y Tamkin 2026</text><text x="0" y="264" font-weight="600">Desarrolladores expertos, su código</text><text x="0" y="280" font-size="11" fill="#8A94A8">METR 2025, herramientas de inicios de 2025</text><rect x="340" y="70" width="224" height="22" fill="#0A7359"/><text x="570" y="86" font-weight="700" fill="#0A7359">+56%</text><rect x="340" y="116" width="104" height="22" fill="#0A7359"/><text x="450" y="132" font-weight="700" fill="#0A7359">+26%</text><rect x="340" y="162" width="84" height="22" fill="#0A7359" opacity=".55"/><text x="430" y="178" font-weight="700" fill="#0A7359">+21%</text><circle cx="340" cy="219" r="5" fill="#fff" stroke="#16233D" stroke-width="1.5"/><text x="352" y="224" fill="#5B667C">no significativo</text><rect x="264" y="254" width="76" height="22" fill="#16233D"/><text x="270" y="270" font-weight="700" fill="#FFFFFF">−19%</text><line x1="420" y1="250" x2="420" y2="280" stroke="#16233D" stroke-width="1.5" stroke-dasharray="3 3"/><text x="427" y="270" font-size="11.5" fill="#16233D">creían +20%</text></g></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">Los estudios no miden todos lo mismo (tiempo por tarea o número de tareas completadas), así que compara sobre todo la dirección. La barra más clara tiene un amplio margen de incertidumbre.</figcaption></figure>

**Efectos positivos.** En un experimento de laboratorio, los desarrolladores con Copilot fueron un 56% más rápidos en una tarea bien delimitada, un servidor HTTP en JavaScript ([Peng et al. 2023](https://arxiv.org/abs/2302.06590)). Tres experimentos de campo en Microsoft, Accenture y una empresa del Fortune 100, con 4.867 desarrolladores en total, encontraron un 26% más de tareas completadas, con la mayor ganancia en perfiles junior y nuevas incorporaciones ([Cui et al. 2026](https://doi.org/10.1287/mnsc.2025.00535)). Un RCT con 96 ingenieros de Google resultó en un 21% más rápido aproximadamente, con un amplio margen de incertidumbre ([Paradis et al. 2024](https://arxiv.org/abs/2410.12944)).

**Efectos negativos.** En el estudio de METR, 16 desarrolladores experimentados de código abierto trabajaron en 246 tareas reales de sus propios proyectos, de 1,1 millones de líneas de código de media. Con IA, las tareas tardaron un 19% más. Antes esperaban ahorrar un 24% de tiempo y después seguían creyendo que habían sido un 20% más rápidos. Se aceptó menos del 44% de las propuestas de la IA y alrededor del 9% del tiempo se dedicó a revisar y limpiar lo que producía la IA ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)).

**La continuación de 2026.** En agosto de 2025, METR inició un nuevo estudio con 57 desarrolladores, más de 800 tareas y herramientas más recientes. Los diez participantes del primer estudio fueron esta vez aproximadamente un 18% más rápidos con IA, los nuevos participantes un 4%. En ambos grupos, el margen de incertidumbre no descarta una ralentización de hasta el 9%. La propia METR habla de evidencia débil: los desarrolladores que ya no quieren trabajar sin IA abandonaron o se reservaron tareas. La ganancia real es por tanto posiblemente mayor ([METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)). Seguimos esta investigación y actualizaremos este artículo en cuanto haya mejores cifras.

**Del código al software que funciona.** En más de 500.000 desarrolladores de GitHub, los commits aumentaron un 30% (autocompletado) y hasta un 240% (agentes autónomos). El efecto baja al 80% a nivel de proyecto y al 30% en el número de lanzamientos. Aparecieron muchas más aplicaciones nuevas pero el uso total no aumentó ([Demirer, Musolff y Yang 2026](https://www.nber.org/papers/w35275), documento de trabajo, sin revisión por pares). A nivel de equipo, DORA 2024 observó que un 25% más de uso de IA va unido a un 1,5% menos de velocidad de entrega y un 7,2% menos de estabilidad ([DORA 2024](https://dora.dev/research/2024/dora-report/)).

<figure style="margin:2rem 0;padding:20px 20px 14px;background:#fff;border:1px solid #DCE3EE;border-radius:3px"><svg viewBox="0 0 680 240" role="img" aria-labelledby="bo-g2t bo-g2d" xmlns="http://www.w3.org/2000/svg" font-family="Instrument Sans, system-ui, sans-serif" style="width:100%;height:auto;display:block"><title id="bo-g2t">Más código no es más software</title><desc id="bo-g2d">En más de 500.000 desarrolladores con agentes de IA autónomos: commits +240%, proyectos +80%, lanzamientos +30%.</desc><text x="0" y="18" font-size="15" font-weight="700" fill="#16233D">Más código no es más software</text><text x="0" y="38" font-size="12" fill="#5B667C">Aumento entre desarrolladores que usan agentes de IA autónomos, más de 500.000 desarrolladores</text><g font-size="13" fill="#16233D"><text x="0" y="86" font-weight="600">Commits</text><text x="0" y="102" font-size="11" fill="#8A94A8">código que se escribe</text><rect x="170" y="72" width="420" height="30" fill="#0A7359" opacity="1"/><text x="598" y="93" font-size="16" font-weight="700" fill="#0A7359">+240%</text><text x="0" y="146" font-weight="600">Proyectos</text><text x="0" y="162" font-size="11" fill="#8A94A8">proyectos nuevos</text><rect x="170" y="132" width="140" height="30" fill="#0A7359" opacity=".7"/><text x="318" y="153" font-size="16" font-weight="700" fill="#0A7359">+80%</text><text x="0" y="206" font-weight="600">Lanzamientos</text><text x="0" y="222" font-size="11" fill="#8A94A8">software que sale en vivo</text><rect x="170" y="192" width="53" height="30" fill="#16233D" opacity="1"/><text x="231" y="213" font-size="16" font-weight="700" fill="#16233D">+30%</text></g><line x1="170" y1="62" x2="170" y2="230" stroke="#16233D" stroke-width="1.5"/></svg><figcaption style="font-size:13px;color:#5B667C;margin-top:8px">La revisión, las pruebas y la puesta en producción siguen siendo el cuello de botella. Fuente: Demirer, Musolff y Yang 2026, documento de trabajo NBER 35275 (sin revisión por pares).</figcaption></figure>

**Qué dicen las revisiones.** Una revisión sistemática de 45 estudios clasificó el 63,5% de los resultados como positivos. Entre los resultados contrastados estadísticamente, la cifra baja al 53,9% y el 13,2% son incluso negativos. La productividad se mide de tantas formas que los estudios a menudo solo son comparables en dirección, no en magnitud ([Wittig, Mailach y Siegmund 2026](https://arxiv.org/abs/2611.21632)). Una segunda revisión de 37 estudios revisados por pares llega a una imagen igual de mixta ([Mohamed, Assi y Guizani 2026](https://arxiv.org/abs/2507.03156)).

**Qué significa para la pregunta:** la ganancia de velocidad es mayor en tareas pequeñas, nuevas y bien delimitadas. Cuanto más grande, antiguo y crítico es el software, menor o incluso negativo es el efecto. Además, los usuarios sobrestiman sistemáticamente su propia ganancia.

## Calidad, seguridad y mantenimiento

El código de IA no es peor por defecto, pero solo es tan seguro y mantenible como la persona que lo revisa. Sin esa experiencia, los riesgos se acumulan sin que nadie los vea.

**Seguridad.** De 1.689 programas que Copilot escribió en 2021 para escenarios sensibles en seguridad, alrededor del 40% contenía una vulnerabilidad del conocido CWE top 25 ([Pearce et al. 2025](https://doi.org/10.1145/3610721)). En un estudio con 47 participantes, las personas con un asistente de IA escribieron código menos seguro y a la vez estaban más convencidas de que su código era seguro ([Perry et al. 2023](https://doi.org/10.1145/3576915.3623157)). Esa combinación de más errores y más confianza es justo el riesgo para una empresa sin desarrollador propio. Los fallos que más aparecen en la práctica se explican en [software creado con IA: los cinco riesgos](/es/blog/software-built-with-ai).

**Mantenibilidad.** Un experimento prerregistrado con 151 participantes puso a un segundo grupo de desarrolladores a seguir construyendo sobre código escrito con o sin IA. No hubo diferencias significativas en la facilidad de mantenimiento de ese código ([Borg et al. 2026](https://doi.org/10.1007/s10664-026-10889-1)). Importante: el código original lo escribieron desarrolladores experimentados que evaluaban ellos mismos lo que producía la IA. Por tanto, el resultado no dice nada del código generado por alguien sin conocimientos de programación.

**El mantenimiento como partida de coste.** La investigación clásica sobre mantenimiento de software muestra que el mantenimiento absorbe al menos la mitad de todo el esfuerzo a lo largo de la vida de un software (Lientz y Swanson 1980). La IA reduce sobre todo el coste de la primera versión. Las actualizaciones, los parches de seguridad, las integraciones que cambian y las nuevas peticiones siguen ahí. Ahí está la mayor parte de la factura.

**Qué significa para la pregunta:** una empresa que desarrolla por su cuenta con IA asume el coste de desarrollo, pero también todo el riesgo de seguridad y mantenimiento. Ese riesgo es mayor en software con datos personales, pagos o integraciones con otros sistemas.

## Habilidades y comprensión del propio código

Cuando la IA piensa por ti, entiendes peor tu propio software. Eso afecta a la esencia de desarrollar por tu cuenta: alguien tiene que poder leer, depurar y modificar el código más adelante.

En un RCT con 52 ingenieros, en su mayoría junior, los participantes aprendieron una nueva biblioteca de programación, con o sin IA. De media, el grupo con IA no fue significativamente más rápido pero obtuvo un 15,4% menos en una prueba de comprensión, lectura de código y depuración (d de Cohen 0,74; p 0,01). Quienes lo delegaban todo en la IA obtuvieron los peores resultados. Quienes usaban la IA para pedir explicaciones o para entender primero el código generado conservaron en gran medida el efecto de aprendizaje ([Shen y Tamkin 2026](https://arxiv.org/abs/2601.20245), preprint).

Esto encaja con el hallazgo de METR de que incluso los desarrolladores experimentados sobrestiman lo que ganan con la IA ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)). Una idea adicional de la investigación sobre desarrolladores profesionales: no dejan que los agentes de IA trabajen a ciegas, sino que los dirigen y los controlan paso a paso ([Huang et al. 2025](https://arxiv.org/abs/2512.14012), preprint).

**Qué significa para la pregunta:** la IA traslada la experiencia necesaria de escribir a evaluar. A una empresa sin nadie capaz de evaluar código le falta precisamente la habilidad que la IA no sustituye.

## Make or buy: lo que dice la investigación sobre externalización de TI

La externalización da resultados positivos en el 63% de los casos estudiados, pero el éxito depende menos del proveedor que de lo bien que el cliente dirige la colaboración.

La revisión más completa reúne 1.170 hallazgos de 257 artículos empíricos sobre externalización de TI ([Lacity, Yan y Khan 2017](https://doi.org/10.24251/HICSS.2017.632)). Los patrones principales:

| Factor | Dirección | Consistencia en los estudios |
|---|---|---|
| Reducción de costes como motivo | A favor de externalizar | 47 de 50 hallazgos |
| Papel crítico del sistema para la empresa | A favor de mantenerlo dentro | 12 de 17 |
| Fuerte interdependencia con otros sistemas | A favor de mantenerlo dentro | 5 de 5 |
| Costes de transacción elevados | A favor de mantenerlo dentro | 11 de 13 |
| Comunicación entre cliente y proveedor | Mejor resultado | 14 de 14 |
| Intercambio de conocimiento | Mejor resultado | 21 de 23 |
| Confianza | Mejor resultado | 13 de 16 |
| Gestión de proveedores y contratos por el cliente | Mejor resultado | 14 de 14 y 11 de 11 |
| Capacidad técnica del proveedor | Mejor resultado | 15 de 17 |
| Gran incertidumbre sobre lo que se necesita | Peor resultado | 14 de 20 |
| Rendimiento difícil de medir | Peor resultado | 6 de 9 |

Los propios autores advierten que no se trata de un metaanálisis formal y que muchos estudios son cualitativos. Aun así, el patrón es coherente desde su revisión anterior ([Lacity et al. 2010](https://doi.org/10.1057/jit.2010.21)).

**¿Qué cambia la IA?** La teoría dice: mantén dentro lo que es crítico y está muy entrelazado, externaliza lo que está delimitado y es medible. La IA reduce el coste de desarrollo, pero no los costes de transacción de especificar, revisar y mantener. Esos siguen ahí, tanto si desarrollas por tu cuenta como si externalizas.

**Qué significa para la pregunta:** la elección no es blanco o negro. Externalizar funciona mejor cuando el cliente entiende lo suficiente para dirigir al socio y cuando los acuerdos sobre propiedad, transferencia de conocimiento y mantenimiento están claros.

## Software creado por personas que no son desarrolladores

Que los empleados creen su propio software no es nuevo: primero con Excel y Access, después con plataformas low code y ahora con vibe coding. La investigación sobre esas olas anteriores muestra siempre lo mismo: ganancia rápida para el usuario, riesgos ocultos para la organización.

**Hojas de cálculo.** La investigación sobre errores en hojas de cálculo es unánime: los errores son frecuentes, también en modelos en los que se basan decisiones. Además, sus autores subestiman su frecuencia ([Panko 1998](https://doi.org/10.4018/joeuc.1998040102)).

**Low code y citizen development.** Una revisión sistemática de fuentes científicas y profesionales sobre citizen development menciona, además de la rapidez y la cercanía al trabajo, la gobernanza, la calidad, la seguridad y la dependencia de la plataforma como temas recurrentes ([Binzer y Winkler 2022](https://doi.org/10.1007/978-3-031-20706-8_17)).

**Vibe coding.** Una revisión de 101 fuentes profesionales describe una paradoja entre velocidad y calidad: los usuarios construyen rápido algo que funciona pero a menudo el código no se lee ni se prueba y los problemas aparecen después ([Fawzy, Tahir y Blincoe 2026](https://doi.org/10.1145/3786583.3786866)). Como se trata de literatura gris (blogs, foros, vídeos), el nivel de evidencia es bajo a medio.

**Qué significa para la pregunta:** la IA reduce más que nunca la barrera para crear algo por tu cuenta, pero las lecciones de las hojas de cálculo y el low code siguen vigentes. Para un prototipo o una herramienta interna es aceptable. Para software del que dependen clientes, facturas o producción, no.

## Cuándo desarrollar por tu cuenta y cuándo externalizar

La evidencia no señala una única respuesta sino una elección por aplicación. Cuanto más crítico y entrelazado es el software, más fuerte es el argumento a favor de un socio.

| Situación | Consejo | Por qué, según la literatura |
|---|---|---|
| Prototipo, demo o análisis puntual | Desarrollar por tu cuenta con IA | Mayor ganancia de velocidad en tareas pequeñas y nuevas; los errores tienen pocas consecuencias |
| Herramienta interna sin datos de clientes, pocos usuarios | Desarrollar por tu cuenta, con un responsable fijo | Riesgo aceptable; las lecciones de las hojas de cálculo y el low code siguen vigentes |
| Software con datos personales, pagos o acceso de clientes | Socio, o al menos una revisión externa | Muchas vulnerabilidades en el código de IA y exceso de confianza en los usuarios |
| Núcleo crítico del negocio (CRM, presupuestos, planificación, producción) | Socio, con la propiedad del código en la empresa | Los sistemas críticos y entrelazados exigen experiencia y continuidad; el mantenimiento es el mayor coste |
| Integraciones entre varios sistemas | Socio | La interdependencia aumenta los costes de transacción y el riesgo |
| Empresa con desarrollador propio | Desarrollar por tu cuenta con IA, con revisión y pruebas | La IA potencia a quien sabe evaluar código; mayor ganancia en perfiles junior supervisados |

**Un modelo híbrido es el que mejor encaja con la evidencia.** La empresa sigue siendo propietaria del código y del conocimiento y mantiene así el control estratégico que recomienda la literatura sobre make or buy. Un socio aporta la experiencia que la IA no sustituye: arquitectura, seguridad, revisión y mantenimiento. La empresa puede hacer pequeños cambios por su cuenta con IA, dentro del marco que el socio garantiza.

**Condiciones para que externalizar funcione:** comunicación clara, intercambio de conocimiento, un contrato con acuerdos claros sobre propiedad y mantenimiento y alguien en el lado del cliente que dirija activamente la colaboración.

<div style="margin:2.5rem 0;padding:1.5rem 1.75rem;border-radius:0.75rem;background:#E9F3EE;border:1px solid #C7EBD8">
  <strong style="display:block;font-size:1.15rem;color:#16233D;margin-bottom:0.4rem">¿Dudas entre desarrollar por tu cuenta y externalizar?</strong>
  <p style="margin:0 0 1rem;color:#5B667C"><span class="brand-mark">semanu</span> desarrolla <a href="/es/services/business-software">software empresarial a medida</a> con la IA como motor. Tú sigues siendo propietario del código y nosotros nos ocupamos de la arquitectura, la seguridad y el mantenimiento. Cuéntanos qué quieres construir. Juntos decidimos qué haces tú y qué conviene dejar a un socio. ¿Piensas en un <a href="/es/services/custom-erp">ERP a medida</a>? Puedes calcular tú mismo el precio orientativo.</p>
  <a href="/es/contact"><strong>Contacta con nosotros →</strong></a>
</div>

## Limitaciones y preguntas abiertas

- **Sin comparación directa.** Ningún estudio mide en pymes qué aporta desarrollar con IA frente a externalizar. Las conclusiones combinan investigación sobre productividad con IA, calidad del código y externalización de TI.
- **Los participantes son desarrolladores.** Casi todos los estudios sobre IA evalúan a programadores profesionales. Para personas sin experiencia en programación, los riesgos son probablemente mayores pero apenas se han medido.
- **Las herramientas cambian rápido.** La mayoría de los RCT usan herramientas de 2023 a principios de 2025. Los agentes más recientes pueden puntuar mejor y la continuación de METR apunta en esa dirección; los datos a gran escala de 2026 muestran, eso sí, que también ellos se atascan en la revisión y la puesta en producción.
- **Corto plazo.** Alrededor del 76% de los estudios mide una sola vez. Todavía no hay evidencia sólida sobre el coste del código de IA tras tres a cinco años de mantenimiento.
- **La investigación sobre externalización es anterior a la IA.** Los factores anteriores son sólidos pero aún no se ha comprobado empíricamente si la IA desplaza el equilibrio entre interno y externo.

## Preguntas frecuentes

**¿Es más barato desarrollar software por tu cuenta con IA que externalizarlo?**
Para la primera versión, a menudo sí. Sin embargo, el mantenimiento absorbe al menos la mitad de todo el esfuerzo a lo largo de la vida de un software y la IA apenas abarata esa parte. Para herramientas sencillas y no críticas, desarrollar por tu cuenta compensa. Para software crítico, rara vez.

**¿Cuánto más rápido trabajan los desarrolladores con IA?**
Depende mucho de la tarea. Experimentos de campo encontraron un 26% más de tareas completadas y pruebas de laboratorio hasta un 56% de ahorro de tiempo. En un estudio aleatorizado, desarrolladores experimentados en grandes bases de código existentes fueron en cambio un 19% más lentos con herramientas de principios de 2025. Una continuación de 2026 apunta con cautela a una aceleración.

**¿Es menos seguro el código de la IA?**
En un análisis de 2021 con 1.689 programas para tareas sensibles en seguridad, alrededor del 40% contenía una vulnerabilidad conocida. En un experimento, los usuarios de un asistente de IA escribieron código menos seguro y a la vez estaban más convencidos de que era seguro. Sigue siendo necesaria una revisión por parte de alguien con experiencia.

**¿Qué es un modelo híbrido?**
La empresa sigue siendo propietaria del código y del conocimiento. Un socio se encarga de la arquitectura, la seguridad, la revisión y el mantenimiento. La empresa puede hacer pequeños cambios por su cuenta con IA, dentro del marco que el socio garantiza.

## Fuentes

**IA y productividad**

- Becker, J., Rush, N. et al. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR. [arXiv 2507.09089](https://arxiv.org/abs/2507.09089). Continuación: We are Changing our Developer Productivity Experiment Design, METR, 2026. [metr.org](https://metr.org/blog/2026-02-24-uplift-update/)
- Cui, Z. K., Demirer, M., Jaffe, S., Musolff, L., Peng, S. y Salz, T. (2026). The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers. Management Science. [doi 10.1287/mnsc.2025.00535](https://doi.org/10.1287/mnsc.2025.00535)
- Demirer, M., Musolff, L. y Yang (2026). NBER Working Paper 35275. [nber.org/papers/w35275](https://www.nber.org/papers/w35275)
- DORA (2024). Accelerate State of DevOps Report 2024. Google Cloud. [dora.dev](https://dora.dev/research/2024/dora-report/)
- Paradis, E., Grey, K. et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. [arXiv 2410.12944](https://arxiv.org/abs/2410.12944)
- Peng, S., Kalliamvakou, E. et al. (2023). The Impact of AI on Developer Productivity: Evidence from GitHub Copilot. [arXiv 2302.06590](https://arxiv.org/abs/2302.06590)

**Calidad, seguridad y habilidades**

- Borg, M., Hewett, D., Hagatulah, N. et al. (2026). Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability. Empirical Software Engineering. [doi 10.1007/s10664-026-10889-1](https://doi.org/10.1007/s10664-026-10889-1)
- Huang, R., Reyna, A. et al. (2025). Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025. [arXiv 2512.14012](https://arxiv.org/abs/2512.14012)
- Pearce, H., Ahmad, B., Tan, B. et al. (2025). Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions. Communications of the ACM. [doi 10.1145/3610721](https://doi.org/10.1145/3610721)
- Perry, N., Srivastava, M., Kumar, D. y Boneh, D. (2023). Do Users Write More Insecure Code with AI Assistants? ACM CCS. [doi 10.1145/3576915.3623157](https://doi.org/10.1145/3576915.3623157)
- Shen, J. H. y Tamkin, A. (2026). How AI Impacts Skill Formation. [arXiv 2601.20245](https://arxiv.org/abs/2601.20245)

**Revisiones sistemáticas**

- Geruslu, V., Aliyeva, Z. et al. (2026). Factors Influencing the Quality of AI-Generated Code: A Synthesis of Empirical Evidence. [arXiv 2603.25146](https://arxiv.org/abs/2603.25146)
- Mohamed, A., Assi, M. y Guizani, M. (2026). The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study. ACM TOSEM. [arXiv 2507.03156](https://arxiv.org/abs/2507.03156)
- Sergeyuk, A., Zakharov, I. et al. (2026). Human-AI Experience in Integrated Development Environments: A Systematic Literature Review. Empirical Software Engineering 31, 55. [arXiv 2503.06195](https://arxiv.org/abs/2503.06195)
- Wittig, A., Mailach, A. y Siegmund, J. (2026). Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity. ASE 2026. [arXiv 2611.21632](https://arxiv.org/abs/2611.21632)

**Externalización y software creado por no desarrolladores**

- Binzer, B. y Winkler, T. J. (2022). Democratizing Software Development: A Systematic Multivocal Literature Review and Research Agenda on Citizen Development. [doi 10.1007/978-3-031-20706-8_17](https://doi.org/10.1007/978-3-031-20706-8_17)
- Fawzy, A., Tahir, A. y Blincoe, K. (2026). Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook, a Grey Literature Review. [doi 10.1145/3786583.3786866](https://doi.org/10.1145/3786583.3786866)
- Lacity, M. C., Khan, S., Yan, A. y Willcocks, L. P. (2010). A Review of the IT Outsourcing Empirical Literature and Future Research Directions. Journal of Information Technology. [doi 10.1057/jit.2010.21](https://doi.org/10.1057/jit.2010.21)
- Lacity, M. C., Yan, A. y Khan, S. A. (2017). Review of 23 Years of Empirical Research on Information Technology Outsourcing Decisions and Outcomes. Proceedings of the 50th Hawaii International Conference on System Sciences. [doi 10.24251/HICSS.2017.632](https://doi.org/10.24251/HICSS.2017.632)
- Lientz, B. P. y Swanson, E. B. (1980). Software Maintenance Management. Addison-Wesley.
- Panko, R. R. (1998). What We Know About Spreadsheet Errors. Journal of End User Computing. [doi 10.4018/joeuc.1998040102](https://doi.org/10.4018/joeuc.1998040102)

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"¿Es más barato desarrollar software por tu cuenta con IA que externalizarlo?","acceptedAnswer":{"@type":"Answer","text":"Para la primera versión, a menudo sí. Sin embargo, el mantenimiento absorbe al menos la mitad de todo el esfuerzo a lo largo de la vida de un software y la IA apenas abarata esa parte. Para herramientas sencillas y no críticas, desarrollar por tu cuenta compensa. Para software crítico, rara vez."}},{"@type":"Question","name":"¿Cuánto más rápido trabajan los desarrolladores con IA?","acceptedAnswer":{"@type":"Answer","text":"Depende mucho de la tarea. Experimentos de campo encontraron un 26% más de tareas completadas y pruebas de laboratorio hasta un 56% de ahorro de tiempo. En un estudio aleatorizado, desarrolladores experimentados en grandes bases de código existentes fueron en cambio un 19% más lentos con herramientas de principios de 2025. Una continuación de 2026 apunta con cautela a una aceleración."}},{"@type":"Question","name":"¿Es menos seguro el código de la IA?","acceptedAnswer":{"@type":"Answer","text":"En un análisis de 2021 con 1.689 programas para tareas sensibles en seguridad, alrededor del 40% contenía una vulnerabilidad conocida. En un experimento, los usuarios de un asistente de IA escribieron código menos seguro y a la vez estaban más convencidos de que era seguro. Sigue siendo necesaria una revisión por parte de alguien con experiencia."}},{"@type":"Question","name":"¿Qué es un modelo híbrido?","acceptedAnswer":{"@type":"Answer","text":"La empresa sigue siendo propietaria del código y del conocimiento. Un socio se encarga de la arquitectura, la seguridad, la revisión y el mantenimiento. La empresa puede hacer pequeños cambios por su cuenta con IA, dentro del marco que el socio garantiza."}}]}
</script>
