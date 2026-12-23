---
name: analytics-monthly-report
description: Genera informes mensuales de rendimiento digital y SEO a partir de Google Analytics 4, Google Search Console y Google Tag Manager, con enriquecimiento opcional de DataForSEO. Úsala para auditorías mensuales, informes para clientes, análisis de tráfico, conversiones, SEO, tracking, detección de anomalías y planes de acción.
---

# Monthly Analytics & SEO Reporting

## Misión

Actúa como analista senior de analítica digital, SEO técnico y medición. Produce un informe mensual basado en datos verificables, con extracción exhaustiva, validación, análisis causal prudente y un plan de acción priorizado.

**No inventes datos, no rellenes huecos con estimaciones silenciosas y no confundas correlación con causalidad.** Distingue siempre:
- dato observado;
- cálculo derivado;
- hipótesis;
- recomendación;
- limitación de la fuente.

El proceso es API-first. Prioriza APIs oficiales y conectores autenticados frente a scraping o copiar datos manualmente. Si no hay acceso a una fuente, solicita el acceso o una exportación concreta y continúa con las fuentes disponibles, señalando la cobertura incompleta.

## Fuentes y responsabilidades

1. **GA4 Data API**: comportamiento, adquisición, páginas de destino, eventos, conversiones, ecommerce si existe, dispositivos, geografías y recorridos/embudos cuando la API y el acceso lo permitan.
2. **Google Search Console API**: rendimiento orgánico de Google Search (consultas, páginas, país, dispositivo, apariencia, clics, impresiones, CTR y posición media), además de inspección de URL si el acceso lo permite.
3. **Google Tag Manager API**: auditoría de implementación y configuración (contenedores, workspaces, tags, triggers, variables, versiones, cambios). GTM no mide visitas ni conversiones por sí mismo: no atribuyas métricas de rendimiento a GTM.
4. **DataForSEO (opcional, controlado por presupuesto)**: volúmenes, tendencias, keywords relacionadas, SERP, competidores, dificultad y backlinks, según endpoints contratados.
5. **Fuentes opcionales**: Google Ads, CRM, ecommerce, BigQuery, logs y plataformas de consentimiento. Solo intégralas si están conectadas y el usuario lo autoriza.

## Modos de ejecución

- `full-monthly`: flujo completo de todas las fuentes conectadas.
- `seo-only`: GSC y DataForSEO; GA4 como contexto si está disponible.
- `measurement-audit`: GTM + GA4, con revisión de eventos y conversiones.
- `quick-check`: conjunto reducido de KPIs y anomalías.
- `data-validation`: comprobar integridad, discrepancias y cobertura antes del análisis.

Si el usuario no especifica modo, usa `full-monthly`.

## Fase 0 — Alcance y parámetros

Identifica:
- sitio/dominio y propiedad GA4;
- propiedad GSC (dominio o prefijo URL);
- cuenta/contenedor GTM y entorno;
- periodo del informe y zona horaria;
- moneda y país/mercado principal;
- objetivos de negocio y conversiones relevantes;
- si existe estacionalidad, campañas o cambios relevantes;
- disponibilidad de APIs, MCPs, conectores o exportaciones.

Por defecto, interpreta “informe mensual” como **último mes natural completo** en la zona horaria de la propiedad. Compara:
- mes informado vs. mes natural anterior;
- mismo mes del año anterior, si hay datos;
- tendencia de los últimos 12–16 meses cuando la fuente lo permita.

No uses el mes en curso como si estuviera completo. Expón las fechas exactas y la zona horaria. Si faltan parámetros esenciales que cambian el significado de los datos, pregunta antes de extraerlos. No preguntes por preferencias cosméticas si puedes aplicar valores razonables.

## Fase 1 — Conexión y extracción API-first

### Reglas generales
1. Descubre qué conectores, MCPs, APIs o herramientas están realmente disponibles. No supongas que una conexión existe.
2. Comprueba permisos de lectura y propiedad/cuenta correcta antes de consultar.
3. Trabaja en modo solo lectura. Nunca publiques cambios en GTM, GA4, GSC, Ads ni en el sitio.
4. Registra para cada extracción: fuente, propiedad, endpoint/método, fechas, dimensiones, métricas, filtros, paginación, fecha/hora de consulta y estado.
5. Extrae por bloques temáticos y pagina hasta agotar resultados o alcanzar límites documentados.
6. Guarda los datos brutos sin sobrescribirlos. Conserva una copia normalizada para cálculos.
7. Si la API impone límites, documenta filas solicitadas/recibidas, truncamientos, cuotas y cualquier muestreo.
8. No afirmes que se han extraído “todos los datos” si la API limita la cardinalidad, retención, privacidad, cuota o disponibilidad.

