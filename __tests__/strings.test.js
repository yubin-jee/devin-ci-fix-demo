const { StringUtils } = require('../src/strings');

describe('StringUtils', () => {
  describe('capitalize', () => {
    test('capitalizes first letter', () => {
      expect(StringUtils.capitalize('hello')).toBe('Hello');
    });
    test('handles empty string', () => {
      expect(StringUtils.capitalize('')).toBe('');
    });
    test('handles single character', () => {
      expect(StringUtils.capitalize('a')).toBe('A');
    });
  });

  describe('reverse', () => {
    test('reverses a string', () => {
      expect(StringUtils.reverse('hello')).toBe('olleh');
    });
    test('handles empty string', () => {
      expect(StringUtils.reverse('')).toBe('');
    });
  });

  describe('isPalindrome', () => {
    test('detects palindrome', () => {
      expect(StringUtils.isPalindrome('racecar')).toBe(true);
    });
    test('detects non-palindrome', () => {
      expect(StringUtils.isPalindrome('hello')).toBe(false);
    });
    test('ignores case and spaces', () => {
      expect(StringUtils.isPalindrome('A man a plan a canal Panama')).toBe(true);
    });
  });

  describe('camelToSnake', () => {
    test('converts camelCase to snake_case', () => {
      expect(StringUtils.camelToSnake('helloWorld')).toBe('hello_world');
    });
    test('handles no uppercase', () => {
      expect(StringUtils.camelToSnake('hello')).toBe('hello');
    });
  });

  describe('truncate', () => {
    test('truncates long strings', () => {
      expect(StringUtils.truncate('hello world', 5)).toBe('hello...');
    });
    test('does not truncate short strings', () => {
      expect(StringUtils.truncate('hi', 5)).toBe('hi');
    });
  });
});
