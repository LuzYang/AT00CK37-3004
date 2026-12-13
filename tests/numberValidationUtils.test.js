
import {
  isInteger,
  inRange
} from '../src/validation/numberValidationUtils.js';

describe('isInteger()', () => {
  test('accepts a positive integer', () => {
    expect(isInteger(5)).toBe(true);
  });

  test('accepts zero', () => {
    expect(isInteger(0)).toBe(true);
  });

  test('accepts a negative integer', () => {
    expect(isInteger(-5)).toBe(true);
  });

  test('rejects a decimal number', () => {
    expect(isInteger(2.5)).toBe(false);
  });

  test('rejects a numeric string', () => {
    expect(isInteger('5')).toBe(false);
  });

  test('rejects NaN', () => {
    expect(isInteger(NaN)).toBe(false);
  });
});

describe('inRange()', () => {
  test('accepts a value inside the range', () => {
    expect(inRange(5, 1, 100)).toBe(true);
  });

  test('accepts the lower boundary', () => {
    expect(inRange(1, 1, 100)).toBe(true);
  });

  test('accepts the upper boundary', () => {
    expect(inRange(100, 1, 100)).toBe(true);
  });

  test('rejects a value below the range', () => {
    expect(inRange(0, 1, 100)).toBe(false);
  });

  test('rejects a value above the range', () => {
    expect(inRange(101, 1, 100)).toBe(false);
  });

  test('rejects NaN', () => {
    expect(inRange(NaN, 1, 100)).toBe(false);
  });
});
