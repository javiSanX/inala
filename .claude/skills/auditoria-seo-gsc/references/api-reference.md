# Referencias oficiales (verificar vigencia antes de cada implementación)

## Google Search Console
- API overview: https://developers.google.com/webmaster-tools/v1
- Search Analytics query: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- URL Inspection: https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
- Bulk Data Export: https://support.google.com/webmasters/answer/12918484

- Sitemaps: https://developers.google.com/webmaster-tools/v1/sitemaps
- Sintaxis RE2 (regex de los filtros): https://github.com/google/re2/wiki/Syntax

Endpoints habituales:
- `sites.list`, `sites.get`
- `sitemaps.list`, `sitemaps.get`
- `searchanalytics.query`
- `urlInspection.index.inspect`

La Skill es de solo lectura: no usar submit/delete de sitemaps.

## Core Web Vitals
- CrUX API: https://developer.chrome.com/docs/crux/api
- CrUX History API: https://developer.chrome.com/docs/crux/history-api
- PageSpeed Insights API v5: https://developers.google.com/speed/docs/insights/v5/get-started
- Umbrales de Web Vitals: https://web.dev/articles/vitals

## GA4 (opcional)
- Data API: https://developers.google.com/analytics/devguides/reporting/data/v1
- Scope de solo lectura: `https://www.googleapis.com/auth/analytics.readonly`

## DataForSEO
- Keywords Data: https://docs.dataforseo.com/v3/keywords_data/
- DataForSEO Labs: https://docs.dataforseo.com/v3/dataforseo_labs/
- SERP: https://docs.dataforseo.com/v3/serp/
- Backlinks: https://docs.dataforseo.com/v3/backlinks/
- OnPage: https://docs.dataforseo.com/v3/on_page/
- Pricing: https://dataforseo.com/pricing

Comprueba siempre endpoints, campos, location/language codes, coste, límites y acceso de la cuenta.

## Interpretación
- GSC clicks no equivale a sesiones GA4.
- GSC position no es un ranking fijo.
- Volumen DataForSEO no equivale a impresiones GSC.
- Paid competition no equivale a SEO difficulty.
- Una keyword ausente de GSC no demuestra ausencia de demanda.
- Una URL en sitemap no demuestra indexación.
- URL Inspection es puntual, no una auditoría masiva.
- Los datos de laboratorio (PageSpeed/Lighthouse) no sustituyen a los de campo (CrUX).
- GA4 no tiene consultas de búsqueda: la relación consulta → conversión es siempre una inferencia.
