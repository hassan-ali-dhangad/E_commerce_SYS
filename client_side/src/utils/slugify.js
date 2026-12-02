/**
 * Convert a category or department name into a clean URL slug.
 * @param {string} value
 * @returns {string}
 */
export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Find the matching category or department name for a URL slug.
 * @param {string | undefined} slug
 * @param {Array<{ name: string, subs: string[] }>} departments
 * @returns {string}
 */
export function resolveCategoryFromSlug(slug, departments) {
  if (!slug || slug === 'all' || slug === 'all-categories') {
    return 'All categories';
  }
  const allNames = [
    ...departments.map((d) => d.name),
    ...departments.flatMap((d) => d.subs),
  ];
  const match = allNames.find((name) => slugify(name) === slug);
  if (match === 'All deals') return 'Deals';
  return match || 'All categories';
}
