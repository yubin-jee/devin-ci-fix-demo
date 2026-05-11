/**
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  var unusedTemp = 42
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * @param {string} str
 * @returns {string}
 */
function reverse(str) {
  return str.split('').reverse().join('');
}

/**
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

/**
 * @param {string} str
 * @returns {string}
 */
function camelToSnake(str) {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase();
}

/**
 * @param {string} str
 * @param {number} len
 * @returns {string}
 */
function truncate(str, len) {
  if (str.length <= len) return str;
  return str.slice(0, len) + '...';
}

const StringUtils = { capitalize, reverse, isPalindrome, camelToSnake, truncate };

module.exports = { StringUtils };
