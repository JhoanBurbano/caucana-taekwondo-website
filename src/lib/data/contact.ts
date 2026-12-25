import { INSTAGRAM_PROFILE_URL } from '@/lib/constants/social';

export const CONTACT = {
  phoneDisplay: '+57 317 244 7000',
  phoneTel: '+573172447000',
  whatsapp: '573172447000',
  /**
   * Sin correo publicado: «info@www.caucanadetaekwondo.com» no tenía servidor de correo
   * (ni ese dominio ni caucanadetaekwondo.com tienen registros MX, dic-2026), así que
   * los mensajes rebotaban. Cuando la academia tenga un buzón que funcione, ponerlo
   * aquí y vuelve a aparecer en el pie y en «Ubicación».
   */
  email: null as string | null,
  addressLine: 'Transversal 9A # 55N-30',
  addressArea: 'Vía al Bosque · sector Montelugano',
  city: 'Popayán, Cauca',
  country: 'Colombia',
  /** Coordenadas exactas del dojang (Google Maps). Se usan para centrar el mapa. */
  coords: { lat: 2.483163, lng: -76.578619 },
} as const;

/**
 * Redes verificadas. Solo Instagram: el enlace de YouTube daba 404 y el de Facebook no
 * se pudo confirmar como de la academia (dic-2026). Para sumar una red, agregarla aquí.
 */
export const SOCIAL_LINKS: ReadonlyArray<{ label: 'Instagram' | 'Facebook' | 'YouTube'; href: string }> = [
  { label: 'Instagram', href: INSTAGRAM_PROFILE_URL },
];

export const WHATSAPP_MESSAGES = {
  trial:
    'Hola, quiero reservar una clase de prueba gratis en Academia Caucana de Taekwon-Do ITF.',
  info: 'Hola, me interesa información sobre clases de Taekwon-Do ITF en Academia Caucana.',
  question: 'Hola, tengo una pregunta sobre Academia Caucana.',
  news: 'Hola, quiero recibir las novedades de Academia Caucana: clases, exámenes y competencias.',
} as const;

export function whatsappUrl(message: string = WHATSAPP_MESSAGES.info): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Mapa centrado en las coordenadas exactas: la búsqueda por texto no siempre
 * resuelve bien una dirección de nomenclatura "55N" en la zona norte.
 */
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${CONTACT.coords.lat},${CONTACT.coords.lng}&z=17&output=embed`;

export const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${CONTACT.coords.lat}%2C${CONTACT.coords.lng}`;
