import { useEffect, useState } from 'react';
import { CONSENT_EVENT, NEEDS_CONSENT, readConsent, saveConsent } from '@/lib/utils/consent';

/**
 * Aviso de medición opcional. Solo existe si hay Clarity o GA4 configurados; sin
 * IDs no se monta. En móvil queda encima de la barra fija de CTA.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(() => NEEDS_CONSENT && readConsent() === null);

  useEffect(() => {
    if (!NEEDS_CONSENT) return;
    const show = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, show);
    return () => window.removeEventListener(CONSENT_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (choice: 'granted' | 'denied') => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Preferencias de medición"
      className="consent-in fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] mx-auto max-w-lg rounded-card border border-white/12 bg-surface-elevated/95 p-4 text-white shadow-sheet backdrop-blur-xl lg:bottom-6 lg:left-6 lg:right-auto lg:mx-0"
    >
      <p className="text-[14px] leading-relaxed text-white/85">
        ¿Nos dejas medir cómo se usa el sitio? Usamos herramientas que registran clics y
        recorridos de forma anónima para mejorarlo. No guardamos tu nombre ni tu teléfono.{' '}
        <a href="/privacidad.html" className="underline underline-offset-2 hover:text-white">
          Más detalles
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose('granted')} className="btn-primary h-11 flex-1 text-[15px]">
          Aceptar
        </button>
        <button type="button" onClick={() => choose('denied')} className="btn-secondary h-11 flex-1 text-[15px]">
          Solo lo esencial
        </button>
      </div>
    </div>
  );
}
