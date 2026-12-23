/**
 * Microsoft Clarity (mapas de calor y grabaciones de sesión).
 *
 * Se activa con una variable de entorno, sin tocar código:
 *
 *   VITE_CLARITY_ID=xxxxxxxxxx      # ID del proyecto en clarity.microsoft.com
 *
 * Sin esa variable no se carga nada y tampoco se muestra el aviso de consentimiento.
 * Con ella, el script se inyecta solo después de que la persona acepte (./consent.ts).
 */

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

export const CLARITY_ID: string = (import.meta.env.VITE_CLARITY_ID ?? '').trim();

export function initClarity(): void {
  if (!CLARITY_ID || typeof window === 'undefined') return;
  if (document.getElementById('clarity')) return;

  // Cola mínima: lo que se llame antes de que cargue el script queda en `q`.
  const clarity = (window.clarity ||= Object.assign(
    (...args: unknown[]) => {
      (clarity.q ||= []).push(args);
    },
    { q: [] as unknown[] },
  ));

  const tag = document.createElement('script');
  tag.id = 'clarity';
  tag.async = true;
  tag.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  document.head.appendChild(tag);

  // Consentimiento explícito: Clarity puede usar cookies propias.
  clarity('consent');
}
