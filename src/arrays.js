/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function unique(arr) {
  return [...new Set(arr)];
}

/**
 * @param {number[]} arr
 * @param {number} size
 * @returns {number[][]}
 */
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * @param {any[]} arr
 * @returns {any[]}
 */
function flatten(arr) {
  return arr.reduce((/** @type {any[]} */ acc, /** @type {any} */ val) => acc.concat(Array.isArray(val) ? flatten(val) : val), []);
}

/**
 * @param {number[]} arr
 * @returns {number}
 */
function sum(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

/**
 * @param {number[]} arr
 * @returns {number}
 */
function average(arr) {
  if (arr.length === 0) {
    throw new Error('Cannot compute average of empty array');
  }
  return sum(arr) / arr.length;
}

const ArrayUtils = { unique, chunk, flatten, sum, average };

module.exports = { ArrayUtils };
