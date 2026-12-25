# Eventos de medición

Qué se mide en el sitio, dónde se envía y con qué permiso. El código está en
`src/lib/utils/analytics.ts` (eventos), `src/lib/utils/consent.ts` (consentimiento) y
`src/lib/utils/clarity.ts` (Clarity). Si agregas un evento, anótalo aquí.

## Herramientas

| Herramienta | Qué mide | ¿Se carga sin permiso? | Se activa con |
|---|---|---|---|
| **Vercel Web Analytics** | Visitas, referencias y los eventos de abajo | Sí: no usa cookies ni identifica personas | Activo en el proyecto de Vercel. Los eventos personalizados se ven en *Analytics → Events* (el equipo está en plan Pro). |
| **Microsoft Clarity** | Mapas de calor y grabaciones de sesión | **No**: solo si la persona acepta el aviso | `VITE_CLARITY_ID` en las variables de entorno de Vercel (Production) y volver a desplegar |
| **Google Analytics 4** (opcional) | Los mismos eventos | **No**: solo si la persona acepta el aviso | `VITE_GA4_ID` |

Sin `VITE_CLARITY_ID` ni `VITE_GA4_ID` no aparece ningún aviso de consentimiento y no
se carga ningún script de terceros. El aviso se puede volver a abrir desde el pie de
página («Preferencias de medición»). La elección se guarda en `localStorage`
(`acad-consent-v1`).

**Datos personales:** ningún evento lleva nombre, teléfono ni correo. El nombre y el
teléfono del formulario solo viajan al mensaje de WhatsApp y, si está configurado, al
registro de leads (`docs/LEADS.md`).

## Eventos clave

| Evento | Cuándo se dispara | Propiedades |
|---|---|---|
| `clase_prueba_cta` | Clic en un botón que lleva al formulario de clase de prueba | `origen`: `hero`, `cabecera`, `menu_movil`, `barra_movil` |
| `clase_prueba_enviada` | El formulario pasa la validación y se abre WhatsApp con el mensaje. Es el lead: la **inscripción** empieza aquí. | `grupo`: id del grupo de edad · `programa`: `taekwondo`, `kickboxing`, `acondicionamiento` |
| `clase_prueba_error` | Se intenta enviar el formulario con datos inválidos | `campos`: los que fallaron, p. ej. `name,phone` |
| `whatsapp_click` | Clic en cualquier enlace a WhatsApp | `origen`: `boton_flotante`, `barra_movil`, `pie_formulario`, `pie_novedades`, `horarios`, `plan_<nombre>` |
| `contacto_click` | Clic en otro canal de contacto | `canal`: `mapa`, `telefono`, `instagram` (y `correo` o la red que se agregue en `SOCIAL_LINKS` cuando existan) · `origen`: `tab_ubicacion`, `pie`, `seccion_instagram` |
| `uniforme_pedido` | Clic en «Pedir el uniforme» (alguien ya decidió inscribirse) | `origen`: `tab_uniforme` |
| `clase_prueba_vista` | Al menos un tercio del formulario de clase de prueba entra en pantalla. Una vez por carga. | — |
| `clase_prueba_inicio` | La persona toca por primera vez un campo del formulario. Una vez por carga. | `campo`: `name`, `phone`, `group`, `program` |
| `info_pestana` | Se abre una pestaña de «Información práctica» | `pestana`: `horarios`, `planes`, `uniforme`, `contacto` · `origen`: `clic` (pestaña o teclado), `enlace` (menú o URL con `#`) |

## Embudo

Las fórmulas y la North Star están en `docs/KPIS.md`.

1. Visitas (Vercel Analytics)
2. `clase_prueba_cta` o `info_pestana` — intención
3. `clase_prueba_vista` → `clase_prueba_inicio` → `clase_prueba_enviada` — embudo del formulario; `clase_prueba_enviada` es el lead
4. `uniforme_pedido` — inscripción confirmada

`clase_prueba_error` alto frente a `clase_prueba_enviada` indica fricción en el
formulario. `whatsapp_click` por `origen` dice qué botones usa la gente de verdad.

## Cómo verificar

- **Local:** `yarn dev` y abre la consola: cada evento se imprime como `[evento] nombre {…}`.
- **Producción:** en Vercel → proyecto → *Analytics* → *Events* aparecen los eventos
  unas horas después del primer clic.
- **Clarity:** con `VITE_CLARITY_ID` definido, acepta el aviso y en la pestaña *Network*
  debe aparecer `clarity.ms/tag/<ID>`. Si rechazas, no debe aparecer.
