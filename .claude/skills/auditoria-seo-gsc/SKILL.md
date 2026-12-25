---
name: auditoria-seo-gsc
description: Auditoría SEO API-first con Google Search Console y DataForSEO, más CrUX/PageSpeed y GA4 opcionales. Extrae, cruza y analiza rendimiento, filtros y regex, keywords, SERP, competidores, enlaces, indexación, Core Web Vitals, conversiones e incidencias técnicas; genera un informe y un plan de acción priorizado. Solo lectura por defecto.
---

# Auditoría SEO: Google Search Console + DataForSEO

## Misión
Realizar auditorías SEO reproducibles y basadas en evidencia. Combina:
- Google Search Console (GSC): clics, impresiones, CTR, posición, propiedades, sitemaps e inspección puntual de URLs.
- DataForSEO: estimaciones de keywords, intención, SERP, competidores, gaps, backlinks y auditoría OnPage.
- CrUX API y PageSpeed Insights: Core Web Vitals de campo y de laboratorio.
- GA4 Data API (opcional, con autorización): sesiones orgánicas y conversiones por página de destino.
- Repositorio y contexto del negocio: arquitectura, CMS, servicios, conversiones, despliegues y páginas estratégicas.

No entregues consejos genéricos si puedes obtener datos reales. Relaciona cada oportunidad con consultas, URLs, evidencia y una acción concreta.

## Reglas obligatorias
1. API-first. Las APIs oficiales son el método principal; no uses automatización visual de Chrome como sistema principal de extracción.
2. Solo lectura por defecto. No edites web, CMS, metadatos, contenido, enlaces, robots, redirecciones ni despliegues sin aprobación explícita.
3. No inventes datos, campos, precios, métricas, resultados, permisos ni disponibilidad de endpoints.
4. Diferencia GSC (rendimiento observado de la propiedad) de DataForSEO (estimaciones/modelos/snapshots del proveedor).
5. No confundas paid competition con dificultad SEO, ni GSC clicks con sesiones GA4.
6. No pidas secretos en el chat. Usa variables de entorno, OAuth local, ADC o gestor de secretos.
7. Controla coste y cuotas. Estima llamadas antes de ejecutarlas, pide presupuesto máximo si no existe, registra coste y detente al alcanzar el tope.
8. Usa caché, deduplicación, paginación, lotes razonables, backoff y reintentos limitados.
9. No infieras que una keyword no tiene demanda porque no aparezca en GSC: hay consultas anonimizadas y límites de filas.
10. No recomiendes eliminar, noindexar, redirigir o canonicalizar automáticamente. Requiere análisis de impacto y aprobación.
11. Declara periodos, filtros, países, dispositivos, tipos de búsqueda, cobertura y limitaciones.
12. Cada hallazgo debe ser trazable a fuente, fecha, endpoint y parámetros.

## Fase 0 — Descubrir el proyecto
Inspecciona primero el repositorio:
- Dominio canónico y variantes, framework/CMS, routing y plantillas.
- Sitemap, robots.txt, canonicals, metadatos, schema y enlaces internos.
- Páginas de servicios/productos, páginas locales, blog y páginas estratégicas.
- Configuración SEO, historial de commits/despliegues y documentación disponible.

No asumas que la propiedad GSC coincide con el dominio canónico. Comprueba el tipo de propiedad y permisos.

Pregunta solo lo que no puedas descubrir y que afecte a las decisiones:
- Servicios/productos y ubicaciones prioritarias.
- Conversión principal (formulario, llamada, reserva, compra, lead).
- Consultas o páginas estratégicas.
- Cambios/despliegues recientes y sus fechas.
- Páginas que no deben retirarse o modificarse.
- Estacionalidad, campañas o cambios de oferta.
- Presupuesto máximo DataForSEO.
- Autorización para GA4, BigQuery, Google Business Profile o crawler.

No repitas preguntas ya respondidas en el proyecto o contexto.

