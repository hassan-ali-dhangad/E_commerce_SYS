import { departments } from '@/data/categories';

/**
 * Convert a department or category label into a URL-friendly slug.
 * @param {string} value
 * @returns {string}
 */
export function toSlug(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Resolve a URL slug back to its canonical department or subcategory name.
 * @param {string} slug
 * @returns {string|null}
 */
export function resolveCategoryFromSlug(slug) {
  if (!slug) return 'All categories';
  const normalized = toSlug(decodeURIComponent(slug));

  if (normalized === 'all-categories' || normalized === 'all') {
    return 'All categories';
  }
  if (normalized === 'deals' || normalized === 'all-deals') {
    return 'Deals';
  }

  for (const dept of departments) {
    if (toSlug(dept.name) === normalized) {
      return dept.name;
    }
    for (const sub of dept.subs) {
      if (toSlug(sub) === normalized) {
        return sub;
      }
    }
  }

  return null;
}
