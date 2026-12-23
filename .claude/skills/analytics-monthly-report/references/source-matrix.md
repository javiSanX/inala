# Matriz de fuentes y extracción

## GA4 Data API

Base oficial: https://developers.google.com/analytics/devguides/reporting/data/v1

Métodos de referencia:
- `properties.getMetadata`
- `properties.checkCompatibility`
- `properties.runReport`
- `properties.batchRunReports`
- `properties.runPivotReport`
- `properties.runRealtimeReport`

Buenas prácticas:
- Obtener metadata por propiedad.
- Validar compatibilidad de dimensiones y métricas.
- Usar varias consultas temáticas en lotes.
- Paginar con `limit` y `offset`.
- Guardar `property_id`, rango, filtro, dimensión, métrica y respuesta.
- Mantener separados los datos de adquisición de primer usuario y adquisición de sesión.

Dimensiones candidatas (validar siempre contra metadata): `date`, `dateHour`, `sessionDefaultChannelGroup`, `sessionSourceMedium`, `sessionCampaignName`, `firstUserDefaultChannelGroup`, `landingPagePlusQueryString`, `pagePath`, `pageLocation`, `pageTitle`, `eventName`, `deviceCategory`, `country`, `region`, `city`, `browser`, `operatingSystem`.

Métricas candidatas (validar siempre): `totalUsers`, `activeUsers`, `newUsers`, `sessions`, `engagedSessions`, `engagementRate`, `bounceRate`, `screenPageViews`, `eventCount`, `keyEvents`, `conversions` (si disponible en el esquema), `totalRevenue`, `ecommercePurchases`, `purchaseRevenue`.

## Search Console API

Base oficial: https://developers.google.com/webmaster-tools/v1/searchanalytics/query

Método principal: `searchanalytics.query`.

Dimensiones: `date`, `query`, `page`, `country`, `device`, `searchAppearance`.
Tipos de búsqueda: consultar documentación y valores admitidos por API; ejecutar por separado según proceda.

Límites:
- La API devuelve filas principales, no garantiza el universo completo.
- Las consultas anonimizadas no aparecen como consultas individuales.
- La disponibilidad reciente puede ser preliminar.
- La retención de datos y el límite de filas afectan al histórico.
- La segmentación y agregación cambian el conjunto de filas devueltas.

No sumar resultados de extracciones solapadas. Documentar cada petición y deduplicar solo cuando la clave de granularidad sea idéntica.

## Tag Manager API v2

Base oficial: https://developers.google.com/tag-platform/tag-manager/api/v2

Recursos típicos:
- `accounts.list`
- `accounts.containers.list`
- `accounts.containers.workspaces.list`
- `accounts.containers.workspaces.tags.list`
- `accounts.containers.workspaces.triggers.list`
- `accounts.containers.workspaces.variables.list`
- `accounts.containers.versions.list`
- `accounts.containers.versions.get`
- `accounts.containers.workspaces.getStatus`

La estructura exacta de endpoints y permisos debe validarse con la versión vigente de la API. Las operaciones de escritura/publicación quedan fuera del alcance de esta skill.

## DataForSEO

Documentación: https://docs.dataforseo.com/

Usar solo endpoints necesarios:
- Google Ads Search Volume / keyword data.
- Keywords Data / related keywords.
- SERP Google Organic.
- DataForSEO Labs: keyword ideas, ranked keywords, competitors, keyword difficulty según producto.
- Backlinks: resumen y dominios de referencia si están contratados.

Controlar coste por endpoint/tarea, ubicación, idioma, profundidad, tamaño de lote y frecuencia de actualización. No asumir precios fijos: consultar la tarifa vigente y calcular coste antes de ejecutar.

## Autenticación y permisos

- Google APIs: OAuth 2.0 o service account según el entorno y permisos compartidos con la propiedad.
- Scope mínimo necesario; preferir lectura.
- GTM: permisos de lectura del contenedor.
- DataForSEO: credenciales Basic Auth almacenadas como secretos.
- No incluir credenciales en el repositorio, prompts o informes.
- No solicitar al usuario que pegue tokens, claves privadas o contraseñas en el chat.

## Limitaciones que deben declararse

| Fuente | Lo que sí permite | Lo que no demuestra por sí sola |
|---|---|---|
| GA4 | Eventos y comportamiento medidos/configurados | Leads reales si no hay CRM; sesiones perdidas por consentimiento/bloqueadores |
| GSC | Rendimiento de resultados de Google | Tráfico total del sitio o rankings exactos en tiempo real |
| GTM | Configuración de etiquetas y versiones | Que cada etiqueta se ejecute correctamente en producción |
| DataForSEO | Estimaciones de terceros y snapshots SERP | Volumen exacto real de Google o rendimiento propio |