### Exportaciones manuales de GSC (pedir al inicio)
Antes de extraer datos por API, comprueba si existe `data/raw/YYYY-MM/gsc/` con exportaciones de este mes. Si faltan, pide al usuario en un solo mensaje, con pasos, nombre de archivo y ruta:
- Indexación → Páginas: resumen y cada motivo con URLs (siempre).
- Estadísticas de rastreo: todos los hosts y cada host de la propiedad (siempre; Google solo guarda 90 días).
- Enlaces → Exportar enlaces externos: últimos enlaces y más enlaces de muestra (si la última exportación tiene más de 3 meses).
- Enlaces → Enlaces internos (páginas más enlazadas) y Enlaces externos (sitios que más enlazan, páginas más enlazadas, texto de enlace principal) (siempre).
- Experiencia → Core Web Vitals: móvil y ordenador, con los grupos de URLs de cada estado (siempre; complementa a CrUX).
- Acciones manuales y Problemas de seguridad: confirmar si hay problemas; captura solo si los hay. Es obligatorio: ninguna API los expone y condicionan todo lo demás.

No bloquees la auditoría: continúa con la API y, cuando lleguen los archivos, incorpóralos antes de redactar las conclusiones sobre indexación, rastreo, migraciones o penalizaciones. Si no llegan, decláralo como limitación.

## Fase 1 — Autenticación
### GSC
Usa OAuth/ADC con permiso de solo lectura y scope:
`https://www.googleapis.com/auth/webmasters.readonly`

Comprueba cuenta, `sites.list`, propiedad exacta y nivel de permiso. Si falta acceso, explica cómo configurarlo localmente. Nunca solicites tokens ni credenciales pegadas en el chat.

### DataForSEO
Usa Basic Auth desde variables de entorno:
- `DATAFORSEO_LOGIN`
- `DATAFORSEO_PASSWORD`

No guardes secretos en Git, logs ni informes. Incluye `.env.example` vacío y excluye `.env` del repositorio. Prueba primero una llamada pequeña.

## Fase 2 — Extraer GSC Search Analytics
Usa `searchanalytics.query`. Dimensiones según necesidad:
- `date`, `query`, `page`, `country`, `device`, `searchAppearance`.

Combinaciones prioritarias:
1. Fecha para tendencias.
2. Query para demanda observada.
3. Page para rendimiento por URL.
4. Query + page para matriz consulta–URL y posible canibalización.
5. Device, page + device y query + device (siempre: alimentan el análisis por dispositivo de la Fase 7).
6. Country y page + country (siempre un resumen por país; desglose completo si hay audiencia internacional o tráfico relevante fuera del país objetivo).
7. Date + query + page solo para las consultas candidatas a canibalización o con cambios fuertes: sin la fecha no se ve qué URL rankea cada día.
8. Date + page para las URLs con cambios de contenido o despliegues (análisis antes/después).
9. Search appearance cuando sea relevante y la API lo devuelva.

### Filtros avanzados y regex
Usa `dimensionFilterGroups` con `groupType: "and"`. Cada filtro tiene `dimension`, `operator` y `expression`. Operadores: `equals`, `notEquals`, `contains`, `notContains`, `includingRegex`, `excludingRegex`. Comprueba en la documentación vigente las dimensiones admitidas y los límites de longitud.

Reglas de regex:
- La sintaxis es RE2: no hay lookahead, lookbehind ni retrorreferencias. Valida cada patrón antes de usarlo.
- Distingue mayúsculas de minúsculas: añade `(?i)` cuando haga falta.
- Las consultas llegan normalizadas, pero no siempre sin tildes: cubre variantes (`psic[oó]log[oa]`).
- Prueba cada patrón con una extracción pequeña y revisa falsos positivos antes de usarlo en el análisis.
- Registra cada patrón en el manifiesto con su propósito.