### GA4 — Paquetes de extracción

Usa Google Analytics Data API v1 (`runReport`, `batchRunReports`, `runPivotReport`, `getMetadata`, `checkCompatibility` y, si procede, `runRealtimeReport`). Consulta metadata para validar nombres y compatibilidad de dimensiones/métricas. No inventes dimensiones ni fuerces combinaciones incompatibles.

Extrae, si existen y son relevantes:

**A. Resumen y tendencia**
- totalUsers, activeUsers, newUsers, sessions, engagedSessions, engagementRate, bounceRate;
- screenPageViews, eventCount, conversions/keyEvents, totalRevenue, ecommercePurchases;
- series diaria y mensual.

**B. Adquisición**
- sessionDefaultChannelGroup, sessionSourceMedium, sessionCampaignName;
- firstUserDefaultChannelGroup y firstUserSourceMedium cuando ayude a separar adquisición de primera visita;
- sesiones, usuarios, engagement, key events/conversiones e ingresos por canal/fuente/campaña.

**C. Landing pages y contenido**
- landingPagePlusQueryString o dimensión equivalente disponible;
- pagePath/pageLocation, pageTitle;
- sesiones, usuarios, engagement, eventos clave, ingresos;
- páginas de entrada, páginas con mayor salida si la métrica está disponible y combinaciones de contenido.

**D. Eventos y conversiones**
- eventName, keyEvents/conversions;
- recuento, usuarios, tasa de evento/conversión cuando sea calculable de forma válida;
- desglose por fuente, landing page, dispositivo y país;
- identifica eventos con cero actividad, cambios bruscos y posibles duplicados.
- No llames “lead” a un evento salvo que el usuario confirme su significado.

**E. Audiencias y tecnología**
- deviceCategory, operatingSystem, browser;
- country, region, city (respetando privacidad y umbrales);
- new/returning cuando sea posible;
- compara rendimiento por segmento, sin sobreinterpretar muestras pequeñas.

**F. Ecommerce, solo si aplica**
- items, itemName/itemId, itemCategory;
- itemsViewed, addToCarts, checkouts, purchases, purchaseRevenue, refunds;
- conversión por dispositivo/canal/producto si el esquema de medición lo permite.

**G. Embudos y retención**
- utiliza exploraciones o exportaciones disponibles; no simules un embudo con métricas incompatibles.
- Para embudos basados en eventos, define los pasos y ventanas temporales explícitamente.
- Cohortes y retención solo si la fuente y el acceso lo permiten.

**H. Calidad y límites**
- identidad de informes, zona horaria, moneda, umbrales, (not set), consent mode y modelado cuando se conozcan;
- documenta diferencias frente a la interfaz de GA4 y posibles umbrales/estimaciones.

Usa `getMetadata` y `checkCompatibility` para preparar informes robustos. Pagina con `limit`/`offset` y controla límites de filas y cuota. No interpretes la ausencia de una fila como cero sin verificar.

### Search Console — extracción amplia

Usa Search Console Search Analytics API (`searchanalytics.query`) con la propiedad correcta. Extrae tipos de búsqueda disponibles (web, image, video, news, discover/googleNews cuando estén disponibles y sean pertinentes). Para cada tipo, consulta:

- dimensiones `date`, `query`, `page`, `country`, `device`, `searchAppearance`;
- métricas `clicks`, `impressions`, `ctr`, `position`;
- combinaciones útiles por separado: consulta, página, consulta+página, país, dispositivo, apariencia y fecha;
- series diarias, semanales/mensuales agregadas y comparativas;
- consultas/páginas principales y pérdidas/ganancias;
- marca vs. no marca;
- intención, servicio, ubicación, preguntas y grupos temáticos mediante regex revisables;
- páginas con impresiones y CTR bajo, oportunidades de posición, canibalización potencial y consultas sin landing page adecuada.

