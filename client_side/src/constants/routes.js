import { slugify } from '@/utils/slugify';

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  CATEGORY: '/category/:slug',
  PRODUCT_DETAIL: '/product/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_CONFIRMATION: '/order-confirmation',
  ACCOUNT: '/account',
};

/**
 * Build a listing URL for a category/department and optional search query.
 * @param {string} [categoryName]
 * @param {string} [query]
 * @returns {string}
 */
export function getCategoryPath(categoryName = 'All categories', query = '') {
  const basePath =
    !categoryName || categoryName === 'All categories'
      ? ROUTES.PRODUCTS
      : `/category/${slugify(categoryName)}`;
  if (!query) return basePath;
  return `${basePath}?q=${encodeURIComponent(query)}`;
}

/**
 * Build a product detail route path.
 * @param {number | string} id
 * @returns {string}
 */
export function getProductPath(id) {
  return `/product/${id}`;
}
