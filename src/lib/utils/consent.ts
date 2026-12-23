/**
 * Consentimiento para la medición opcional (Clarity y GA4).
 *
 * Vercel Web Analytics no entra aquí: no usa cookies ni identifica a nadie.
 * Si no hay ninguna herramienta opcional configurada, no se pregunta nada.
 */

import { GA4_ID, initGA4 } from './analytics';
import { CLARITY_ID, initClarity } from './clarity';

export type ConsentChoice = 'granted' | 'denied';

const KEY = 'acad-consent-v1';
export const CONSENT_EVENT = 'acad:consent-open';

/** true si hay algo que pedir: al menos una herramienta opcional con su ID. */
export const NEEDS_CONSENT = Boolean(CLARITY_ID || GA4_ID);

export function readConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function startOptional(): void {
  initGA4();
  initClarity();
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Modo privado sin almacenamiento: vale solo para esta visita.
  }
  // Rechazar después de aceptar no descarga lo ya cargado; aplica desde la próxima visita.
  if (choice === 'granted') startOptional();
}

/** Al arrancar: si ya aceptó en otra visita, carga lo opcional sin volver a preguntar. */
export function applyStoredConsent(): void {
  if (NEEDS_CONSENT && readConsent() === 'granted') startOptional();
}

/** Vuelve a mostrar el aviso (enlace «Privacidad» del pie de página). */
export function openConsent(): void {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
