
import { isEmail } from '../src/validation/emailValidationUtils.js';

describe('isEmail()', () => {
  test('accepts a valid email address', () => {
    expect(isEmail('user@example.com')).toBe(true);
  });

  test('accepts an email with a subdomain', () => {
    expect(isEmail('user@mail.example.com')).toBe(true);
  });

  test('rejects an email without @', () => {
    expect(isEmail('userexample.com')).toBe(false);
  });

  test('rejects an empty string', () => {
    expect(isEmail('')).toBe(false);
  });

  test('rejects a missing domain', () => {
    expect(isEmail('user@')).toBe(false);
  });

  test('rejects a missing username', () => {
    expect(isEmail('@example.com')).toBe(false);
  });

  test('rejects an email containing spaces', () => {
    expect(isEmail('user name@example.com')).toBe(false);
  });
});
