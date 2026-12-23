# Plantilla de informe mensual

# Informe mensual de analítica y SEO
**Web:** [dominio]  
**Periodo:** [fecha inicio – fecha fin]  
**Comparativas:** [periodos]  
**Fecha de extracción:** [fecha/hora + zona horaria]  
**Fuentes:** [GA4 / GSC / GTM / DataForSEO / otras]  
**Cobertura:** [completa / parcial]

## 1. Resumen ejecutivo
- [Hallazgo principal + evidencia + impacto]
- [Hallazgo 2]
- [Hallazgo 3]
- [Riesgo o limitación]
- [Oportunidad prioritaria]

## 2. KPIs principales

| KPI | Periodo actual | Comparación | Variación absoluta | Variación % | Fuente |
|---|---:|---:|---:|---:|---|
| Usuarios | | | | | GA4 |
| Sesiones | | | | | GA4 |
| Sesiones orgánicas | | | | | GA4 |
| Eventos clave/conversiones | | | | | GA4 |
| Ingresos (si aplica) | | | | | GA4 |
| Clics orgánicos | | | | | GSC |
| Impresiones | | | | | GSC |
| CTR | | | | | GSC |
| Posición media | | | | | GSC |

## 3. Adquisición y comportamiento (GA4)
- Evolución temporal.
- Canales y fuentes.
- Landing pages.
- Dispositivos y geografías.
- Eventos clave, conversiones e ingresos.
- Anomalías y explicación basada en evidencia.

## 4. SEO orgánico (GSC)
- Evolución de clics, impresiones, CTR y posición.
- Marca vs. no marca.
- Consultas ganadoras/perdedoras.
- Páginas ganadoras/perdedoras.
- Oportunidades por impresiones/CTR/posición.
- Servicios, ubicaciones, preguntas e intención.
- Canibalización potencial, con evidencias.

## 5. Conversiones y embudos
- Conversiones/key events configurados.
- Conversión por canal, landing page y dispositivo.
- Eventos sospechosos, ausentes o duplicados.
- Leads validados por CRM (si existe).

## 6. Auditoría de medición (GTM + GA4)
- Estado del contenedor y versión publicada.
- Cambios pendientes.
- Tags, triggers y variables relevantes.
- Duplicidades o configuraciones sospechosas.
- Verificaciones pendientes en Tag Assistant/DebugView.

## 7. Conciliación GSC y GA4
- Clics GSC vs. sesiones orgánicas GA4.
- Diferencias por fecha, dispositivo, país y landing page.
- Hipótesis y comprobaciones necesarias.

## 8. Enriquecimiento DataForSEO (si se ejecutó)
- Keywords consultadas y criterios.
- Volumen/tendencias/SERP/competencia.
- Coste estimado y real.
- Oportunidades priorizadas.

## 9. Hallazgos y riesgos
| ID | Hallazgo | Evidencia | Impacto | Confianza | Hipótesis/confirmado |
|---|---|---|---|---|---|

## 10. Plan de acción del próximo mes
| Prioridad | Acción | Evidencia | Impacto esperado | Esfuerzo | Responsable | Medición del éxito | Plazo |
|---|---|---|---|---|---|---|---|

## 11. Calidad, cobertura y limitaciones
- Fuentes conectadas y no conectadas.
- Periodos y filas extraídos.
- Límites de API, anonimización, muestreo o umbrales.
- Datos faltantes.
- Cambios de tracking o configuración.
- Costes DataForSEO.

## 12. Anexo metodológico
- Endpoints/métodos.
- Propiedades y filtros.
- Dimensiones y métricas.
- Zona horaria y moneda.
- Reglas regex y versión.
- Fórmulas y definiciones.



## KPIs de captación y negocio

Completa esta tabla incluso cuando algunos indicadores no estén disponibles. Usa “No disponible” y explica el motivo; nunca rellenes huecos con estimaciones no declaradas.

| Indicador | Periodo actual | Periodo comparable | Variación | Fuente | Definición / denominador | Calidad |
|---|---:|---:|---:|---|---|---|
| Tráfico orgánico (Google) | | | | GA4 | Sesiones de Google orgánico | |
| Posicionamiento SEO | | | | GSC | Clics, impresiones y posición media | |
| CTR orgánico | | | | GSC | Clics / impresiones | |
| Conversión a solicitud de cita | | | | GA4 + reservas/CRM | Solicitudes completadas / usuarios o sesiones (especificar) | |
| Leads válidos | | | | CRM / sistema de gestión | Contactos únicos válidos; excluir spam y duplicados | |
| Citas reservadas | | | | Sistema de reservas / CRM | Citas confirmadas, no clics ni formularios | |
| Coste por lead (CPL) | | | | Inversión + CRM | Coste atribuible / leads válidos | |
| Coste por paciente (CPP) | | | | Inversión + CRM | Coste atribuible / pacientes nuevos | |

### Notas de interpretación y limitaciones

- **Tráfico orgánico:** distingue Google de otros buscadores. Añade los clics de GSC como contraste, recordando que clics de GSC y sesiones de GA4 no son la misma métrica.
- **SEO:** interpreta conjuntamente clics, impresiones, CTR y posición media; segmenta por consultas y páginas para explicar los cambios.
- **Conversión:** declara siempre el denominador (usuarios o sesiones) y el evento que representa una solicitud completada.
- **Embudo:** separa envíos de formularios, leads válidos, citas confirmadas, citas atendidas y pacientes nuevos.
- **Costes:** indica si el cálculo incluye solo medios pagados o el coste total de marketing; especifica moneda, periodo y atribución.
- **Calidad:** marca cada dato como `Validado`, `Parcial` o `No disponible`. Describe la causa de cualquier limitación y la acción necesaria para resolverla.
- **Privacidad:** presenta únicamente datos agregados; no incluyas información personal ni clínica.

### Diagnóstico del seguimiento

| Elemento a comprobar | Estado | Evidencia / incidencia | Acción recomendada |
|---|---|---|---|
| Envío de formularios | | | |
| Clics en teléfono | | | |
| Clics en WhatsApp | | | |
| Inicio de reserva | | | |
| Reserva confirmada | | | |
| Cita atendida / paciente nuevo (si procede) | | | |
| Deduplicación y atribución | | | |
| Consentimiento y ausencia de datos sensibles | | | |
