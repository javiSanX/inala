# Manifiesto de extracción

Guarda un `manifest.json` por ejecución y rellena solo datos verificados. Ejemplo:

```json
{
  "run_id": "fecha-hora-UTC",
  "site_property": "propiedad exacta de GSC",
  "date_range": {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"},
  "gsc": {
    "search_types": [],
    "dimensions": [],
    "filters": [],
    "regex_patterns": [],
    "row_limit": null,
    "rows_returned": null,
    "pagination_complete": null,
    "endpoints": []
  },
  "dataforseo": {
    "location_code": null,
    "language_code": null,
    "endpoints": [],
    "task_ids": [],
    "estimated_cost": null,
    "reported_cost": null
  },
  "crux": {
    "origin": null,
    "urls": [],
    "form_factors": [],
    "collection_period": null,
    "has_field_data": null
  },
  "ga4": {
    "property_id": null,
    "date_range": null,
    "channel_filter": null,
    "key_events": []
  },
  "manual_actions_checked": null,
  "security_issues_checked": null,
  "limitations": [],
  "notes": []
}
```

No uses ceros para representar datos ausentes ni marques paginación completa sin verificarla.
