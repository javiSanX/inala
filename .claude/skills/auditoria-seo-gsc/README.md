# Skill Auditoría SEO GSC + DataForSEO

Skill para Claude Code, API-first y de solo lectura por defecto.

## Instalación
Copia esta carpeta a `.claude/skills/auditoria-seo-gsc/` en tu proyecto:

```text
.claude/skills/auditoria-seo-gsc/SKILL.md
```

Después abre Claude Code en la raíz del proyecto y ejecuta:

```text
/auditoria-seo-gsc
```

## Requisitos
- Acceso de lectura a la propiedad correcta de Google Search Console.
- Credenciales DataForSEO para keyword research, SERP, competidores, backlinks u OnPage.
- Clave de API de Google (`GOOGLE_API_KEY`) para CrUX y PageSpeed Insights (Core Web Vitals).
- Opcionales: GA4 Data API (conversiones por página), BigQuery Bulk Export, Google Business Profile y crawler.

## Credenciales
Configura localmente, nunca en el chat ni en Git:

```bash
export DATAFORSEO_LOGIN="tu-login"
export DATAFORSEO_PASSWORD="tu-password"
```

Para GSC usa OAuth/ADC con scope de solo lectura:
`https://www.googleapis.com/auth/webmasters.readonly`

Consulta `references/api-reference.md` antes de implementar endpoints. Los nombres, campos, límites, precios y disponibilidad pueden cambiar.

## Comportamiento
- Solo lectura por defecto.
- No edita ni despliega sin aprobación explícita.
- Controla el presupuesto de DataForSEO.
- Diferencia métricas reales de GSC de estimaciones DataForSEO.
- Pide al inicio las exportaciones manuales de GSC (indexación, rastreo, enlaces) y declara las que falten como limitación.
- Guarda informe y datos de forma trazable.
