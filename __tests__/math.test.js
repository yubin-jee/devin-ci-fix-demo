const { MathUtils } = require('../src/math');

describe('MathUtils', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(MathUtils.add(2, 3)).toBe(5);
    });
    test('adds negative numbers', () => {
      expect(MathUtils.add(-1, -2)).toBe(-3);
    });
    test('adds zero', () => {
      expect(MathUtils.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('subtracts two numbers', () => {
      expect(MathUtils.subtract(5, 3)).toBe(2);
    });
    test('returns negative when second is larger', () => {
      expect(MathUtils.subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    test('multiplies two numbers', () => {
      expect(MathUtils.multiply(3, 4)).toBe(12);
    });
    test('multiplies by zero', () => {
      expect(MathUtils.multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides two numbers', () => {
      expect(MathUtils.divide(10, 2)).toBe(5);
    });
    test('throws on division by zero', () => {
      expect(() => MathUtils.divide(1, 0)).toThrow('Division by zero');
    });
  });

  describe('factorial', () => {
    test('factorial of 0 is 1', () => {
      expect(MathUtils.factorial(0)).toBe(1);
    });
    test('factorial of 5 is 120', () => {
      expect(MathUtils.factorial(5)).toBe(120);
    });
    test('throws on negative input', () => {
      expect(() => MathUtils.factorial(-1)).toThrow('Factorial of negative number');
    });
  });

  describe('isPrime', () => {
    test('2 is prime', () => {
      expect(MathUtils.isPrime(2)).toBe(true);
    });
    test('4 is not prime', () => {
      expect(MathUtils.isPrime(4)).toBe(false);
    });
    test('17 is prime', () => {
      expect(MathUtils.isPrime(17)).toBe(true);
    });
    test('1 is not prime', () => {
      expect(MathUtils.isPrime(1)).toBe(false);
    });
  });
});