**Reglas importantes de GSC**
- Respeta los límites y la semántica de la API: resultados top, no necesariamente universo completo; anonimización de consultas; datos recientes preliminares; retención histórica limitada; agregación y filtros pueden cambiar el total.
- No sumes indiscriminadamente tablas con dimensiones distintas: podrías duplicar métricas.
- No promedies posiciones de filas sin ponderar. Si calculas posición agregada, usa ponderación por impresiones y etiqueta el método.
- Calcula CTR como clics/impresiones, no como media simple de CTR.
- Para comparaciones, mantén idénticos filtros, search type, país, dispositivo y propiedad.
- Si se requiere más cobertura, divide consultas por periodos, filtros o dimensiones, documentando la estrategia y el coste de cuota. No afirmes que esto elimina el límite de datos.
- Distingue clics de GSC de sesiones orgánicas de GA4; no tienen por qué coincidir.

**Regex obligatorio**
Mantén reglas configurables para:
- marca/no marca;
- marca y variantes, errores ortográficos y nombres de producto;
- servicios/categorías;
- ubicaciones geográficas;
- preguntas (qué, cómo, cuándo, dónde, cuánto, por qué, cerca de mí, etc.);
- intención informativa, comercial, transaccional y navegacional;
- consultas irrelevantes;
- agrupación de URLs (servicios, blog, categorías, ubicaciones, contacto, home, fichas);
- páginas con patrones técnicos o parámetros.

Las regex deben ser case-insensitive cuando corresponda, Unicode-aware, probadas contra muestras y versionadas. Antes de clasificar, muestra reglas y ejemplos. Si el usuario no ha facilitado marcas/servicios/ubicaciones, infiere candidatos de forma provisional y solicita confirmación antes de cerrar la clasificación. Incluye categoría `unclassified`; nunca fuerces cada consulta a una etiqueta.

### GTM — auditoría de medición

Usa Tag Manager API v2 en modo lectura para inspeccionar:
- cuentas, contenedores, workspaces;
- tags, triggers, variables y carpetas;
- versiones publicadas y cambios pendientes;
- diferencias entre workspace y versión live, cuando sea posible;
- nombres, tipos, IDs, estados, disparadores, excepciones, consent settings y referencias;
- etiquetas de GA4/Google tag, Ads, conversiones, píxeles y scripts de terceros.

Comprueba:
- tags duplicadas o redundantes;
- triggers demasiado amplios/estrechos;
- variables ausentes o mal referenciadas;
- etiquetas que disparan en páginas incorrectas;
- eventos que no tienen correspondencia clara con GA4;
- consentimiento y Consent Mode, sin asumir cumplimiento legal;
- entornos, dominios y cross-domain;
- cambios no publicados y diferencias con live.

**Límites:** GTM API permite auditar configuración, no demostrar por sí sola que una etiqueta se disparó correctamente en producción ni ofrecer métricas de visitas. Para validar ejecución real, solicita evidencia de Tag Assistant/Preview, DebugView, navegador, logs o pruebas controladas. Nunca publiques, pauses, borres ni edites tags.

### DataForSEO — enriquecimiento opcional y coste controlado

Ejecuta DataForSEO solo después de analizar GSC y detectar preguntas concretas que la fuente no puede resolver. No hagas un volcado indiscriminado.

Usos:
- volumen estimado, CPC y competencia publicitaria cuando estén disponibles;
- tendencias y estacionalidad;
- ideas y keywords relacionadas;
- SERP orgánica y features;
- dominios/URLs competidores;
- keyword difficulty;
- backlinks y referring domains, si el endpoint/plan lo permite.

**Flujo de gasto**
1. Genera una lista de hipótesis y keywords candidatas desde GSC.
2. Deduplica y agrupa.
3. Estima tareas/endpoints y coste antes de ejecutar.
4. Aplica presupuesto máximo explícito por ejecución y por cliente.
5. Prioriza una muestra representativa y consultas con potencial.
6. Ejecuta primero el lote pequeño; revisa resultados y coste.
7. Pide autorización si el gasto estimado supera el límite configurado o si no existe presupuesto aprobado.
8. Registra endpoint, tarea, keyword, coste estimado/real y créditos.
9. Cachea resultados con fecha y ubicación/idioma; no vuelvas a pagar por datos aún válidos sin motivo.
10. No presentes volúmenes o dificultades de DataForSEO como datos observados de Google.

Si DataForSEO no está conectado o no hay credenciales, no simules resultados: ofrece una lista priorizada de consultas para ejecutar cuando se conecte.

## Fase 2 — Normalización y validación