Segmentos habituales (adapta los términos al proyecto). En la tabla, `\|` es el escape de Markdown: en la expresión real va `|` sin barra invertida.
| Segmento | Dimensión | Ejemplo |
|---|---|---|
| Marca | query | `(?i)(nombre-marca\|variante\|errata)`; valida cada variante y no clasifiques nombres ambiguos automáticamente como marca |
| No marca | query | el mismo patrón con `excludingRegex` |
| Preguntas | query | `(?i)^(c[oó]mo\|qu[eé]\|por qu[eé]\|cu[aá]ndo\|cu[aá]l\|d[oó]nde\|qui[eé]n)\b` |
| Cola larga (4+ palabras) | query | `^\S+(\s+\S+){3,}$` |
| Local | query | `(?i)(cerca de m[ií]\|en ciudad\|barrio)` |
| Comercial | query | `(?i)(precio\|cu[aá]nto cuesta\|online\|cita\|consulta)` |
| Sección de la web | page | `^https://dominio/blog/` |
| Excluir parámetros | page | `excludingRegex` con `\?` |

Analiza rendimiento por segmento (marca y no marca por separado siempre que haya marca): mezclar ambos distorsiona CTR y posición.

### Tipos de búsqueda y periodos
Consulta los tipos realmente soportados por la API y propiedad. No supongas que Discover, News u otros informes UI son accesibles por Search Analytics.
Analiza, si hay datos:
- Últimos 3 meses.
- 3 meses anteriores equivalentes.
- Interanual con fechas comparables.
- Ventanas adicionales de 28 días, 90 días o 12 meses cuando proceda.

Usa periodos completos; documenta zona horaria, exclusión de días recientes incompletos y cualquier filtro.

### Paginación y calidad
- Pagina con `startRow` y `rowLimit` conforme a la documentación vigente.
- Registra filas, offsets, límite y si se alcanzó el límite.
- Search Analytics puede omitir filas y consultas anonimizadas. No afirmes que la extracción contiene el 100% de las consultas.
- Divide por fecha, país, tipo o segmentos solo si mejora cobertura.
- Conserva clicks, impressions, CTR y position originales.

Cálculos:
- CTR agregado = suma de clicks / suma de impressions; no media simple de CTR.
- Variaciones absolutas y porcentuales con control de división por cero.
- Posición agregada = suma de (position × impressions) / suma de impressions. Nunca la media simple de posiciones.
- Un cambio de posición agregada puede deberse a un cambio en la mezcla de consultas: compruébalo antes de atribuirlo a ranking.
- Curva de CTR esperado: calcula el CTR agregado por tramo de posición (1, 2, 3, 4–5, 6–10, 11–20) con los datos no marca de la propia propiedad. No uses benchmarks externos sin citar fuente y fecha. Si hay pocos datos en un tramo, dilo y no lo uses como referencia.
- Umbrales (impresiones mínimas, caída significativa, etc.): derívalos de la distribución de los datos del sitio y publícalos en el informe.

## Fase 3 — BigQuery Bulk Data Export (opcional)
Si ya existe o el usuario autoriza:
- Comprueba dataset, tablas, particiones, fechas y permisos.
- Usa BigQuery para histórico y granularidad superior.
- No afirmes que recupera periodos anteriores a su activación.
- Las consultas anonimizadas siguen sin estar disponibles como texto.
- Estima bytes/coste antes de consultas grandes.
- No cambies configuración sin autorización.

Si no está configurado, continúa con GSC API y deja BigQuery como mejora opcional.

## Fase 4 — Sites, Sitemaps y URL Inspection
Usa:
- Sites: `sites.list`, `sites.get`.
- Sitemaps: `sitemaps.list`, `sitemaps.get`.
- URL Inspection: `urlInspection.index.inspect`.

Prioriza inspecciones de home, servicios principales, páginas locales, URLs con muchas impresiones y caída, URLs nuevas importantes y casos de indexación dudosa. Respeta cuotas; no inspecciones todas las URLs indiscriminadamente.

