# Recetas de regex y clasificación

## Principios
- Usa regex Unicode y case-insensitive (`(?i)`).
- En Python, usa `re` con `re.IGNORECASE`; normaliza Unicode con NFC.
- Escapa términos de marca/servicio/ubicación proporcionados por el usuario.
- Usa límites de palabra cuando sean apropiados; cuidado con nombres compuestos y acentos.
- Prueba positivos y negativos antes de aplicar.
- Permite varias etiquetas si una consulta tiene varias intenciones; define una etiqueta primaria solo cuando sea necesario.
- Conserva consulta original, regla coincidente, etiquetas y estado de confianza.
- Categoría de reserva: `unclassified`.

## Preguntas
```regex
(?i)\b(qué|que|cómo|como|cuándo|cuando|dónde|donde|cuánto|cuanto|cuál|cual|por qué|porque|quién|quien|para qué|para que)\b
```

## Modificadores locales
```regex
(?i)\b(cerca de mí|cerca de mi|cercano|cercana|cerca|en [\p{L}\s-]+|[áéíóúñ]+)\b
```
Nota: `\p{L}` requiere un motor compatible con propiedades Unicode (por ejemplo, regex); Python `re` no lo soporta. En Python usa alternativas explícitas o el paquete `regex`.

## Intención orientativa
Informativa:
```regex
(?i)\b(qué es|que es|cómo|como|guía|guia|consejos|síntomas|sintomas|causas|ventajas|desventajas|tutorial)\b
```
Comercial:
```regex
(?i)\b(mejor|comparativa|opiniones|precio|precios|coste|costo|presupuesto|alternativas)\b
```
Transaccional:
```regex
(?i)\b(contratar|reservar|comprar|pedir cita|solicitar|presupuesto|llamar)\b
```
Navegacional:
```regex
(?i)\b(login|iniciar sesión|iniciar sesion|teléfono|telefono|dirección|direccion|web oficial)\b
```

## Marca/no marca
Genera el patrón de marca con términos confirmados:
```python
import re
brand_terms = ["marca", "variante conocida", "producto"]
brand_pattern = re.compile(
    r"(?<!\w)(?:" + "|".join(re.escape(x) for x in brand_terms) + r")(?!\w)",
    re.IGNORECASE
)
```
Marca = coincide con el patrón confirmado. No marca = no coincide. Si no se conoce el listado completo, marca la clasificación como provisional.

## Agrupación por servicio, ubicación y URL
Construye diccionarios configurables a partir de servicios y ubicaciones confirmados. Ejemplo:
```python
SERVICE_PATTERNS = {
    "servicio_a": r"(?i)\b(servicio a|sinónimo a)\b",
    "servicio_b": r"(?i)\b(servicio b|sinónimo b)\b",
}
LOCATION_PATTERNS = {
    "ciudad_a": r"(?i)\b(ciudad a|gentilicio)\b",
}
URL_GROUPS = {
    "servicios": r"(?i)^/(servicios?|tratamientos?)/",
    "blog": r"(?i)^/(blog|articulos?|guias?)/",
    "contacto": r"(?i)^/(contacto|contact)/?$",
    "ubicaciones": r"(?i)^/(ubicaciones?|clinicas?)/",
}
```

## Informe de validación
Para cada regla, presenta:
- nombre;
- patrón;
- número de filas coincidentes;
- 10 ejemplos positivos como máximo;
- ejemplos negativos cercanos;
- conflictos con otras reglas;
- cobertura sin clasificar;
- aprobación del usuario si la regla define marca/servicio/ubicación.