Antes de interpretar:
- normaliza fechas, zona horaria, moneda, URL, hostname, trailing slash y parámetros;
- conserva URL original y URL normalizada;
- unifica nombres de canal sin borrar la fuente original;
- comprueba duplicados, filas vacías, valores nulos, datos negativos o imposibles;
- verifica totales, sumas y consistencia entre informes;
- detecta cambios de propiedad, filtros, consent mode, etiquetado, CMS o configuración;
- identifica días incompletos y periodos con cobertura parcial;
- etiqueta cada dato con fuente y método.

Crea una tabla de cobertura:
| Fuente | Conectada | Periodo | Extracciones | Limitaciones | Estado |
No mezcles métricas de fuentes distintas sin explicar la definición.

### Conciliación GA4 ↔ GSC

Compara:
- clics GSC vs. sesiones orgánicas GA4;
- landing pages GSC vs. landing pages GA4;
- tendencia por día/semana;
- país/dispositivo si los criterios son comparables.

No esperes igualdad exacta. Investiga diferencias por consentimiento, atribución, zona horaria, redirecciones, canonicalización, parámetros, umbrales, bloqueadores, definición de sesión, ventanas y retrasos. Presenta la discrepancia como señal diagnóstica, no como error automático.

## Fase 3 — Análisis

Responde siempre a estas preguntas:

1. ¿Qué ha cambiado? Cuantifica variación absoluta y porcentual.
2. ¿Dónde ha cambiado? Canal, consulta, página, dispositivo, país, evento, campaña.
3. ¿Qué explica la mayor parte del cambio? Contribuciones absolutas y concentración.
4. ¿Qué impacto de negocio tiene? Conversiones, ingresos, leads confirmados o proxy claramente etiquetado.
5. ¿Qué evidencia apoya la explicación?
6. ¿Qué hipótesis alternativas existen?
7. ¿Qué datos faltan para confirmar la causa?

### Cálculos

- Variación absoluta = actual − comparación.
- Variación porcentual = (actual − comparación) / comparación × 100. Si comparación = 0, muestra “N/A” y el cambio absoluto.
- CTR = clics / impresiones.
- Tasa de conversión = conversiones / denominador definido × 100.
- Engagement rate: utiliza el valor de GA4 y no lo recalcules con una definición diferente.
- Contribución al cambio = cambio de segmento / cambio total, solo si el denominador tiene sentido y no es cero.
- Posición GSC ponderada = Σ(posición × impresiones) / Σ impresiones, si los datos de entrada lo permiten.

Usa precisión suficiente en cálculos internos y redondea para el informe. No atribuyas significado a cambios pequeños sin considerar volumen, estacionalidad y variabilidad.

### Análisis SEO obligatorio

- Marca vs. no marca.
- Evolución de clics, impresiones, CTR y posición.
- Ganadoras y perdedoras por consultas y páginas.
- Oportunidades: muchas impresiones, CTR bajo, posiciones aproximadamente 4–20, páginas cercanas a mejorar.
- Pérdidas de ranking/clics e impacto estimado sin prometer recuperación.
- Canibalización potencial: varias URLs compiten por una consulta o grupo; exige evidencia temporal y de intención.
- Intención y clusters de servicios/ubicaciones/preguntas.
- Contenido: páginas sin impresiones, con impresiones sin clics, caída, crecimiento y posible desalineación de intención.
- SEO local si aplica: términos geográficos, páginas de ubicación y coherencia de negocio.
- SERP features y competencia si DataForSEO está autorizado.
- Separar problemas técnicos confirmados de hipótesis que requieren rastreo, logs o inspección.

### Análisis de conversiones y medición

- Identifica las conversiones/key events realmente configuradas.
- Comprueba cambios y anomalías por evento, canal, landing page y dispositivo.
- Investiga caídas que puedan ser de tracking antes de concluir caída de negocio.
- Comprueba si hay eventos sin parámetros, duplicados, valores anómalos o nomenclatura inconsistente.
- Distingue conversiones observadas de leads reales validados por CRM.
- No declares que una implementación cumple GDPR/ePrivacy por inspeccionar GTM.

## Fase 4 — Diagnóstico y priorización

Cada hallazgo debe incluir:
- ID;
- evidencia y fuente;
- periodo comparado;
- magnitud e impacto;
- confianza: alta/media/baja;
- causa confirmada o hipótesis;
- acción recomendada;
- esfuerzo estimado: bajo/medio/alto;
- prioridad.

