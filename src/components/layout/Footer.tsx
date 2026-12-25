import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data/navigation';
import { CONTACT, SOCIAL_LINKS, WHATSAPP_MESSAGES, whatsappUrl } from '@/lib/data/contact';
import { FONTS } from '@/lib/constants/theme';
import { analytics } from '@/lib/utils/analytics';
import { NEEDS_CONSENT, openConsent } from '@/lib/utils/consent';
import { getImageUrl } from '@/lib/assets';

const SOCIAL_ICONS = { Instagram, Facebook, YouTube: Youtube } as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img
                src={getImageUrl('logo-academia-caucana')}
                alt=""
                className="h-12 w-12 rounded-full object-cover"
                width={48}
                height={48}
              />
              <div>
                <div className="text-white" style={{ fontFamily: FONTS.heading, fontSize: 18 }}>
                  Academia Caucana
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-light">
                  Taekwon-Do ITF
                </div>
              </div>
            </div>
            <p className="mb-5 text-[15px] leading-relaxed text-white/60">
              Formamos personas con honor y disciplina. El deporte es el camino; el carácter es el resultado.
            </p>
            <div className="flex gap-2">
              {SOCIAL_LINKS.map(({ href, label }) => {
                const Icon = SOCIAL_ICONS[label];
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => analytics.contactClick(label.toLowerCase(), 'pie')}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
                    aria-label={`Síguenos en ${label}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h2
              className="mb-5 text-white"
              style={{
                fontFamily: FONTS.heading,
                fontSize: 20,
                letterSpacing: '0.06em',
              }}
            >
              Explorar
            </h2>
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-tap items-center text-[15px] text-white/60 hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="mb-5 text-white"
              style={{
                fontFamily: FONTS.heading,
                fontSize: 20,
                letterSpacing: '0.06em',
              }}
            >
              Contacto
            </h2>
            <ul className="space-y-4 text-[15px] text-white/70">
              {CONTACT.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    onClick={() => analytics.contactClick('correo', 'pie')}
                    className="hover:text-white"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              )}
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  onClick={() => analytics.contactClick('telefono', 'pie')}
                  className="hover:text-white"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span>
                  {CONTACT.addressLine}
                  <br />
                  {CONTACT.addressArea}
                  <br />
                  {CONTACT.city}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2
              className="mb-2 text-white"
              style={{
                fontFamily: FONTS.heading,
                fontSize: 20,
                letterSpacing: '0.06em',
              }}
            >
              Novedades
            </h2>
            <p className="mb-4 text-[14px] text-white/55">Clases, exámenes y competencias. Sin spam.</p>
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.news)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.whatsappClick('pie_novedades')}
              className="btn-secondary w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Recibir novedades por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-[13px] text-white/60">
            © {new Date().getFullYear()} Academia Caucana de Taekwon-Do ITF. Popayán, Cauca.
          </p>
          <div className="flex flex-col items-center gap-1 sm:items-end">
            <p className="text-[13px] text-white/60">No buscamos solo campeones. Formamos mejores personas.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4">
              <a
                href="/privacidad.html"
                className="inline-flex min-h-tap items-center text-[13px] text-white/60 underline underline-offset-2 hover:text-white"
              >
                Privacidad
              </a>
              {NEEDS_CONSENT && (
                <button
                  type="button"
                  onClick={openConsent}
                  className="min-h-tap text-[13px] text-white/60 underline underline-offset-2 hover:text-white"
                >
                  Preferencias de medición
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
