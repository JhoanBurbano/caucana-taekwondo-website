# Usabilidad y accesibilidad

Evaluación del sitio en producción y en local (25-dic-2026), después del PR #32 y de esta
auditoría. Los arreglos de este PR están marcados; el resto queda como hallazgo abierto.

## Heurísticas de Nielsen

| # | Heurística | Hallazgo | Severidad | Estado |
|---|---|---|---|---|
| 1 | Visibilidad del estado del sistema | El formulario marca cada campo con error en línea y mueve el foco al primero. Al enviar abre WhatsApp y deja un aviso: «Te abrimos WhatsApp. Solo falta enviar el mensaje que ya dejamos escrito». Si la persona no envía el mensaje, la academia solo se entera si está activo el registro de leads (`docs/LEADS.md`). | Baja | Abierto: activar `VITE_LEADS_ENDPOINT` (decisión del dueño). |
| 2 | Coincidencia con el mundo real | Lenguaje local y claro: «clase de prueba gratis», «mensualidad», «dobok», «Cómo llegar». Los precios van en pesos con punto de miles. | — | Bien |
| 3 | Control y libertad | El menú móvil y el visor de la galería cierran con Escape y con botón. La 404 genérica de Vercel no daba salida. | Media | Cerrado: `public/404.html` con «Ir al inicio». |
| 4 | Consistencia y estándares | Un solo CTA principal en rojo («Reserva tu clase gratis» / «Clase de prueba gratis»). Antes, el pie mostraba tres redes y dos no funcionaban. | Alta | Cerrado: solo Instagram, desde una lista única. |
| 5 | Prevención de errores | El teléfono acepta espacios, guiones y +57, y el mensaje de error da un ejemplo («300 123 4567»). El correo publicado rebotaba. | Alta | Cerrado: se retiró el correo sin buzón. |
| 6 | Reconocer antes que recordar | Horarios, planes, uniforme y ubicación están juntos en pestañas, y el menú lleva a cada una. | — | Bien |
| 7 | Flexibilidad y eficiencia | Barra fija en móvil (clase gratis + WhatsApp) y botón flotante en escritorio. La página es muy larga en móvil (~16.900 px). | Media | Abierto: acortar secciones con el dueño (P8 de la auditoría). |
| 8 | Estética y diseño minimalista | El hero tiene un solo mensaje y un CTA. Debajo hay muchas secciones de prueba social seguidas (director, palmarés, testimonios, Instagram, patrocinadores) antes y después del formulario. | Baja | Abierto, junto con el punto 7. |
| 9 | Ayudar a reconocer y recuperarse de errores | Errores de formulario en español, junto al campo, con `role="alert"`. Una URL equivocada lleva a una 404 propia en español. | — | Bien (404 cerrada en este PR) |
| 10 | Ayuda y documentación | Preguntas frecuentes (11) y WhatsApp siempre a mano. La privacidad no estaba explicada. | Media | Cerrado: `public/privacidad.html`, enlazada desde el pie y el aviso. |

## Accesibilidad (WCAG 2.2 AA)

| Criterio | Estado | Evidencia |
|---|---|---|
| Contraste 1.4.3 | ✅ | Lighthouse `color-contrast` sin fallos en local. Se corrigió el detalle de los horarios (3,7:1). En el PR #32, los textos `white/40–45` subieron a `white/60`. |
| Foco visible 2.4.7 | ✅ | Regla global `:focus-visible` en `src/index.css`; enlace «Saltar al contenido» al inicio. |
| Teclado 2.1.1 | ✅ | Pestañas de información con flechas, Inicio y Fin (`InfoSection.tsx`). Acordeones con `aria-expanded`. Menú y galería cierran con Escape. |
| Etiquetas 3.3.2 / 1.3.1 | ✅ | Campos con `<label>`, `aria-invalid` y `aria-describedby`. Botones de solo ícono con `aria-label`. |
| Imágenes 1.1.1 | ✅ | `alt` desde `ASSET_META`; las decorativas, con `alt=""`. |
| Movimiento 2.3.3 | ✅ | `prefers-reduced-motion` desactiva el zoom del hero, los fundidos (`usePrefersReducedMotion`) y el avance automático del carrusel. |
| Objetivos táctiles 2.5.8 | ✅ | Botones de 44–48 px. Los puntos del carrusel de testimonios pasaron de 8 a 24 px de área en este PR. |
| Idioma 3.1.1 | ✅ | `lang="es-CO"` en todas las páginas. |
| Lighthouse | ✅ | Accesibilidad 100 en local (antes 94 en producción). |

## Guion de prueba con 5 usuarios

Listo para correr; **no hay resultados todavía**. Perfil: 3 madres o padres de Popayán con
hijos de 6 a 14 años que no conozcan la academia y 2 adultos de 18 a 35 años interesados en
entrenar. Prueba en el celular de cada persona, en `https://www.caucanadetaekwondo.com`,
pensando en voz alta. Quien modera no ayuda ni señala; solo toma nota de tiempo, dudas y
errores.

**Inicio:** «Imagina que buscas una actividad deportiva para tu hijo (o para ti) en Popayán y
te pasaron este enlace.»

| # | Tarea | Éxito si… | Tiempo esperado |
|---|---|---|---|
| 1 | «Dime qué es este lugar y qué ofrece.» | Menciona Taekwon-Do (o las tres disciplinas), Popayán y la clase gratis. | < 30 s |
| 2 | «¿Cuánto cuesta al mes y en qué horario podría ir tu hijo (o tú)?» | Dice el precio mensual y al menos un horario de su grupo. | < 90 s |
| 3 | «Reserva una clase de prueba.» | Llega a WhatsApp con el mensaje armado y su nombre, grupo y programa. | < 2 min |
| 4 | «¿Dónde queda y cómo llegarías?» | Encuentra la dirección o abre el mapa. | < 60 s |
| 5 | «¿Qué uniforme necesitas y cómo lo pides?» | Encuentra la pestaña de uniforme y el botón para pedirlo. | < 60 s |

**Al final:** cuestionario SUS (10 preguntas, escala 1–5) y tres preguntas abiertas:
1. ¿Qué fue lo más confuso?
2. ¿Qué te faltó para decidirte?
3. ¿Le recomendarías el sitio a otra familia? ¿Por qué?

**Registro por tarea:** éxito (sí, con ayuda, no), tiempo, errores y citas textuales.
**Lectura:** tasa de éxito por tarea, tiempo medio y SUS promedio (68 es el promedio de la
industria como referencia, no como meta).
