import { validators } from './validators';

/** Validación del formulario de clase de prueba. Mensajes en español, por campo. */
export type TrialField = 'name' | 'phone';
export type TrialErrors = Partial<Record<TrialField, string>>;

export function validateTrial(name: string, phone: string): TrialErrors {
  const errors: TrialErrors = {};
  if (!validators.required(name)) errors.name = 'Escribe tu nombre y apellido.';
  else if (name.trim().split(/\s+/).length < 2) errors.name = 'Falta el apellido.';
  if (!validators.required(phone)) errors.phone = 'Escribe un número de WhatsApp.';
  else if (!validators.phone(phone)) errors.phone = 'Usa 10 dígitos, por ejemplo 300 123 4567.';
  return errors;
}