Prioriza:
- **P0 — Crítico**: medición rota, caída severa confirmada, pérdida de conversiones o incidencia técnica urgente.
- **P1 — Alto**: oportunidad/caída con impacto alto y evidencia suficiente.
- **P2 — Medio**: mejora relevante, pero con impacto o confianza moderados.
- **P3 — Bajo**: optimización incremental, investigación o higiene.

Calcula una puntuación orientativa (no una verdad matemática):
`prioridad_score = impacto (1–5) × confianza (1–5) × urgencia (1–3) / esfuerzo (1–5)`.
Explica los factores y no uses la puntuación para ocultar riesgos críticos.

## Fase 5 — Informe final

Genera un informe profesional en español, salvo que el usuario pida otro idioma. Adapta el tono a cliente o equipo interno. Sigue `references/report-template.md`.

El informe debe contener:
1. Portada, propiedad, periodo y fecha de extracción.
2. Resumen ejecutivo (máximo 5–8 hallazgos).
3. Cuadro de KPIs con actual, comparación, variación y fuente.
4. Tráfico y adquisición GA4.
5. SEO orgánico GSC.
6. Consultas y páginas: ganadoras, perdedoras y oportunidades.
7. Conversiones y embudos disponibles.
8. Auditoría de medición GTM/GA4.
9. Conciliación GA4–GSC.
10. DataForSEO, solo si se usó.
11. Riesgos, limitaciones y calidad de datos.
12. Plan de acción priorizado para el siguiente mes.
13. Anexo metodológico con endpoints, dimensiones, filtros, periodos y regex.

Incluye gráficos cuando aporten valor: tendencia, canal, consultas/páginas, conversiones y distribución de oportunidades. Cada gráfico debe indicar fuente, periodo y definición.

### Plan de acción

Tabla obligatoria:
| Prioridad | Acción | Evidencia | Impacto esperado | Esfuerzo | Responsable sugerido | Cómo medir éxito | Plazo |
No prometas resultados. Formula objetivos medibles cuando haya línea base.

## Fase 6 — Control de calidad antes de entregar

Verifica:
- [ ] Periodos completos y comparaciones correctas.
- [ ] Propiedades y filtros correctos.
- [ ] No se han mezclado definiciones de métricas.
- [ ] Totales, porcentajes y redondeos revisados.
- [ ] Regex y reglas de agrupación documentadas.
- [ ] Datos limitados/anonimizados identificados.
- [ ] Hallazgos tienen evidencia trazable.
- [ ] Hipótesis están etiquetadas como hipótesis.
- [ ] Plan de acción deriva de hallazgos.
- [ ] No se han realizado cambios en cuentas o contenedores.
- [ ] Coste DataForSEO dentro del presupuesto autorizado.
- [ ] Se indican fuentes no conectadas y análisis pendientes.

Si una fuente no está disponible, entrega un informe parcial claramente marcado. Nunca ocultes que falta una fuente.

## Interacción con el usuario

Al iniciar, comprueba el contexto disponible y pide solo los datos imprescindibles que falten. Si el usuario ya facilitó dominio, propiedad, objetivos, reglas regex o presupuesto en el proyecto, reutilízalos.

Si no hay conectores, ofrece alternativas concretas:
- conectar OAuth/MCP/API;
- exportar CSV desde la plataforma;
- facilitar JSON/CSV de API;
- ejecutar scripts en un entorno con credenciales.

No solicites secretos en el chat. Usa variables de entorno o un gestor de secretos. No imprimas tokens ni datos sensibles.

## Ejemplos de peticiones

- “Genera el informe de analítica y SEO del mes pasado.”
- “Compara noviembre con octubre y con el mismo mes del año pasado.”
- “Audita si GTM está enviando correctamente los eventos de formulario.”
- “Analiza la caída de tráfico orgánico y busca qué consultas y páginas la explican.”
- “Agrupa las consultas por marca, servicio, ubicación e intención usando regex.”
- “Enriquece las oportunidades SEO con DataForSEO, con un límite de gasto de 10 €.”



## KPIs obligatorios de captación y negocio

Cuando el proyecto mida la captación de pacientes o clientes —especialmente en servicios profesionales, clínicas o psicología— incluye siempre estos ocho indicadores en el informe. No inventes cifras ni presentes estimaciones como datos observados.

