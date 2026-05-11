const { ArrayUtils } = require('../src/arrays');

describe('ArrayUtils', () => {
  describe('unique', () => {
    test('removes duplicates', () => {
      expect(ArrayUtils.unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });
    test('handles empty array', () => {
      expect(ArrayUtils.unique([])).toEqual([]);
    });
  });

  describe('chunk', () => {
    test('splits array into chunks', () => {
      expect(ArrayUtils.chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });
    test('handles chunk size larger than array', () => {
      expect(ArrayUtils.chunk([1, 2], 5)).toEqual([[1, 2]]);
    });
  });

  describe('flatten', () => {
    test('flattens nested arrays', () => {
      expect(ArrayUtils.flatten([[1, 2], [3, [4, 5]]])).toEqual([1, 2, 3, 4, 5]);
    });
    test('handles flat array', () => {
      expect(ArrayUtils.flatten([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('sum', () => {
    test('sums numbers', () => {
      expect(ArrayUtils.sum([1, 2, 3, 4])).toBe(10);
    });
    test('handles empty array', () => {
      expect(ArrayUtils.sum([])).toBe(0);
    });
  });

  describe('average', () => {
    test('computes average', () => {
      expect(ArrayUtils.average([2, 4, 6])).toBe(4);
    });
    test('throws on empty array', () => {
      expect(() => ArrayUtils.average([])).toThrow('Cannot compute average of empty array');
    });
  });
});
