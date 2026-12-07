import { describe, expect, it } from 'vitest';
import { isValidPercentage } from '../../src/js/domain/weather-validation.js';

describe('Validação de porcentagens meteorológicas', () => {
  it.each([0, 50, 74.5, 100])('deve aceitar o valor %s', (value) => {
    expect(isValidPercentage(value)).toBe(true);
  });

  it.each([-1, 101, null, undefined, NaN, Infinity, '50', false])(
    'deve rejeitar o valor %s',
    (value) => {
      expect(isValidPercentage(value)).toBe(false);
    },
  );
});
