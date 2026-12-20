# SEO local: plan de acción

Lo que queda por hacer para mejorar la posición de inala.es, en orden. Los cambios en la web están hechos en la rama `web2`, que todavía no está publicada: la web actual (`main`) no los tiene.

Última actualización: 16/11/2026.


## 0. Antes de publicar: dirección de la ficha de Google

La web usa ya la dirección de la autorización sanitaria (Resolución 857/2025, registro **C03912**): **Calle María Lacunza 6, portal 4, local 4.1, 31011 Pamplona**. La ficha de Google ya está actualizada con esa dirección (antes decía «Calle Dra. Ariz, frente al portal 13, 31006»).

- [x] **Corregir la ficha de Google Business Profile:** dirección actualizada a María Lacunza 6 (16/11/2026). El botón «Ver la ubicación en Google Maps» de la web usa el enlace estable de la ficha, así que ya lleva a la ubicación nueva.
- [ ] **Confirmar el código postal.** La resolución no lo indica; la web usa 31011, el mismo que la web actual (`main`).
- [ ] **Usar la misma dirección en todas partes:** Google, Bing Places, Apple Business Connect, directorios y COP.

## 1. Justo después de publicar `web2`

- [ ] **Search Console → Sitemaps:** enviar `https://inala.es/sitemap-index.xml`.
- [ ] **Search Console → Inspección de URLs:** pedir indexación de la home, `/contacto/`, `/sobre-mi/`, las cinco páginas de servicio y `/taller-miedo-a-volar/`.
- [ ] **Redirecciones nuevas:** comprobar que `https://inala.es/servicios` lleva a `/servicios/` y que `/política-de-privacidad` lleva a `/politica-de-privacidad/`.
- [ ] **Search Console → Páginas:** revisar durante 2–3 semanas que las URLs antiguas de `main` aparecen como «Página con redirección» y no como 404. Si sale un 404 de una URL antigua, hay que añadirla a `vercel.json` y a `redirects` en `astro.config.mjs`.
- [ ] **Rich Results Test** (https://search.google.com/test/rich-results): pasar la home y un artículo del blog. No debe haber errores.
- [ ] **PageSpeed Insights** (https://pagespeed.web.dev): pasar la home y una página de servicio en móvil. LCP < 2,5 s, INP < 200 ms, CLS < 0,1.
- [ ] **Bing Webmaster Tools** (https://www.bing.com/webmasters): «Importar desde Google Search Console».
- [ ] **Cabeceras de seguridad:** comprobar en https://securityheaders.com que salen HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`.
- [ ] **Compartir un enlace** de un servicio y de Sobre mí por WhatsApp: cada página debe mostrar su propia imagen.

## 2. Medir visitas, contactos y citas (GA4 + Search Console)

La web carga Google Analytics 4 directamente (gtag.js), **sin Google Tag Manager**: el contenedor `GTM-W39Z2VCV` estaba vacío y solo añadía peso. No hace falta GTM para nada de lo que sigue. Si algún día se añaden píxeles de anuncios (Meta, Google Ads con remarketing), habrá que revisar el aviso de cookies antes.

Ningún evento lleva datos personales ni el servicio elegido en el formulario (es información de salud). Solo se envía qué canal o botón se ha usado y dónde estaba.

### Paso 0: activar la medición

1. **Vercel → Settings → Environment Variables:** `PUBLIC_GA_TRACKING_ID` = tu ID `G-…` (entorno *Production*). Sin esta variable la web no carga Analytics. Después, vuelve a desplegar.
2. **GA4 → Administrar → Flujos de datos → Web → Medición mejorada:** déjala activa (páginas vistas, scroll, clics salientes, búsquedas). Desactiva **«Interacciones con formularios»**: el formulario ya envía sus propios eventos y la medición automática los contaría mal.
3. **GA4 → Administrar → Vinculaciones de productos → Search Console:** vincula la propiedad `inala.es`. Así aparecen en GA4 las búsquedas de Google que traen visitas (informe *Search Console → Consultas*).

### Eventos que envía la web

| Evento | Cuándo se dispara | Parámetros |
| --- | --- | --- |
| `generate_lead` | **Cualquier contacto**: envío correcto del formulario o clic en WhatsApp, teléfono o email | `lead_channel`: `form`, `whatsapp`, `phone`, `email` |
| `contact_form_submit` | El formulario se ha enviado bien | — |
| `contact_form_start` | La persona empieza a rellenar el formulario (una vez por visita a la página) | — |
| `contact_form_invalid` | Intenta enviar con un campo obligatorio vacío o mal escrito | `field_name` (el nombre técnico del campo, no lo que escribió) |
| `contact_form_error` | El envío falla | `error_type`: `server` o `network` |
| `cta_click` | Clic en un botón o enlace que lleva a Contacto («Solicitar primera cita») | `link_location` (`header`, `content`, `footer`), `link_text` |
| `whatsapp_click`, `phone_click`, `email_click` | Clic en el canal | `link_location` |
| `directions_click` | Clic en «Ver la ubicación en Google Maps» | `link_location` |
| `cookie_consent` | La persona elige en el aviso de cookies | `consent_choice`: `accept`, `reject`, `custom` |

Además, cada página vista lleva un **grupo de contenido** (`content_group`): `inicio`, `servicios`, `blog`, `contacto`, `tarifas`, `sobre-mi`, `metodo`, `taller`, `legal`. Sirve para ver qué sección trae contactos.

### Paso 1: eventos clave y dimensiones (GA4 → Administrar)

1. **Eventos clave:** cuando los eventos aparezcan (hasta 24 h), marca **solo `generate_lead`** como evento clave. Es el «lead». No marques también `whatsapp_click` ni `contact_form_submit`, o cada contacto contaría dos veces.
2. **Definiciones personalizadas → Crear dimensión personalizada** (ámbito *Evento*), una por parámetro: `lead_channel`, `link_location`, `link_text`, `field_name`, `error_type`, `consent_choice`. Sin este paso, los parámetros llegan pero no se pueden usar en los informes.

### Paso 2: qué mirar cada mes

| Métrica | Dónde | Cómo |
| --- | --- | --- |
| **Visitas** | Informes → Adquisición → Adquisición de tráfico | Sesiones y usuarios por canal (orgánico, directo, referidos, redes) |
| **Leads** | Mismo informe, columna *Eventos clave* (`generate_lead`) | Desglosa por `lead_channel` para ver formulario frente a WhatsApp |
| **Tasa de conversión** | Columna *Tasa de eventos clave de la sesión* | Leads ÷ sesiones. Compárala por canal y por página de destino |
| **Qué páginas convierten** | Interacción → Páginas de destino, o Explorar → *Forma libre* con `content_group` | Páginas o secciones que traen visitas que acaban en lead |
| **Embudo del formulario** | Explorar → *Exploración de embudo*: `page_view` de /contacto/ → `contact_form_start` → `contact_form_submit` | Dónde se abandona. Si sube `contact_form_invalid`, mira qué `field_name` falla |
| **Errores de envío** | `contact_form_error` | Debería ser 0. Si aparece, revisar el correo (SMTP) en Vercel |
| **Botones que funcionan** | `cta_click` por `link_location` y página | ¿Se pulsa más el botón del menú o el del final de la página? |
| **Búsquedas de Google** | Search Console → Rendimiento (o el informe vinculado en GA4) | Consultas, impresiones, clics y CTR por página |
| **Datos que faltan** | `cookie_consent` por `consent_choice` | Quien rechaza cookies se cuenta de forma anónima y agregada (Consent Mode); GA4 estima el resto. Si muchos rechazan, las cifras de GA4 son una estimación a la baja |

### Paso 3: coste por lead

GA4 no sabe lo que cuesta cada canal; hay que dárselo:

- **Google Ads:** GA4 → Administrar → Vinculaciones → Google Ads. Importa `generate_lead` como conversión en Ads; Ads calcula solo el *Coste/conversión*.
- **Otros gastos** (Doctoralia, Instagram promocionado, directorios): coste del mes ÷ leads de ese canal en el mes. Para que GA4 los separe, usa enlaces con UTM, por ejemplo `https://inala.es/?utm_source=instagram&utm_medium=social&utm_campaign=bio` en la bio de Instagram.
- Para la ficha de Google Business Profile, pon como web `https://inala.es/?utm_source=google&utm_medium=organic&utm_campaign=gbp`. Si no, esas visitas se mezclan con el orgánico normal.

### Paso 4: citas reales (fuera de la web)

La web mide **solicitudes**, no citas: la cita se acuerda después por email o WhatsApp. Para saber cuántos leads acaban en primera cita, lo más sencillo es una hoja mensual con: fecha del contacto, canal (formulario, WhatsApp, teléfono, email, Doctoralia), cómo te conoció (preguntándolo en la primera conversación), si hubo primera cita y cuántas sesiones. Con eso:

- **Tasa lead → cita** = primeras citas ÷ leads.
- **Coste por paciente** = gasto del canal ÷ primeras citas de ese canal.

[PENDIENTE: decidir si se añade al formulario un campo opcional «¿Cómo me has conocido?». Daría este dato sin preguntarlo, pero cambia el formulario y la política de privacidad.]

## 3. Reseñas en Google

Objetivo: pasar de 4 a 15–20 reseñas, poco a poco. La frecuencia también cuenta.

**Enlace para pedir reseñas:** `inala.es/resena`. Lleva directamente al formulario de reseña de la ficha de Google (redirección 302 en `astro.config.mjs` y `vercel.json`; el enlace original de Google está en `googleReviewUrl`, en `src/data/site.ts`). Usa siempre el enlace corto: si Google cambia el suyo, solo hay que actualizar la redirección y los mensajes y el QR ya impresos siguen funcionando.

**El flujo, paso a paso:**
1. Al terminar un taller o al cerrar un proceso de terapia que ha ido bien, envía el mensaje que corresponda (abajo) por WhatsApp o email, uno a uno, nunca en masa.
2. En los talleres, puedes además mostrar el QR de `inala.es/resena` (`materiales/resenas/qr-resena.svg`, QR estático) en la última diapositiva o en una tarjeta impresa. Imprímelo a 3 cm de lado como mínimo y sin recortar el margen blanco. No lo pongas en la sala de espera ni en la consulta: allí lo verían personas en mitad de un proceso.
3. Envía a todo el mundo el mismo enlace. No hagas una pregunta previa («¿te ha gustado?») que mande a Google solo a quien responde que sí: Google lo prohíbe y puede retirar reseñas.
4. Una vez al mes, revisa las reseñas nuevas en la ficha y respóndelas (ver «Cómo responder»).

**A quién pedírselas:** a personas que han terminado un taller o un proceso y se han ido contentas. Nunca en mitad de una terapia ni en un momento delicado. Los talleres son la mejor fuente: quien los hace no suele tener reparo en decirlo públicamente.

**Mensaje para participantes de un taller** (WhatsApp o email):

> Hola, [nombre]. Gracias por participar en el taller de [tema]. Si te resultó útil y te apetece, una reseña en Google ayuda a que otras personas lo encuentren: inala.es/resena. Sin ningún compromiso. ¡Un abrazo!

**Mensaje al cerrar un proceso de terapia** (solo si la persona ha mostrado que está contenta):

> Hola, [nombre]. Ha sido un placer acompañarte. Si en algún momento te apetece compartir tu experiencia, una reseña en Google ayuda a que otras personas se animen a dar el paso: inala.es/resena. Por supuesto, es totalmente opcional, y puedes firmarla solo con tus iniciales.

**Lo que no se puede hacer:**
- Ofrecer nada a cambio, como un descuento o una sesión.
- Pedirlas solo a quien sabes que pondrá 5 estrellas.
- Escribirlas o pedir a familiares que lo hagan.

**Cómo responder.** Responde a todas, pero sin confirmar nunca que la persona es o ha sido paciente: es secreto profesional, aunque ella lo diga primero.

- Reseña de un taller: «Muchas gracias, [nombre]. Me alegra mucho que el taller te resultara útil.»
- Reseña de terapia: «Gracias de corazón por dedicar un momento a escribir esto.»
- Reseña negativa: agradece, no entres en detalles y ofrece hablar en privado: «Siento que tu experiencia no fuera la que esperabas. Si quieres, puedes escribirme a hola@inala.es y lo hablamos.»

## 4. Ficha de Google Business Profile

- [ ] **Categoría principal:** Psicólogo (ya está). Añadir como secundarias las que encajen, por ejemplo «Terapeuta familiar» o «Consejero matrimonial».
- [ ] **Servicios:** uno por cada servicio de la web, con su descripción corta y enlace a su página (`https://inala.es/servicios/terapia-de-pareja/`, etc.).
- [ ] **Descripción:** la misma idea que la home: psicoterapia para adultos, parejas y familias en Pamplona y online, con María Sánchez, psicóloga general sanitaria, Nº col. N-02300.
- [ ] **Fotos:** consulta, sala de espera y entrada del Centro Yssana, para que la gente reconozca el sitio al llegar.
- [ ] **Publicaciones:** una al mes, por ejemplo cada artículo nuevo del blog o cada taller. La primera puede ser la charla de miedo a volar del 27/11/2026, con enlace a `https://inala.es/taller-miedo-a-volar/`.
- [ ] **Preguntas y respuestas:** añadir y responder tú misma las dudas típicas («¿Hacéis sesiones online?», «¿Cuánto dura una sesión?»).

## 5. Directorios y enlaces locales

Usa **exactamente** estos datos en todas partes. Si un directorio dice otra dirección, Google duda.

```
INALA Centro de Psicoterapia
Calle María Lacunza 6, portal 4, local 4.1 (Centro Yssana)
31011 Pamplona, Navarra
623 05 07 73
https://inala.es
```

- [ ] **Doctoralia** (perfil básico gratuito) y/o **TopDoctors**.
- [ ] **Centro Yssana:** pedir que incluyan a María en su web con enlace a inala.es.
- [ ] **COP Navarra:** comprobar si el registro o el «Listado de centros y servicios de psicología» permite añadir la web de Inala.
- [ ] **Piloto del taller de miedo a volar:** enlace mutuo entre las dos webs, desde `https://inala.es/taller-miedo-a-volar/`.
- [ ] **Bing Places** y **Apple Business Connect:** importan los datos desde Google en pocos minutos.

**Mensaje para el Centro Yssana:**

> Hola, ¿qué tal? Soy María Sánchez, psicóloga en el centro. He renovado mi web, inala.es. ¿Sería posible que en vuestra web, en la parte de profesionales, mi nombre enlazara a inala.es? Si necesitáis un texto corto o una foto, os lo paso. ¡Muchas gracias!

## 6. Calendario de temas para el blog

El blog no publica desde el 20/12/2025: retomar el ritmo de un artículo al mes es lo que más puede ayudar al tráfico. Si da tiempo, adelantar el tema de miedo a volar para publicarlo antes de la charla del 27/11/2026.

Son propuestas que María puede aceptar, cambiar o descartar; el texto lo escribe o lo revisa ella. Cada artículo debe enlazar a su servicio (campo `services` en la cabecera del artículo) y, si hay otro artículo del mismo tema, a ese también (campo `related`).

| Mes | Tema (pregunta que la gente busca) | Enlaza a |
| --- | --- | --- |
| 1 | ¿Cómo saber si necesito ir al psicólogo? | Terapia individual |
| 2 | ¿Cuántas sesiones de terapia de pareja hacen falta? | Terapia de pareja |
| 3 | Qué esperar de la primera sesión de terapia | Terapia individual, Cómo trabajo |
| 4 | Discusiones que se repiten en pareja: por qué pasan | Terapia de pareja |
| 5 | Adolescentes y familia: cuándo pedir ayuda | Terapia familiar |
| 6 | Cansancio y culpa en la crianza | Psicología perinatal y crianza |
| 7 | ¿Funciona igual la terapia online que la presencial? | Terapia online |
| 8 | Duelo: cuándo el dolor necesita acompañamiento | Terapia individual |
| 9 | Miedo a volar: de dónde viene y cómo se trabaja | Taller de miedo a volar (`/taller-miedo-a-volar/`) |
| 10 | Vuelta al cole y cambios de etapa en familia | Terapia familiar |
| 11 | Separación con hijos: cómo cuidar a los niños | Terapia familiar |
| 12 | Navidad y reuniones familiares (actualizar el artículo que ya existe y poner `updatedDate`) | Terapia familiar |

Cuando se revise un artículo antiguo, añadir `updatedDate: AAAA-MM-DD` en su cabecera: actualiza el sitemap y el schema. Cada artículo nuevo debe llevar `imageAlt` (descripción de la imagen) y, si su título pasa de 60 caracteres, `seoTitle`. Al indicar sus `services`, aparece solo en «Artículos relacionados» de esas páginas de servicio.

## 7. Datos que faltan para seguir con la web

| Para | Necesito |
| --- | --- |
| **Taller de miedo a volar** | Hora y lugar de la charla del 27/11/2026 y precio (la página muestra «[PENDIENTE: …]»). Opcional: nombre del piloto y su web. Cuando haya hora y lugar se puede añadir el schema `Event`, que puede salir destacado en Google. Tras cada edición, cambiar la fecha en `src/pages/taller-miedo-a-volar.astro`. |
| **Código postal** | Confirmar que es 31011 (ver punto 0). |
| **Coordenadas de la consulta** | La ficha de Google ya tiene la dirección de María Lacunza 6: comprobar que la chincheta está en el portal 4 y pasarme sus coordenadas para volver a ponerlas en el schema (`geo`). Las quité porque eran las de la dirección antigua. |
| **Páginas por problema** | Qué problemas quiere trabajar María como página propia (por ejemplo ansiedad, duelo) y el texto escrito o revisado por ella. |
| **Política de cookies** | Revisión por quien lleve lo legal. Ya está corregida con los datos técnicos reales: cookies de GA4, cookie de consentimiento y funcionamiento del aviso. |
| **`PRODUCT.md`** | Está desactualizado (dirección, número de colegiada NA-02300, horario y formulario antiguos). No afecta a la web, pero conviene actualizarlo para futuras sesiones de trabajo. |

## 8. Recomendaciones adicionales de SEO

Por orden de impacto aproximado. Las que necesitan texto nuevo las escribe o revisa María: no se inventan datos, resultados ni testimonios.

1. **Un artículo para Psicología perinatal.** Es el único servicio sin «Artículos relacionados». El tema 6 del calendario («Cansancio y culpa en la crianza») lo cubre.
2. **Autoría visible en cada artículo:** «Escrito por María Sánchez, psicóloga general sanitaria, Nº col. N-02300», con enlace a Sobre mí. Ya está en el schema, pero Google valora que se vea quién firma, sobre todo en temas de salud.
3. **Enlaces dentro del texto de los artículos** hacia el servicio y los artículos relacionados, además del bloque del final. Con anclas descriptivas («terapia de pareja en Pamplona»), no «aquí».
4. **Más preguntas frecuentes** con lo que la gente busca: «¿cuánto cuesta un psicólogo en Pamplona?», «¿cuántas sesiones necesito?», «¿la primera sesión es diferente?». Pueden ir en la página de cada servicio o en una página general.
5. **Schema `Event` en el taller** en cuanto haya hora y lugar. Google puede mostrar la fecha en los resultados.
6. **Fotos reales:** de la consulta, de la entrada del Centro Yssana y de María, en la web y en la ficha de Google. Ayudan en Maps y en Google Imágenes, y dan confianza. Ojo: según la resolución sanitaria, publicar imágenes puede requerir autorización previa de publicidad sanitaria; consultarlo antes.
7. **Reseñas en la web** cuando haya 10 o más en Google: solo con un enlace o un widget oficial, nunca copiadas como testimonios propios.
8. **Contenido local:** una sección o artículo sobre cómo llegar (barrio, aparcamiento, villavesa) ayuda en las búsquedas de «psicóloga cerca de mí» y «psicólogo en [barrio de la consulta]».
9. **Revisión mensual en Search Console:** buscar consultas con muchas impresiones y pocos clics y mejorar el título y la descripción de esas páginas. Revisar también qué artículos antiguos bajan y actualizarlos con `updatedDate`.
10. **Velocidad real con la web publicada.** El vídeo de la home (1,9 MB) es lo que más pesa. Si PageSpeed da un LCP en móvil por encima de 2,5 s, preparar una versión más ligera para móvil o usar solo la imagen.
11. **Más enlaces locales de calidad:** asociaciones de Pamplona (crianza, duelo, salud mental perinatal), colegios o escuelas de padres donde María dé charlas, y medios locales si hay ocasión (por ejemplo, una entrevista sobre el miedo a volar). Un buen enlace local vale más que muchos directorios.
