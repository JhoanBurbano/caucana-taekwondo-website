# Auditoría de producto — Academia Caucana de Taekwon-Do ITF

Sitio: https://www.caucanadetaekwondo.com · Fecha: 25 de diciembre de 2026 · Base: `main`
después del PR #32 (pulido UX/UI, eventos y Clarity con consentimiento).

Esta pasada no repite el pulido del PR #32. Revisa el sitio como producto: si alguien de
Popayán que no conoce la academia puede entender qué es, decidir y pedir su clase de prueba
sin ayuda y sin toparse con nada roto o inventado.

## Producto en una página

| | |
|---|---|
| **Propuesta de valor** | Clases de Taekwon-Do ITF, kickboxing y acondicionamiento en Popayán, por grupos de edad, con la primera clase gratis. |
| **Usuario objetivo** | 1) Madres y padres de Popayán que buscan una actividad formativa para sus hijos. 2) Jóvenes y adultos que quieren entrenar artes marciales o mejorar su condición física. |
| **Trabajo a resolver (JTBD)** | «Cuando quiero que mi hijo (o yo) haga un deporte con disciplina cerca de casa, quiero saber horarios, precio y cómo es una clase, para decidir sin compromiso si lo inscribo.» |
| **Alternativa actual** | Preguntar por Instagram o WhatsApp, ver flyers sueltos en redes, la recomendación de un conocido, o el gimnasio o escuela deportiva más cercana. |
| **Conversión** | No hay pago ni registro en el sitio. La conversión es una **conversación de WhatsApp** con la academia: el formulario de clase de prueba o cualquier botón de WhatsApp. La inscripción se cierra fuera del sitio. |

## Recorrido de punta a punta

Revisado en producción y en local (`yarn preview`) a 375 px y 1440 px.

| Etapa | Qué pasa hoy | Fricciones |
|---|---|---|
| **Llegada** | Búsqueda local, enlace de Instagram o enlace compartido por WhatsApp (og:image 1200×630). | P1 |
| **Entender** | Hero con «Taekwon-Do ITF · Popayán, Cauca», subtítulo, 2 CTA y 4 cifras. Debajo: academia, tres programas, director, palmarés y testimonios. | P1, P8 |
| **Probar** | Clase de prueba gratis: formulario de 4 campos que abre WhatsApp con el mensaje armado. Pestañas con horarios, planes, uniforme y ubicación. | P5, P6 |
| **Convertir** | Enviar el mensaje de WhatsApp desde el formulario, el botón flotante, la barra móvil, los planes o los horarios. | P2, P3 |
| **Volver** | Instagram y «Recibir novedades por WhatsApp» en el pie. No hay cuenta ni contenido recurrente. | La retención ocurre fuera del sitio; ver `docs/KPIS.md`. |

## Fricciones

