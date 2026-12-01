/**
 * Format a numeric dollar value as $X.XX.
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

/**
 * Build an Unsplash image URL or return a local public path unchanged.
 * @param {string} idOrPath
 * @param {number} [width=500]
 * @returns {string}
 */
export function getImageUrl(idOrPath, width = 500) {
  if (!idOrPath) return '';
  if (idOrPath.startsWith('/') || idOrPath.startsWith('http')) {
    return idOrPath;
  }
  return `https://images.unsplash.com/${idOrPath}?auto=format&fit=crop&w=${width}&q=85`;
}
