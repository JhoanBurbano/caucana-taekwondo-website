/**
 * Medición del sitio. El catálogo de eventos vive en docs/EVENTOS.md: si agregas
 * uno aquí, agrégalo allá.
 *
 * Tres destinos, con reglas distintas:
 *
 * - **Vercel Web Analytics**: sin cookies ni datos personales, se carga siempre
 *   (`initVercelAnalytics`). Recibe visitas y los eventos de `analytics.*`.
 * - **Google Analytics 4**: solo si hay `VITE_GA4_ID` *y* la persona aceptó la
 *   medición opcional, porque escribe cookies.
 * - **Microsoft Clarity**: solo si hay `VITE_CLARITY_ID` *y* la persona aceptó.
 *   Sin ID no carga nada ni se pide consentimiento. Ver ./clarity.ts.
 *
 * Nunca se envían nombre ni teléfono: solo de dónde vino el clic y qué eligió.
 */

import { inject, track } from '@vercel/analytics';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA4_ID: string = import.meta.env.VITE_GA4_ID ?? '';

type EventProps = Record<string, string | number | boolean>;

/** Vercel Web Analytics: visitas y eventos. Sin cookies, no necesita consentimiento. */
export function initVercelAnalytics(): void {
  if (typeof window === 'undefined') return;
  inject({ framework: 'vite' });
}

/**
 * Inyecta gtag.js una sola vez. Lo llama ./consent.ts cuando hay consentimiento.
 * Sin `VITE_GA4_ID` no hace nada: ni script, ni cookies, ni peticiones.
 */
export function initGA4(): void {
  if (!GA4_ID || typeof window === 'undefined') return;
  if (document.getElementById('ga4')) return;

  const tag = document.createElement('script');
  tag.id = 'ga4';
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(tag);

  const dataLayer = (window.dataLayer = window.dataLayer || []);
  // gtag.js espera el objeto `arguments` crudo, no un array: por eso `function`.
  const gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  } as NonNullable<Window['gtag']>;

  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_ID);
}

/** Envía un evento a todos los destinos activos. Nunca lanza. */
export function trackEvent(name: string, props: EventProps = {}): void {
  if (typeof window === 'undefined') return;
  try {
    track(name, props);
    window.gtag?.('event', name, props);
    if (import.meta.env.DEV) console.info('[evento]', name, props);
  } catch {
    // La medición nunca debe romper un clic.
  }
}

/**
 * Eventos clave. `origen` dice desde qué parte de la página se hizo el clic, con
 * los valores listados en docs/EVENTOS.md.
 */
export const analytics = {
  /** Clic en un CTA que lleva al formulario de clase de prueba (#inscripciones). */
  trialCtaClick: (origen: string) => trackEvent('clase_prueba_cta', { origen }),

  /** El formulario pasó la validación y se abrió WhatsApp con el mensaje. */
  trialFormSubmit: (grupo: string, programa: string) =>
    trackEvent('clase_prueba_enviada', { grupo, programa }),

  /** El formulario no pasó la validación. `campos`: los que fallaron, separados por coma. */
  trialFormError: (campos: string) => trackEvent('clase_prueba_error', { campos }),

  /** Clic en cualquier enlace a WhatsApp. */
  whatsappClick: (origen: string) => trackEvent('whatsapp_click', { origen }),

  /** Clic en otro canal de contacto: mapa, llamada, correo o redes. */
  contactClick: (canal: string, origen: string) => trackEvent('contacto_click', { canal, origen }),

  /** Clic en «Pedir el uniforme» (paso de la inscripción ya decidida). */
  uniformClick: (origen: string) => trackEvent('uniforme_pedido', { origen }),

  /** El formulario de clase de prueba entró en pantalla (una vez por carga). Denominador del embudo. */
  trialFormView: () => trackEvent('clase_prueba_vista'),

  /** Primera vez que la persona toca un campo del formulario (una vez por carga). */
  trialFormStart: (campo: string) => trackEvent('clase_prueba_inicio', { campo }),

  /** Cambio de pestaña en «Información práctica»: horarios, planes, uniforme o cómo llegar. */
  infoTabView: (pestana: string, origen: 'clic' | 'enlace') => trackEvent('info_pestana', { pestana, origen }),
};
