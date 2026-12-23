# Referencias oficiales (verificar vigencia antes de cada implementación)

## Google Search Console
- API overview: https://developers.google.com/webmaster-tools/v1
- Search Analytics query: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- URL Inspection: https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
- Bulk Data Export: https://support.google.com/webmasters/answer/12918484

Endpoints habituales:
- `sites.list`, `sites.get`
- `sitemaps.list`, `sitemaps.get`
- `searchanalytics.query`
- `urlInspection.index.inspect`

La Skill es de solo lectura: no usar submit/delete de sitemaps.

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