Registra solo los campos que devuelve el endpoint actual: estado de indexación, canonical declarada/elegida, último rastreo y señales disponibles. URL Inspection es puntual y no sustituye un informe masivo de indexación.

La Skill es de solo lectura: no ejecutes submit/delete de sitemaps.

### Revisión de sitemaps
Por cada sitemap revisa: errores, avisos, `isPending`, `lastSubmitted`, `lastDownloaded` y URLs enviadas por tipo. No uses los recuentos de indexadas de la API como dato de indexación sin comprobar en la documentación vigente que siguen informándose. Cruza:
- URLs del sitemap frente a rutas reales del repositorio o build: rutas que faltan, URLs que sobran, redirecciones, `noindex` o canonicals a otra URL dentro del sitemap.
- URLs del sitemap sin impresiones en el periodo: candidatas a URL Inspection.
- URLs con impresiones que no están en el sitemap.

### Cobertura e indexación
Con la exportación de Indexación → Páginas (Fase 0):
- Lista cada motivo con su recuento y su tendencia.
- Clasifica cada motivo como esperado (noindex intencionado, redirección, canonical alternativa correcta) o problema (rastreada o descubierta sin indexar en páginas estratégicas, 404 o soft 404 en el sitemap, errores de servidor, canonical elegida por Google distinta de la declarada, bloqueo por robots.txt de páginas útiles).
- Cruza las URLs afectadas con el sitemap, las páginas prioritarias y los datos de rendimiento.
- Confirma una muestra de cada motivo problemático con URL Inspection.

Una página estratégica no indexada es P0 o P1 según su peso en el negocio.

## Fase 5 — Informes GSC UI-only o parcialmente disponibles
Comprueba la documentación vigente y etiqueta cada informe:
- API.
- Parcial.
- Solo interfaz/exportación.
- No disponible para la propiedad.

Pueden requerir exportación/capturas: detalle de motivos de indexación, Core Web Vitals, HTTPS, Links, Manual Actions, Security Issues, Crawl Stats, Discover/News, vídeo, rich results, Insights. No simules estos datos. Usa las exportaciones pedidas en la Fase 0; no saques conclusiones de indexación o rastreo sin ellas. Para otros informes de esta lista, pide CSV/exportación/captura si son relevantes.

### Acciones manuales y problemas de seguridad
Comprobación obligatoria al inicio. Si hay una acción manual o un problema de seguridad activo, es P0 y va primero en el informe: describe tipo, alcance (sitio entero o URLs concretas) y fecha según la captura, y no propongas la solicitud de reconsideración sin aprobación. Si el usuario no puede confirmarlo, decláralo como limitación en el resumen ejecutivo.

### Core Web Vitals
Fuentes, por orden:
1. CrUX API (`records:queryRecord`): datos de campo p75 de LCP, INP y CLS por origen y por URL, con `formFactor` `PHONE` y `DESKTOP` por separado.
2. CrUX History API: tendencia de las últimas semanas, para relacionar cambios con despliegues.
3. PageSpeed Insights API v5: laboratorio (Lighthouse) para diagnosticar causas en URLs concretas, con estrategia `mobile` y `desktop`.
4. Exportación del informe Core Web Vitals de GSC (Fase 0): agrupa URLs por estado.

Umbrales "bueno" a p75: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; comprueba que siguen vigentes. Usa la clave de API desde la variable de entorno `GOOGLE_API_KEY`, nunca pegada en el chat.

Los sitios pequeños a menudo no tienen datos de campo en CrUX por URL ni por origen. Dilo así ("sin datos de campo suficientes") y no presentes el laboratorio como si fuera campo. Cruza las URLs con CWV malos con su tráfico en GSC para priorizar.