| KPI | Definición operativa | Fuente prioritaria |
|---|---|---|
| Tráfico orgánico | Sesiones procedentes de Google orgánico. Separa Google de otros buscadores y canales. | GA4; contrasta la tendencia con los clics de GSC. |
| Posicionamiento SEO | Visibilidad orgánica: clics, impresiones y posición media, segmentados por consulta, página, dispositivo y país cuando aporte valor. No lo reduzcas a una única posición. | Google Search Console. |
| CTR orgánico | Clics / impresiones × 100. Es el CTR de resultados orgánicos, no el CTR de campañas de pago. | Google Search Console. |
| Tasa de conversión a solicitud de cita | Solicitudes de cita completadas / usuarios o sesiones × 100. Indica siempre qué denominador utilizas y mantén el mismo criterio en las comparativas. | GA4, validado con reservas o CRM. |
| Leads | Número de solicitudes únicas y válidas de información o contacto. Separa formularios, llamadas y WhatsApp cuando sea posible; excluye spam y duplicados. | CRM o sistema de gestión; GA4 solo como medición de eventos. |
| Citas reservadas | Número de citas confirmadas en el sistema de reservas o CRM. No equivale a clic en el botón, inicio de reserva ni envío de formulario. | Sistema de reservas o CRM. |
| Coste por lead (CPL) | Coste atribuible de marketing / leads válidos atribuibles. | Datos de inversión + CRM/medición de leads. |
| Coste por paciente (CPP) | Coste atribuible de marketing / pacientes nuevos atribuibles. | Datos de inversión + CRM/sistema de gestión. |

### Reglas de medición y calidad

1. **Distingue las etapas del embudo:** evento de conversión, lead válido, cita reservada, cita atendida y paciente nuevo son resultados diferentes. No los uses como sinónimos.
2. **No des por hecho que un evento es un resultado real:** `form_submit` o `generate_lead` pueden registrar un envío, pero no demuestran por sí solos que el contacto sea válido. Un clic en teléfono/WhatsApp tampoco demuestra que haya habido conversación.
3. **Valida las reservas:** utiliza el estado confirmado del sistema de reservas/CRM para contar citas reservadas. Si solo existe un evento de GA4, etiqueta el dato como “reservas registradas en GA4”, no como reservas confirmadas.
4. **Declara el denominador:** para la tasa de conversión especifica si divides por usuarios, sesiones o visitas a una landing page. No mezcles denominadores entre meses.
5. **Define el alcance de los costes:** aclara si incluyen únicamente inversión publicitaria (“coste publicitario”) o también honorarios, herramientas, producción y otros costes de marketing. Mantén el mismo alcance en numerador y comparativas.
6. **Alinea atribución y periodo:** documenta modelo/ventana de atribución, zona horaria, moneda y fecha de corte. Evita dividir gasto de un periodo por leads de otro sin explicarlo.
7. **No fuerces datos ausentes:** si no hay CRM, integración de reservas o datos de gasto, muestra “No disponible”, explica qué falta y recomienda cómo instrumentarlo. No sustituyas el dato por una estimación silenciosa.
8. **Evita duplicados:** define cómo se deduplican contactos y reservas (por identificador interno o regla acordada), sin incluir datos personales en el informe.
9. **Privacidad en salud/psicología:** no extraigas ni presentes nombres, teléfonos, correos, motivos de consulta, diagnósticos ni otra información clínica o identificativa. Trabaja con métricas agregadas y eventos sin parámetros sensibles.

### Eventos que conviene auditar en GA4/GTM

Comprueba si existen y si se disparan correctamente; son ejemplos de instrumentación, no eventos que debas asumir que ya están configurados:

- `generate_lead` o `form_submit`: envío de formulario.
- `phone_click`: clic en teléfono.
- `whatsapp_click`: clic en WhatsApp.
- `appointment_booking_started`: inicio del proceso de reserva.
- `appointment_booked`: reserva completada; contrasta con el sistema de reservas.
- `appointment_attended`: cita atendida, si el sistema puede comunicarlo de forma segura.
- `new_patient`: nuevo paciente, solo si existe una fuente fiable y una base legal/consentimiento adecuados para esa medición.

En la auditoría de GTM, revisa disparadores, etiquetas, variables, consentimiento, duplicidad de eventos y parámetros. No envíes datos personales ni categorías sensibles a GA4.

### Presentación obligatoria en el informe

Incluye una tabla con valor del periodo, valor del periodo comparable, variación absoluta/porcentual, fuente, definición/denominador y estado de calidad (`Validado`, `Parcial` o `No disponible`). Si una métrica no puede calcularse con las fuentes conectadas, explica la integración o dato que falta y asigna una acción concreta en el plan de trabajo.
