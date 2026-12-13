
import { sum } from '../src/math/statisticsUtils.js';

describe('sum()', () => {
  test('sums multiple positive numbers', () => {
    expect(sum([10, 20, 30])).toBe(60);
  });

  test('sums a single value', () => {
    expect(sum([10])).toBe(10);
  });

  test('sums positive and negative numbers', () => {
    expect(sum([10, -5, 3])).toBe(8);
  });

  test('sums decimal prices', () => {
    expect(sum([0.1, 0.2])).toBeCloseTo(0.3);
  });

  test('returns zero for an empty shopping cart', () => {
    expect(sum([])).toBe(0);
  });
});