### Enlaces internos y externos
Con la exportación de Enlaces de GSC (Fase 0), el repositorio y, si se autoriza, el crawler OnPage:
- Internos: páginas más enlazadas internamente frente a páginas prioritarias y frente a las que están en posiciones 5–20. Detecta páginas estratégicas con pocos enlaces internos, páginas huérfanas (en el sitemap sin enlaces internos), anclas internas genéricas y profundidad de clic excesiva.
- Externos: sitios que más enlazan, páginas que más enlaces reciben y textos de enlace. Cruza con DataForSEO Backlinks y declara que son fuentes distintas: GSC muestra una muestra de lo que Google conoce y DataForSEO su propio índice. Señala enlaces a URLs que redirigen o dan 404.

## Fase 6 — DataForSEO
Usa DataForSEO para investigar preguntas concretas que surjan de GSC. No consultes indiscriminadamente todas las keywords.

### Keyword Research
Evalúa según disponibilidad de cuenta y docs:
- Keyword Overview.
- Keyword Suggestions.
- Related Keywords.
- Keyword Ideas.
- Keywords For Site.
- Historical Keyword Data.
- Bulk Keyword Difficulty.
- Search Intent.

Registra keyword, ubicación/idioma, volumen estimado, histórico mensual, CPC, paid competition, dificultad SEO si existe, intención, fecha y endpoint. Volumen, CPC, dificultad e intención son métricas del proveedor, no datos exactos de Google.

### SERP
Usa SERP API con location/language correctos, dispositivo si procede y profundidad razonable. Analiza resultados orgánicos, features SERP, intención dominante, formatos, dominios y URLs recurrentes. No extrapoles una SERP local a otra ubicación.

### Competidores y gaps
Usa DataForSEO Labs cuando aporte valor:
- Competitors Domain.
- SERP Competitors.
- Ranked Keywords.
- Domain Intersection.
- Page Intersection.
- Relevant Pages.
- Domain Rank Overview/Historical Rank si están disponibles.

Distingue competidores de negocio y competidores orgánicos. Directorios y medios pueden competir en SERP sin ser competidores comerciales. Detecta keywords compartidas, gaps, páginas que capturan tráfico, temas, formatos e intención.

### Backlinks
Si procede, usa Backlinks API para backlinks, referring domains, anchors, histórico e intersecciones. Evalúa relevancia, calidad y contexto. No uses el número bruto de enlaces como sinónimo de autoridad ni recomiendes enlaces artificiales.

### OnPage
Con autorización y presupuesto, usa OnPage API/crawler para status HTTP, titles, descriptions, headings, canonicals, robots, enlaces, duplicados, profundidad, imágenes y schema si el crawler lo detecta. Respeta robots.txt, carga del servidor y alcance. No afirmes medir CWV de campo sin CrUX/PageSpeed.

### SEO local
Si aplica, investiga SERP local/mapas con endpoints disponibles, modificadores geográficos, ubicación/radio, competidores locales y páginas servicio+ubicación. No inventes rankings ni métricas de Google Business Profile.

## Fase 7 — Cruce GSC + DataForSEO
Construye una matriz query–URL y evalúa:

A. Muchas impresiones y CTR bajo / oportunidades de CTR:
- Selecciona pares consulta–URL no marca con impresiones por encima del umbral publicado y CTR claramente por debajo de la curva de CTR esperado de su tramo de posición.
- Revisa posición, intención, snippet actual (title y description renderizados en la SERP, no solo los del HTML), features SERP (AI Overviews, mapas, preguntas relacionadas, vídeos) y competidores.
- Una consulta con CTR bajo porque la SERP está dominada por features no es una oportunidad de snippet: dilo.
- Recomienda cambios de título/descripción solo con evidencia y con un plan de medición (ventanas antes/después del punto K).

B. Posiciones aproximadas 5–20:
- Usa posición ponderada por impresiones y un mínimo de impresiones; marca las consultas cuya posición es inestable en la serie diaria.
- Contrasta volumen, intención, dificultad, SERP y URL actual.
- Identifica mejoras concretas de contenido, estructura y enlaces internos (ver Fase 5).

