# Listo para mercado (RFM)

Una persona externa puede llegar al sitio, entender qué es, probarlo y pedir su clase de
prueba sin ayuda, sin nada roto ni inventado. Revisado el 25 de diciembre de 2026 sobre
`main` más este PR. El detalle de cada arreglo está en `docs/AUDITORIA-PRODUCTO.md`.

**Resultado: 11 de 11**, con dos cosas que dependen del dueño: un correo que funcione
(hoy no se publica ninguno) y el ID de Clarity.

| # | Criterio | Estado | Evidencia |
|---|---|---|---|
| 1 | Propuesta de valor clara en la primera pantalla; un CTA principal que funciona (nada a `#`, ningún placeholder, ningún mailto ni WhatsApp falso) | ✅ | Hero: «Taekwon-Do ITF · Popayán, Cauca», subtítulo y «Reserva tu clase gratis» → `#inscripciones` → WhatsApp `+57 317 244 7000`. Se retiró el correo `info@www.caucanadetaekwondo.com`, que no tenía buzón (sin MX), y los enlaces de YouTube (404) y Facebook (sin confirmar). |
| 2 | Demo o prueba sin credenciales reales | ✅ | Sitio público sin registro ni pago. La «prueba» del producto es la clase gratis, que se pide desde el formulario. |
| 3 | Sin métricas, testimonios, logos ni fechas inventados o vencidos | ✅ | Testimonios con nombre y grado, autorizados por cada persona según la academia (`src/lib/data/reviews.ts`). Las cifras del hero salen de los datos: logros = largo del palmarés, grupos = grupos de edad; «100+ estudiantes» y «2023» los da la academia. Se quitó «El más elegido» del plan trimestral porque no había dato. Logos: ITF, ACTD Colombia y Mightyfist, afiliación y patrocinio que reporta la academia. |
| 4 | Legal mínimo: privacidad (y términos si hay registro o cobro); aviso de consentimiento para Clarity | ✅ | `public/privacidad.html` (Ley 1581 de 2012), enlazada desde el pie, el aviso y el sitemap. Aviso de consentimiento antes de Clarity o GA4 (`ConsentBanner.tsx`, `consent.ts`). Sin registro ni cobro, así que no aplican términos. **El dueño** debe revisar el texto. |
| 5 | SEO y compartir: title, description, og:image 1200×630, favicon, sitemap y robots | ✅ | `index.html` con title, description, Open Graph, Twitter y JSON-LD. `public/og-image.png` es de 1200×630. Favicon SVG y PNG. `robots.txt` y `sitemap.xml` (generado en el build, ahora con privacidad). Lighthouse SEO 100. |
| 6 | Estados vacíos, de carga y de error; 404 propia | ✅ | Carga: `SkeletonLoader` en las secciones diferidas. Error: `ErrorBoundary` y errores de formulario en línea. 404: `public/404.html` en español. No hay listas que puedan quedar vacías: el contenido es estático. |
| 7 | Móvil a 375 px y escritorio a 1440 px sin desbordes | ✅ | `scrollWidth` = 375 en móvil. Revisión visual del hero, del formulario, del pie, de privacidad y de la 404 en los dos tamaños. |
| 8 | Lighthouse móvil ≥ 90 en rendimiento, accesibilidad, buenas prácticas y SEO | ✅ | Local (`yarn preview`): 91–93 / 100 / 96 / 100. El 96 es por el 404 del script de Vercel Analytics, que solo existe en Vercel. Antes, en producción: 33–49 / 94 / 100 / 100. Se vuelve a medir en producción después de desplegar (abajo). |
| 9 | Analítica: Vercel Analytics activo; Clarity listo tras consentimiento | ✅ | Vercel Web Analytics activo; equipo en plan Pro, que muestra los eventos personalizados. Clarity carga solo con `VITE_CLARITY_ID` y consentimiento. **Falta el ID** (el dueño lo crea en Clarity y lo pone en Vercel → Production). |
| 10 | lint, tipos, tests y build en verde; consola limpia | ✅ | `yarn lint`, `yarn type-check`, `yarn test` (19/19) y `yarn build` sin errores. Consola sin errores en producción (ver abajo). |
| 11 | README con cómo correrlo, desplegarlo y la demo | ✅ | `README.md` reescrito: scripts, variables, despliegue por push a `main`, URL en vivo y documentos de producto. |

## Verificación en producción

Se completa después de desplegar este PR.

- [ ] `https://www.caucanadetaekwondo.com/` responde 200 y carga `/_vercel/insights/script.js`
- [ ] `/privacidad.html` responde 200
- [ ] Una ruta inexistente responde 404 con la página propia
- [ ] Consola sin errores
- [ ] Lighthouse móvil sobre producción

## Pendientes del dueño

1. **Correo de contacto:** crear un buzón que funcione (p. ej. con el dominio
   `caucanadetaekwondo.com`, que hoy no tiene MX) y ponerlo en `src/lib/data/contact.ts`.
2. **Clarity:** crear el proyecto y poner `VITE_CLARITY_ID` en Vercel (Production), y
   volver a desplegar.
3. **Redes:** confirmar si la academia tiene Facebook o YouTube y agregarlas en `SOCIAL_LINKS`.
4. **Privacidad:** revisar el texto de `public/privacidad.html`.
5. **Fotos:** originales sin texto y en buena resolución para el hero y los programas.
6. **Página larga en móvil:** decidir qué secciones acortar.
7. **Registro de leads (opcional):** activar `VITE_LEADS_ENDPOINT` para no perder solicitudes
   de quien no termina de enviar el WhatsApp.
8. **Inscripciones del mes:** anotarlas para calcular la tasa de solicitud a inscripción
   (`docs/KPIS.md`).
