import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { getImageUrl } from '@/lib/assets';
import { ASSET_META } from '@/lib/assets/constants';
import { HERO } from '@/lib/data/hero';
import { ACADEMY_STATS } from '@/lib/data/stats';
import { FONTS } from '@/lib/constants/theme';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { analytics } from '@/lib/utils/analytics';

/**
 * Hero fijo en Taekwon-Do ITF.
 *
 * Antes era un carrusel de tres disciplinas con los flyers de redes (traían logo y
 * lettering incrustados que competían con el H1). Ahora es una sola foto limpia del
 * dojang: el primer mensaje siempre es Taekwon-Do, y kickboxing y acondicionamiento
 * siguen en «Tres caminos».
 */
export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-black pb-28 pt-[calc(var(--header-h)+env(safe-area-inset-top)+1.5rem)] sm:pb-20 lg:items-center lg:pb-16"
      aria-labelledby="hero-title"
    >
      {/* Foto: fondo completo en móvil, columna derecha con fundido en escritorio. */}
      <div className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[56%]">
        <img
          src={getImageUrl(HERO.imageId)}
          alt={ASSET_META[HERO.imageId]?.alt ?? ''}
          className="hero-media is-active h-full w-full object-cover object-[50%_35%]"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30 lg:via-transparent lg:to-black/20" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black via-black/40 to-transparent lg:block" />
        <div className="grain hidden lg:block" />
      </div>

      <div className="container-page relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.p
            {...enter(0)}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-light"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
            {HERO.eyebrow}
          </motion.p>

          {/*
            El H1, el subtítulo y los botones se pintan sin animación de entrada: el
            subtítulo es el elemento LCP y, entrando desde opacidad 0, retrasaba el LCP
            móvil a ~5 s. Solo la etiqueta y las cifras conservan el fundido.
          */}
          <h1
            id="hero-title"
            className="mb-4 text-white"
            style={{
              fontFamily: FONTS.heading,
              fontSize: 'clamp(3.25rem, 11vw, 6.5rem)',
              lineHeight: 0.92,
              letterSpacing: '0.035em',
            }}
          >
            {HERO.title}
            <span className="sr-only"> — Academia Caucana de Taekwon-Do ITF en Popayán, Cauca</span>
            <span
              className="mt-2 block text-white/75"
              style={{ fontSize: 'clamp(1.35rem, 4.2vw, 2.25rem)', letterSpacing: '0.08em' }}
              aria-hidden
            >
              Popayán, Cauca
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-body text-white/85">{HERO.subtitle}</p>

          <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <a
              href="#inscripciones"
              onClick={() => analytics.trialCtaClick('hero')}
              className="btn-primary group min-h-12 px-7"
            >
              Reserva tu clase gratis
              <ArrowRight
                className="ml-2 h-4 w-4 transition-transform duration-200 ease-apple group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <a href="#programas" className="btn-secondary min-h-12 px-7">
              Ver programas
            </a>
          </div>

          {/*
            Cifras: en móvil una fila compacta de 4 (antes eran tarjetas 2×2 que
            ocupaban media pantalla debajo de los botones); en escritorio, tarjetas.
          */}
          <motion.ul
            {...enter(0.26)}
            className="mt-8 grid grid-cols-4 divide-x divide-white/10 rounded-card border border-white/12 bg-black/70 py-3 sm:mt-10 sm:max-w-xl"
            aria-label="Cifras de la academia"
          >
            {ACADEMY_STATS.map((stat) => (
              <li key={stat.id} className="px-2 text-center sm:px-4 sm:text-left">
                <div
                  className="text-[22px] leading-none text-white sm:text-[30px]"
                  style={{ fontFamily: FONTS.heading }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] font-medium leading-tight text-white/85 sm:text-[13px]">
                  {stat.label}
                </div>
                <div className="hidden text-[12px] text-white/60 sm:block">{stat.hint}</div>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