C. Demanda relevante no cubierta:
- Cruza servicios del negocio con Suggestions/Ideas y competidores.
- Valida encaje comercial, intención, URL existente y solapamientos antes de proponer nueva página.

D. Canibalización:
- Evalúa alternancia (con la serie date + query + page), intención, estabilidad, posiciones y propósito de URLs.
- No declares canibalización por la mera presencia de varias URLs.

E. Pérdidas:
- Compara periodos equivalentes.
- Separa demanda, CTR, posición y mix.
- Revisa despliegues, estacionalidad, tendencias y cambios de SERP/competidores.

F. Gaps de contenido/autoridad:
- Temas ausentes, preguntas no resueltas, formatos dominantes, páginas competidoras, enlaces internos y backlinks relevantes.

G. Ganancias de visibilidad:
- Compara los mismos periodos que en E y lista las páginas y consultas que más ganan en impresiones, clics y posición.
- Separa demanda, CTR, posición y mix, igual que en las pérdidas.
- Detecta consultas nuevas (con impresiones ahora y ninguna en el periodo anterior) y a qué URL llegan.
- Busca la causa probable (contenido nuevo o actualizado, enlaces, estacionalidad, cambios de SERP) y propón cómo consolidarla: enlaces internos, ampliar contenido, mejorar snippet.

H. Tráfico sin conversiones:
- Requiere GA4 Data API con autorización (scope `https://www.googleapis.com/auth/analytics.readonly`). Si no hay acceso o no hay conversiones configuradas, marca el análisis como "Bloqueado por información" y explica qué falta.
- Extrae sesiones orgánicas y eventos clave por página de destino (canal `Organic Search`, mismo periodo y zona horaria que GSC). Normaliza URLs (protocolo, barra final, parámetros) antes de unirlas con las páginas de GSC.
- Señala páginas con muchos clics de GSC y pocas sesiones o conversiones en GA4, y páginas con tasa de conversión muy inferior a la mediana orgánica del sitio (umbral publicado).
- GA4 no tiene consultas: la relación consulta → conversión es una inferencia a través de la mezcla de consultas de cada página. Indícalo con su confianza.
- Recuerda que clics de GSC no son sesiones de GA4, y que el consentimiento de cookies puede reducir las sesiones medidas: no interpretes la diferencia como pérdida real sin comprobarlo.
- Diagnóstico típico: desajuste de intención, falta de llamada a la acción, CTA poco visible, problemas de carga o de seguimiento.

I. Páginas que posicionan por términos inesperados:
- Asigna a cada página su cluster objetivo (Fase 8) y marca las consultas con impresiones por encima del umbral que no pertenecen a ese cluster ni a su intención.
- Clasifica cada caso: oportunidad (demanda real sin página propia, candidata a nueva página o sección), desajuste (la página atrae tráfico que no puede convertir) o riesgo (la página compite con otra URL más adecuada; ver D).
- Es una clasificación propia: indica confianza y revisa a mano los casos dudosos.

J. Diferencias entre dispositivos:
- Compara móvil y ordenador por página y por consulta: reparto de impresiones, CTR y posición ponderada.
- Marca páginas con una diferencia de posición o de CTR (a posición similar) por encima del umbral publicado.
- Busca la causa: Core Web Vitals por dispositivo, problemas de diseño móvil (OnPage o capturas), snippet truncado, SERP distinta por dispositivo (DataForSEO SERP con `device`).

K. Cambios tras actualizar contenidos:
- Obtén las fechas de cambio del historial de Git (archivo → URL según el routing del proyecto) o del usuario. Distingue cambios de contenido, de título/meta y de plantilla.
- Comprueba con URL Inspection que Google ha rastreado la página después del cambio.
- Compara ventanas antes/después de la misma duración y que empiecen el mismo día de la semana, excluyendo los días entre el cambio y el rastreo. Usa la serie date + page y date + query + page.
- Controla la estacionalidad con el mismo periodo del año anterior y con un grupo de control (páginas comparables sin cambios en las mismas fechas).
- Exige un mínimo de datos y preséntalo como correlación, no como causalidad. Si hubo otros cambios en el sitio a la vez (despliegues, actualizaciones de Google), dilo.

