# Analytics Monthly Report — Claude Skill

Skill para informes mensuales de GA4 + Search Console + GTM, con DataForSEO opcional.

## Instalación en Claude.ai
1. Descomprime el ZIP.
2. Comprueba que la carpeta `analytics-monthly-report/` contiene `SKILL.md`.
3. Comprime la carpeta de la skill en ZIP si tu interfaz requiere un archivo ZIP.
4. En Claude, abre **Settings → Capabilities/Features → Skills** (el nombre puede variar según la versión).
5. Activa ejecución de código si se solicita y sube el ZIP.

## Instalación en Claude Code
Copia la carpeta `analytics-monthly-report` a:
- Personal: `~/.claude/skills/analytics-monthly-report/`
- Proyecto: `.claude/skills/analytics-monthly-report/`

## Requisitos para extracción real
La skill define el proceso y los criterios analíticos; no concede acceso por sí sola a las cuentas. Para extraer datos reales necesitas conectar herramientas/MCPs o ejecutar un cliente API autenticado con permisos de lectura.

- GA4 Data API: acceso de lectura a la propiedad.
- Search Console API: acceso a la propiedad.
- Tag Manager API: acceso de lectura al contenedor.
- DataForSEO: credenciales y presupuesto autorizado (opcional).

Si no hay conectores disponibles, Claude debe pedir exportaciones o preparar el plan de conexión. No afirmará haber consultado datos que no ha recibido.

## Seguridad
- Solo lectura.
- No guardar secretos en archivos versionados.
- No publicar ni modificar contenedores GTM.
- DataForSEO sujeto a límite de gasto explícito.
- Respetar privacidad, permisos y políticas de cada plataforma.

## Estructura
- `SKILL.md`: flujo operativo principal.
- `references/source-matrix.md`: fuentes, métodos y limitaciones.
- `references/report-template.md`: estructura del informe.
- `references/regex-recipes.md`: patrones y clasificación.
- `scripts/classify_queries.py`: helper opcional para probar regex sobre CSV.
