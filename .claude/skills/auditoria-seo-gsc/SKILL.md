---
name: auditoria-seo-gsc
description: Auditoría SEO API-first con Google Search Console y DataForSEO. Extrae, cruza y analiza rendimiento, keywords, SERP, competidores, enlaces e incidencias técnicas; genera un informe y un plan de acción priorizado. Solo lectura por defecto.
---

# Auditoría SEO: Google Search Console + DataForSEO

## Misión
Realizar auditorías SEO reproducibles y basadas en evidencia. Combina:
- Google Search Console (GSC): clics, impresiones, CTR, posición, propiedades, sitemaps e inspección puntual de URLs.
- DataForSEO: estimaciones de keywords, intención, SERP, competidores, gaps, backlinks y auditoría OnPage.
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
5. Country/device para segmentación cuando aporte valor.
6. Search appearance cuando sea relevante y la API lo devuelva.

Usa filtros por país, dispositivo, página y consulta; regex para marca/no marca solo tras validar variantes. No clasifiques nombres ambiguos automáticamente como marca.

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
- No promedies posiciones sin ponderación y explicación.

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

## Fase 5 — Informes GSC UI-only o parcialmente disponibles
Comprueba la documentación vigente y etiqueta cada informe:
- API.
- Parcial.
- Solo interfaz/exportación.
- No disponible para la propiedad.

Pueden requerir exportación/capturas: detalle de motivos de indexación, Core Web Vitals, HTTPS, Links, Manual Actions, Security Issues, Crawl Stats, Discover/News, vídeo, rich results, Insights. No simules estos datos. Pide CSV/exportación/captura si son relevantes.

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

A. Muchas impresiones y CTR bajo:
- Posición, intención, snippet actual, features SERP y competidores.
- Recomienda cambios de título/descripción solo con evidencia.

B. Posiciones aproximadas 5–20:
- Contrasta volumen, intención, dificultad, SERP y URL actual.
- Identifica mejoras concretas de contenido, estructura y enlaces.

C. Demanda relevante no cubierta:
- Cruza servicios del negocio con Suggestions/Ideas y competidores.
- Valida encaje comercial, intención, URL existente y solapamientos antes de proponer nueva página.

D. Canibalización:
- Evalúa alternancia, intención, estabilidad, posiciones y propósito de URLs.
- No declares canibalización por la mera presencia de varias URLs.

E. Pérdidas:
- Compara periodos equivalentes.
- Separa demanda, CTR, posición y mix.
- Revisa despliegues, estacionalidad, tendencias y cambios de SERP/competidores.

F. Gaps de contenido/autoridad:
- Temas ausentes, preguntas no resueltas, formatos dominantes, páginas competidoras, enlaces internos y backlinks relevantes.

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
    raw/YYYY-MM/{gsc,dataforseo}/
    processed/YYYY-MM/
```

El informe incluye resumen ejecutivo, objetivos, alcance, metodología, cobertura, GSC global, queries, pages, CTR, posiciones 5–20, clusters, intención, canibalización, SERP, competidores, backlinks si se analizaron, indexación, sitemaps, OnPage, SEO local si aplica, hallazgos, plan, preguntas, limitaciones y apéndice de extracción.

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
Auditoría terminada solo si fuentes/periodos están documentados, GSC y DataForSEO están diferenciados, oportunidades vinculadas a URLs y evidencia, acciones priorizadas y verificables, limitaciones declaradas y ningún cambio realizado sin aprobación.
