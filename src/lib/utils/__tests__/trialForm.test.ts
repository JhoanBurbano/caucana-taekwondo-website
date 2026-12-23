import { describe, expect, it } from 'vitest';
import { validators } from '../validators';
import { validateTrial } from '../trialForm';

describe('validators.phone', () => {
  it.each(['3001234567', '300 123 4567', '300-123-4567', '+57 300 123 4567', '573001234567', '6028201234'])(
    'acepta %s',
    (v) => expect(validators.phone(v)).toBe(true),
  );

  it.each(['', '12345', '30012345678', '+1 300 123 4567', '2001234567'])('rechaza «%s»', (v) =>
    expect(validators.phone(v)).toBe(false),
  );
});

describe('validateTrial', () => {
  it('pide nombre y teléfono cuando están vacíos', () => {
    expect(validateTrial('', '')).toEqual({
      name: 'Escribe tu nombre y apellido.',
      phone: 'Escribe un número de WhatsApp.',
    });
  });

  it('pide el apellido si solo hay una palabra', () => {
    expect(validateTrial('Ana', '3001234567').name).toBe('Falta el apellido.');
  });

  it('marca el teléfono mal escrito', () => {
    expect(validateTrial('Ana Pérez', '300 12').phone).toMatch(/10 dígitos/);
  });

  it('no devuelve errores con datos válidos', () => {
    expect(validateTrial('Ana Pérez', '+57 300 123 4567')).toEqual({});
  });
});
