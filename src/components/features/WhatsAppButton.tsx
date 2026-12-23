import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_MESSAGES, whatsappUrl } from '@/lib/data/contact';
import { analytics } from '@/lib/utils/analytics';

/**
 * Botón flotante de WhatsApp (solo escritorio; en móvil está la barra fija).
 * Aparece después del hero: en la primera pantalla ya están los dos CTA, y así no
 * tapa la foto ni las cifras.
 */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl(WHATSAPP_MESSAGES.info)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => analytics.whatsappClick('boton_flotante')}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sheet transition-[transform,opacity] duration-300 ease-apple hover:scale-105 lg:flex ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
      style={{
        right: 'max(2rem, env(safe-area-inset-right))',
        bottom: 'max(2rem, env(safe-area-inset-bottom))',
      }}
      aria-label="Escribir por WhatsApp"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
