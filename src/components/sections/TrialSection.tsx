import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SectionTitle } from '@/shared/SectionTitle';
import { AGE_GROUPS } from '@/lib/data/groups';
import { PROGRAMS } from '@/lib/data/programs';
import { CONTACT, WHATSAPP_MESSAGES, whatsappUrl } from '@/lib/data/contact';
import { notify } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';
import { analytics } from '@/lib/utils/analytics';
import { saveLead } from '@/lib/utils/leads';
import { validateTrial, type TrialErrors as Errors, type TrialField as Field } from '@/lib/utils/trialForm';

export function TrialSection() {
  const { ref, isInView } = useIntersectionObserver({ once: true, amount: 0.15 });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [group, setGroup] = useState(AGE_GROUPS[0].id);
  const [program, setProgram] = useState(PROGRAMS[0].id);
  const [errors, setErrors] = useState<Errors>({});
  // Un campo se valida al salir de él solo después del primer intento de envío o
  // si ya se escribió algo: no se marca en rojo un campo que nadie ha tocado.
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  // Sin margen extra: «visto» es que al menos un tercio del formulario está en pantalla.
  const formSeen = useInView(formRef, { once: true, amount: 0.3 });

  // Embudo del formulario: visto → empezado → enviado (docs/KPIS.md).
  useEffect(() => {
    if (formSeen) analytics.trialFormView();
  }, [formSeen]);

  const onFirstFocus = (e: React.FocusEvent<HTMLFormElement>) => {
    if (started.current) return;
    const campo = (e.target as HTMLElement).getAttribute('name') ?? (e.target as HTMLElement).id;
    if (!campo) return;
    started.current = true;
    analytics.trialFormStart(campo);
  };

  const revalidate = (field: Field, nextName = name, nextPhone = phone) => {
    const all = validateTrial(nextName, nextPhone);
    setErrors((prev) => ({ ...prev, [field]: all[field] }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateTrial(name, phone);
    setErrors(found);
    setTouched({ name: true, phone: true });
    const bad = (Object.keys(found) as Field[]).filter((k) => found[k]);
    if (bad.length) {
      analytics.trialFormError(bad.join(','));
      (bad[0] === 'name' ? nameRef : phoneRef).current?.focus();
      return;
    }
    const groupLabel = AGE_GROUPS.find((g) => g.id === group)?.label ?? group;
    const programLabel = PROGRAMS.find((p) => p.id === program)?.title ?? program;
    const message = `${WHATSAPP_MESSAGES.trial} Soy ${name.trim()}, grupo ${groupLabel}, programa ${programLabel}. Tel: ${phone}.`;
    analytics.trialFormSubmit(group, program);
    // Antes de abrir WhatsApp: si la persona no llega a enviar el mensaje, el lead
    // ya quedó registrado. No se espera la respuesta para no perder el gesto del
    // usuario, que es lo que permite abrir la pestaña sin que la bloqueen.
    saveLead({ name: name.trim(), phone, group: groupLabel, program: programLabel });
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
    notify.success('Te abrimos WhatsApp', 'Solo falta enviar el mensaje que ya dejamos escrito.');
  };

  const inputClass = (field: Field) =>
    `h-12 w-full rounded-control border bg-black/40 px-3 text-[16px] text-white placeholder:text-white/35 transition-colors duration-200 ${
      errors[field] ? 'border-[#ff6961] bg-[#ff3b30]/[0.06]' : 'border-white/15 hover:border-white/30'
    }`;

  return (
    <section id="inscripciones" ref={ref} className="section-y bg-black">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <SectionTitle
          align="left"
          eyebrow="Clase de prueba"
          title="Ven una vez. Decide después."
          subtitle="60 minutos, ropa cómoda, sin uniforme. Te ubicamos en el grupo correcto según edad y objetivo."
          isInView={isInView}
          className="mb-0"
        />

        <motion.form
          ref={formRef}
          onFocus={onFirstFocus}
          onSubmit={onSubmit}
          noValidate
          aria-label="Reservar clase de prueba"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="rounded-card border border-white/10 bg-surface-grouped p-5 sm:p-7"
        >
          <div className="grid gap-4">
            <div>
              <label htmlFor="trial-name" className="mb-1.5 block text-[14px] font-medium text-white/85">
                Nombre y apellido
              </label>
              <input
                ref={nameRef}
                id="trial-name"
                name="name"
                autoComplete="name"
                autoCapitalize="words"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) revalidate('name', e.target.value);
                }}
                onBlur={() => (touched.name || name) && revalidate('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'trial-name-error' : undefined}
                className={inputClass('name')}
                required
              />
              <FieldError id="trial-name-error" message={errors.name} />
            </div>
            <div>
              <label htmlFor="trial-phone" className="mb-1.5 block text-[14px] font-medium text-white/85">
                WhatsApp
              </label>
              <input
                ref={phoneRef}
                id="trial-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="300 123 4567"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) revalidate('phone', name, e.target.value);
                }}
                onBlur={() => (touched.phone || phone) && revalidate('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'trial-phone-error' : 'trial-phone-hint'}
                className={inputClass('phone')}
                required
              />
              {errors.phone ? (
                <FieldError id="trial-phone-error" message={errors.phone} />
              ) : (
                <p id="trial-phone-hint" className="mt-1.5 text-[13px] text-white/55">
                  Te respondemos por ahí para confirmar el día.
                </p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="trial-group" className="mb-1.5 block text-[14px] font-medium text-white/85">
                  Grupo
                </label>
                <select
                  id="trial-group"
                  name="group"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  className="h-12 w-full rounded-control border border-white/15 bg-black/40 px-3 text-[16px] text-white hover:border-white/30"
                >
                  {AGE_GROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label} ({g.ages})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="trial-program" className="mb-1.5 block text-[14px] font-medium text-white/85">
                  Programa
                </label>
                <select
                  id="trial-program"
                  name="program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="h-12 w-full rounded-control border border-white/15 bg-black/40 px-3 text-[16px] text-white hover:border-white/30"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn-primary h-12 w-full">
              Reservar por WhatsApp
            </button>
            <p className="text-center text-[13px] text-white/60">
              O escríbenos al{' '}
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.info)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analytics.whatsappClick('pie_formulario')}
                className="font-medium text-white/85 underline underline-offset-2 hover:text-brand-light"
              >
                {CONTACT.phoneDisplay}
              </a>
              . Atendemos solo por mensaje, no por llamada. Respondemos en horario de clases.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#ff8a80]">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
