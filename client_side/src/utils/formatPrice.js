/**
 * Format a numeric value as a USD price string.
 * @param {number} amount
 * @returns {string}
 */
export function money(amount) {
  return `$${Number(amount).toFixed(2)}`;
}
