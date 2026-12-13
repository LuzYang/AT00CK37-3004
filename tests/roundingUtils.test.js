
import { roundTo } from '../src/math/roundingUtils.js';

describe('roundTo()', () => {
  test('rounds down to two decimal places', () => {
    expect(roundTo(12.344, 2)).toBeCloseTo(12.34);
  });

  test('rounds up to two decimal places', () => {
    expect(roundTo(12.346, 2)).toBeCloseTo(12.35);
  });

  test('rounds to an integer', () => {
    expect(roundTo(12.6, 0)).toBe(13);
  });

  test('rounds a negative number', () => {
    expect(roundTo(-12.346, 2)).toBeCloseTo(-12.35);
  });

  test('rounds zero', () => {
    expect(roundTo(0, 2)).toBe(0);
  });

  test('handles monetary rounding boundary', () => {
    expect(roundTo(1.005, 2)).toBeCloseTo(1.01, 5);
  });
});