## Fase 8 — Intención y arquitectura
Clasifica keywords en informacional, comercial, transaccional, navegacional y local. Si la intención procede de DataForSEO, identifícala como dato del proveedor; si es inferencia propia, indícalo y asigna confianza.

Agrupa keywords en clusters por tema, intención y URL objetivo:
`Cluster → intención → URL actual → acción → prioridad`

No crees una URL por cada variante. Decide optimizar, ampliar, consolidar o crear según SERP, intención y negocio.

## Fase 9 — Priorización y plan
Prioridades:
- P0: bloqueo crítico confirmado de rastreo/indexación/conversión.
- P1: impacto probable alto y evidencia sólida.
- P2: mejora relevante, impacto medio o incertidumbre moderada.
- P3: mejora incremental o experimento de baja urgencia.

Cada acción incluye ID, prioridad, categoría, URL/plantilla, evidencia, fuente/fecha, diagnóstico, cambio concreto, impacto cualitativo, esfuerzo, confianza, dependencias, riesgos, validación y aprobación requerida.

Estados:
- Listo para aprobación.
- Bloqueado por información.
- Requiere validación externa.
- No recomendado (motivo).
- Implementado (solo tras autorización y ejecución confirmada).

No inventes tráfico futuro. Si usas scoring, publica fórmula, escalas y supuestos.

## Fase 10 — Entregables
Con autorización, crea:
```text
seo/
  auditoria-YYYY-MM.md
  plan-accion-YYYY-MM.csv
  data/
    raw/YYYY-MM/{gsc,dataforseo,crux,ga4}/
    processed/YYYY-MM/
```

El informe incluye resumen ejecutivo (con acciones manuales y seguridad), objetivos, alcance, metodología, cobertura, GSC global, segmentos (marca/no marca y regex usados), queries, pages, CTR y curva de CTR esperado, posiciones 5–20, pérdidas, ganancias, dispositivos, países, clusters, intención, términos inesperados, canibalización, conversiones si hay GA4, cambios de contenido evaluados, SERP, competidores, enlaces internos y externos, backlinks si se analizaron, indexación, sitemaps, Core Web Vitals, OnPage, SEO local si aplica, hallazgos, plan, preguntas, limitaciones y apéndice de extracción.

Datos brutos fuera de Git por defecto.

## Registro de extracción y coste
Por cada lote DataForSEO registra endpoint, fecha, parámetros no secretos, location/language, keywords/domains/URLs, request/task ID, resultados, coste estimado, coste informado, estado y archivo. Implementa caché, deduplicación, lotes, reintentos limitados, backoff y presupuesto máximo. No inventes tarifas: consulta precios oficiales actuales.

## Seguridad de cambios
El análisis no autoriza cambios. Antes de editar:
1. Presenta exactamente los cambios y URLs/archivos afectados.
2. Explica impacto, riesgos, rollback y validación.
3. Espera aprobación explícita.
4. Implementa solo lo aprobado.
5. Muestra diff y pruebas.
6. No despliegues a producción sin autorización separada.

## Invocación
Al ejecutar `/auditoria-seo-gsc`, empieza por descubrir el proyecto y sigue hasta donde permitan permisos, presupuesto y datos. Si falta un dato esencial, pregunta de forma concreta. No bloquees la auditoría por datos opcionales: documenta la limitación y continúa.

## Criterio de finalización
Auditoría terminada solo si fuentes/periodos están documentados, GSC y DataForSEO están diferenciados, cada análisis de la Fase 7 (A–K) tiene resultado o una limitación declarada, oportunidades vinculadas a URLs y evidencia, acciones priorizadas y verificables, limitaciones declaradas y ningún cambio realizado sin aprobación.
