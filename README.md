# Academia Caucana de Taekwon-Do ITF — sitio web

Sitio de la Academia Caucana de Taekwon-Do ITF en Popayán, Cauca: Taekwon-Do ITF,
kickboxing y acondicionamiento, con clase de prueba gratis por WhatsApp.

- **En vivo (demo):** https://www.caucanadetaekwondo.com
- **Conversión:** el formulario de clase de prueba arma el mensaje y abre WhatsApp. No hay
  registro, pago ni credenciales: cualquiera puede recorrer el sitio completo.

## Correrlo

Requiere Node 20 o 22 y Yarn 1.

```bash
yarn install
yarn dev          # http://localhost:3000
```

| Script | Qué hace |
|---|---|
| `yarn dev` | Servidor de desarrollo. Los eventos de medición se imprimen en consola como `[evento] …`. |
| `yarn build` | Build de producción en `dist/`. |
| `yarn preview` | Sirve el build para revisarlo. |
| `yarn lint` / `yarn type-check` | Revisión de tipos con TypeScript (el repo no usa ESLint). |
| `yarn test` | Pruebas con Vitest (validación del formulario y consentimiento). |

## Desplegarlo

El proyecto está conectado a Vercel (`caucana-taekwondo-website`). Cada push a `main` se
despliega solo a producción; cada PR recibe una URL de vista previa.

Variables de entorno (Vercel → *Settings* → *Environment Variables*; en local, `.env.local`
a partir de `.env.example`). Todas son opcionales: sin ellas el sitio funciona igual.

| Variable | Para qué |
|---|---|
| `VITE_CLARITY_ID` | Microsoft Clarity (mapas de calor y grabaciones). Solo carga si la persona acepta el aviso. |
| `VITE_GA4_ID` | Google Analytics 4. Solo carga si la persona acepta el aviso. |
| `VITE_LEADS_ENDPOINT` | Guarda cada solicitud de clase de prueba en una hoja de la academia antes de abrir WhatsApp (`docs/LEADS.md`). |

Vercel Web Analytics se activa en el proyecto de Vercel; no necesita variable.

## Producto y medición

| Documento | Contenido |
|---|---|
| [`docs/AUDITORIA-PRODUCTO.md`](./docs/AUDITORIA-PRODUCTO.md) | Propuesta de valor, recorrido y fricciones con su estado |
| [`docs/KPIS.md`](./docs/KPIS.md) | North Star, KPIs, fórmulas y guardarraíles |
| [`docs/EVENTOS.md`](./docs/EVENTOS.md) | Eventos que se miden y con qué permiso |
| [`docs/USABILIDAD.md`](./docs/USABILIDAD.md) | Heurísticas, accesibilidad y guion de prueba con usuarios |
| [`docs/RFM.md`](./docs/RFM.md) | Checklist de «listo para mercado» con evidencia |
| [`docs/LEADS.md`](./docs/LEADS.md) | Registro opcional de solicitudes en Google Sheets |

## Estructura

```
src/
├── components/   # secciones, layout, pestañas de información y UI base
├── hooks/        # hooks propios (visibilidad, movimiento reducido…)
├── lib/
│   ├── data/     # contenido: contacto, horarios, planes, testimonios…
│   └── utils/    # analítica, consentimiento, Clarity, validación, leads
└── shared/       # componentes compartidos (ErrorBoundary, títulos…)
public/           # favicon, og-image, robots, sitemap, 404.html, privacidad.html
```

El contenido del sitio (teléfono, horarios, precios, testimonios, redes) vive en
`src/lib/data/`. Para cambiar un dato no hace falta tocar componentes.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 3, Motion, Radix UI, Sonner, Vercel Analytics.

## Licencia

Privado — Academia Caucana de Taekwon-Do ITF.