| # | Severidad | Fricción | Evidencia | Arreglo | Estado |
|---|---|---|---|---|---|
| P1 | Alta | Rendimiento móvil de 33–49 en Lighthouse en producción. El elemento LCP (el subtítulo del hero) entraba animado desde opacidad 0 y tardaba ~5 s. Las fuentes de Google bloqueaban el primer pintado (~1,3 s). El zoom lento de la foto repintaba la pantalla completa con una textura `mix-blend-mode: overlay` encima, y las cifras usaban `backdrop-blur` sobre esa foto animada. | Lighthouse móvil sobre producción (25-dic-2026): TBT 870–4.150 ms, LCP 4,9–5,2 s. `src/components/sections/HeroSection.tsx`, `src/index.css`, `index.html`. | El H1, el subtítulo y los botones se pintan sin animación de entrada. El zoom y la textura quedan solo en escritorio. Las cifras usan un fondo sólido (`bg-black/70`). Las fuentes cargan sin bloquear (`media="print"` + `onload`). La foto del director carga diferida. En local, rendimiento 91–93 y TBT 30–200 ms. | Cerrada en este PR |
| P2 | Alta | El correo publicado, `info@www.caucanadetaekwondo.com`, no tiene buzón: ni ese dominio ni `caucanadetaekwondo.com` tienen registros MX, así que un mensaje a ese correo rebota. | `dig MX` vacío para los dos dominios. Aparecía en el pie, en «Cómo llegar» y en el JSON-LD de `index.html`. | Se retira el correo de la interfaz y de los datos estructurados. `CONTACT.email` queda en `null`: cuando la academia tenga un buzón real, basta con ponerlo en `src/lib/data/contact.ts` y vuelve a aparecer. | Cerrada en este PR · **el dueño** aporta un correo que funcione |
| P3 | Alta | El enlace de YouTube del pie daba 404. El de Facebook no se pudo confirmar como de la academia. | `curl https://www.youtube.com/@academiacaucana` → 404. `src/components/layout/Footer.tsx` y `sameAs` del JSON-LD. | Las redes salen de una sola lista (`SOCIAL_LINKS` en `src/lib/data/contact.ts`) con solo Instagram, que sí es de la academia. | Cerrada en este PR · **el dueño** confirma Facebook o YouTube si existen |
| P4 | Media | No había página de privacidad, aunque el sitio pide nombre y teléfono y puede cargar Clarity tras el consentimiento. | Sin `/privacidad`. | `public/privacidad.html`: qué datos se recogen, para qué y cómo pedir que se borren (Ley 1581 de 2012). Enlazada desde el pie, el aviso de consentimiento y el sitemap. | Cerrada en este PR · **el dueño** revisa el texto (no es asesoría legal) |
| P5 | Media | El embudo de clase de prueba no se podía medir: solo había evento de envío, sin saber cuántos vieron o empezaron el formulario. Tampoco se sabía qué información práctica consulta la gente. | `docs/EVENTOS.md` del PR #32. | Eventos nuevos `clase_prueba_vista`, `clase_prueba_inicio` e `info_pestana`. Ver `docs/KPIS.md`. | Cerrada en este PR |
| P6 | Media | Una URL inexistente mostraba la 404 genérica de Vercel, en inglés y sin salida hacia la academia. | `curl /no-existe` → página 404 de Vercel. | `public/404.html` propia, en español, con «Ir al inicio» y «Reservar clase gratis». | Cerrada en este PR |
| P7 | Media | Accesibilidad 94: el detalle de los horarios tenía contraste 3,7:1 y los puntos del carrusel de testimonios medían 8×8 px. | Lighthouse: `color-contrast`, `target-size`. `SchedulePanel.tsx`, `ReviewsSection.tsx`. | El detalle va sin opacidad reducida; cada punto tiene 24 px de área táctil. Accesibilidad 100 en local. | Cerrada en este PR |
| P8 | Media | La página mide ~16.900 px en móvil (antes ~18.200). Quien busca precio u horario tiene que bajar mucho o usar el menú. | `document.documentElement.scrollHeight` a 375 px. | Pendiente: decidir con el dueño qué secciones acortar (galería, Instagram, patrocinadores). Mientras tanto, el menú y la barra móvil llevan directo a cada parte. | Pendiente (decisión de contenido) |
| P9 | Baja | El plan trimestral decía «El más elegido…» sin un dato que lo respalde. | `src/lib/data/pricing.ts`. | Texto neutral: «Para sostener el hábito, con 10% de ahorro.» | Cerrada en este PR |
| P10 | Baja | Las fotos del hero y de los programas son recortes de flyers, de resolución limitada. | `src/assets/images/hero-*.webp`. | Pendiente: fotos originales sin texto. | Pendiente del dueño |
| P11 | Baja | El LCP móvil en local sigue en ~3,0 s (meta: < 2,5 s). El sitio es una SPA y el texto del hero aparece cuando termina de cargar el JS (117 KB). | Lighthouse local: «Render Delay» de 2,5 s. | A futuro: prerenderizar el hero en `index.html`. No se hizo aquí para no cambiar la arquitectura. | Pendiente (mejora técnica) |

## Brechas RFM

El detalle con evidencia está en `docs/RFM.md`.

| Brecha | Estado |
|---|---|
| Correo de contacto sin buzón | Cerrada (se retiró) · el dueño aporta uno real |
| Enlaces sociales rotos | Cerrada (solo Instagram) |
| Privacidad | Cerrada (texto base) · el dueño lo revisa |
| 404 propia | Cerrada |
| Lighthouse móvil ≥ 90 | Cerrada en local (91–93 / 100 / 96 / 100); se mide otra vez en producción tras desplegar |
| Clarity | Listo tras consentimiento · falta `VITE_CLARITY_ID` |
| Página larga en móvil | Pendiente (decisión de contenido) |
