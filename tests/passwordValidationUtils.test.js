
import {
  hasNumber,
  hasMinimumLength
} from '../src/validation/passwordValidationUtils.js';

describe('hasNumber()', () => {
  test('detects a number in a password', () => {
    expect(hasNumber('Password123')).toBe(true);
  });

  test('rejects a password without numbers', () => {
    expect(hasNumber('Password')).toBe(false);
  });

  test('detects zero', () => {
    expect(hasNumber('Password0')).toBe(true);
  });

  test('handles an empty string', () => {
    expect(hasNumber('')).toBe(false);
  });

  test('accepts a numeric string', () => {
    expect(hasNumber('12345')).toBe(true);
  });
});

describe('hasMinimumLength()', () => {
  test('accepts a password longer than the minimum', () => {
    expect(hasMinimumLength('Password123', 8)).toBe(true);
  });

  test('accepts the exact minimum length', () => {
    expect(hasMinimumLength('12345678', 8)).toBe(true);
  });

  test('rejects a password below the minimum', () => {
    expect(hasMinimumLength('1234567', 8)).toBe(false);
  });

  test('rejects an empty password', () => {
    expect(hasMinimumLength('', 8)).toBe(false);
  });

  test('supports a different minimum length', () => {
    expect(hasMinimumLength('1234', 4)).toBe(true);
  });
});
