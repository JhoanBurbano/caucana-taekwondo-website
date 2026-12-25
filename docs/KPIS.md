# KPIs y métricas

Qué mirar para saber si el sitio cumple su trabajo: que alguien de Popayán pida su clase de
prueba. Los eventos están definidos en `docs/EVENTOS.md`.

**Sin metas inventadas.** Ninguna cifra de aquí es una meta ni un resultado. La línea base
se toma con datos reales: los eventos nuevos salen a producción con este PR (dic-2026), la
**primera lectura es el 9 de enero de 2027** (dos semanas completas) y desde ahí se fijan
las metas con la academia.

**Dónde se leen:** Vercel → proyecto `caucana-taekwondo-website` → *Analytics*. Las visitas
están en *Visitors*/*Page Views* y los eventos en *Events*; el equipo está en plan Pro, que
es el que muestra los eventos personalizados. Si se activa GA4 (`VITE_GA4_ID`), los mismos
eventos llegan allí, pero solo de quien aceptó la medición.

## North Star

**Solicitudes de clase de prueba por semana.**

- **Definición:** número de veces que alguien completa el formulario de clase de prueba con
  datos válidos y se le abre WhatsApp con el mensaje armado.
- **Fórmula:** `count(clase_prueba_enviada)` por semana (lunes a domingo, hora de Colombia).
- **Fuente:** evento `clase_prueba_enviada`. Si está activo el registro de leads
  (`VITE_LEADS_ENDPOINT`, ver `docs/LEADS.md`), la hoja de la academia da el mismo número
  con nombre y teléfono, y sirve para cruzarlo con quién llegó a clase.
- **Frecuencia:** semanal.
- **Por qué esta:** es el momento en que una visita se vuelve una persona con nombre que la
  academia puede llamar. Las visitas solas no dicen si el sitio ayuda; las inscripciones se
  cierran fuera del sitio y dependen también de la clase y del trato.

## KPIs de entrada

| Etapa | KPI | Definición | Fórmula | Fuente | Frecuencia |
|---|---|---|---|---|---|
| Adquisición | Visitantes por semana y por origen | Personas distintas que abren el sitio, separadas por referencia (Google, Instagram, WhatsApp, directo). | Visitantes únicos de Vercel Analytics, filtro *Referrers* | Vercel Analytics (sin cookies) | Semanal |
| Activación | Tasa de intención | Parte de los visitantes que pide la clase o consulta la información práctica. | `visitantes con (clase_prueba_cta o info_pestana) / visitantes` | `clase_prueba_cta`, `info_pestana` | Semanal |
| Conversión | Conversión del formulario | De quienes ven el formulario, cuántos lo envían. Se lee junto con los pasos intermedios para ver dónde se cae la gente. | `clase_prueba_enviada / clase_prueba_vista`; pasos: `clase_prueba_inicio / clase_prueba_vista` y `clase_prueba_enviada / clase_prueba_inicio` | `clase_prueba_vista`, `clase_prueba_inicio`, `clase_prueba_enviada` | Semanal |
| Conversión | Contactos por WhatsApp | Clics en cualquier botón de WhatsApp, por origen. Mide el canal directo, que no pasa por el formulario. | `count(whatsapp_click)` y `count(whatsapp_click) / visitantes`, desglosado por `origen` | `whatsapp_click` | Semanal |
| Inscripción (fuera del sitio) | Tasa de solicitud a inscripción | De las solicitudes de clase de prueba, cuántas terminan inscritas. | `inscripciones del mes / count(clase_prueba_enviada) del mes` | Inscripciones: registro de la academia (manual). Señal en el sitio: `uniforme_pedido`. | Mensual |

**Retención.** El sitio no tiene cuentas, así que no mide retención. La que importa es la de
alumnos (cuántos siguen activos mes a mes) y la lleva la academia en su registro. Si se quiere
traer al tablero, se anota a mano una vez al mes junto con las inscripciones.

## Métricas de diagnóstico

No son metas; ayudan a explicar por qué se mueve un KPI.

| Métrica | Fórmula | Para qué |
|---|---|---|
| Fricción del formulario | `clase_prueba_error / (clase_prueba_enviada + clase_prueba_error)`, por `campos` | Si sube, el formulario confunde (casi siempre el teléfono). |
| Origen de la intención | `clase_prueba_cta` por `origen` (`hero`, `cabecera`, `menu_movil`, `barra_movil`) | Qué botón usa la gente de verdad. |
| Qué información consultan | `info_pestana` por `pestana` (`horarios`, `planes`, `uniforme`, `contacto`) | Si «planes» domina, el precio es la duda principal y conviene acercarlo. |
| Canal de WhatsApp | `whatsapp_click` por `origen` | Qué entrada a WhatsApp convierte. |
| Contacto alterno | `contacto_click` por `canal` | Uso de teléfono, mapa e Instagram. |

## Guardarraíles

Si alguno se rompe, se arregla antes de seguir optimizando conversión.

| Guardarraíl | Umbral | Cómo se mide |
|---|---|---|
| LCP | < 2,5 s (p75 móvil) | Vercel → *Speed Insights* si se activa; si no, Lighthouse móvil sobre producción |
| INP | < 200 ms | Ídem |
| CLS | < 0,1 | Ídem (hoy 0 en Lighthouse) |
| Lighthouse móvil | ≥ 90 en rendimiento, accesibilidad, buenas prácticas y SEO | `npx lighthouse https://www.caucanadetaekwondo.com/` en cada cambio grande |
| Errores de consola | 0 en producción | DevTools al cargar y al enviar el formulario |
| Accesibilidad | WCAG 2.2 AA (ver `docs/USABILIDAD.md`) | Lighthouse + revisión de teclado |
| Privacidad | Ningún evento lleva nombre, teléfono ni correo | Revisión de `src/lib/utils/analytics.ts` |

## Línea base

| Métrica | Valor | Medido el |
|---|---|---|
| North Star | Por medir | 9-ene-2027 |
| Visitantes por semana | Por medir | 9-ene-2027 |
| Tasa de intención | Por medir | 9-ene-2027 |
| Conversión del formulario | Por medir (eventos nuevos en este PR) | 9-ene-2027 |
| Contactos por WhatsApp | Por medir | 9-ene-2027 |
| Tasa de solicitud a inscripción | Por medir; la academia aporta las inscripciones del mes | 31-ene-2027 |
| Lighthouse móvil (local, este PR) | 91–93 / 100 / 96 / 100 | 25-dic-2026 |
