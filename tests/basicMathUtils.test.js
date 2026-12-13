
import { add, subtract, multiply } from '../src/math/basicMathUtils.js';

describe('add()', () => {
  test('adds two positive numbers', () => {
    expect(add(5, 3)).toBe(8);
  });

  test('adds two negative numbers', () => {
    expect(add(-5, -3)).toBe(-8);
  });

  test('adds zero', () => {
    expect(add(5, 0)).toBe(5);
  });

  test('adds positive and negative numbers', () => {
    expect(add(5, -3)).toBe(2);
  });

  test('adds decimal numbers', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtract()', () => {
  test('subtracts two positive numbers', () => {
    expect(subtract(10, 3)).toBe(7);
  });

  test('subtracts a larger number', () => {
    expect(subtract(3, 10)).toBe(-7);
  });

  test('subtracts zero', () => {
    expect(subtract(5, 0)).toBe(5);
  });

  test('subtracts a negative number', () => {
    expect(subtract(5, -3)).toBe(8);
  });

  test('subtracts decimal numbers', () => {
    expect(subtract(0.5, 0.2)).toBeCloseTo(0.3);
  });
});

describe('multiply()', () => {
  test('multiplies two positive numbers', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('multiplies by zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });

  test('multiplies by a negative number', () => {
    expect(multiply(5, -3)).toBe(-15);
  });

  test('multiplies two negative numbers', () => {
    expect(multiply(-5, -3)).toBe(15);
  });

  test('multiplies decimal numbers', () => {
    expect(multiply(2.5, 3)).toBeCloseTo(7.5);
  });
});
