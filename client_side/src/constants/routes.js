import { toSlug } from '@/utils/slugify';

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
 * Build a category listing route path from a category or department name.
 * @param {string} categoryName
 * @returns {string}
 */
export function getCategoryRoute(categoryName) {
  if (!categoryName || categoryName === 'All categories') {
    return ROUTES.PRODUCTS;
  }
  return `/category/${toSlug(categoryName)}`;
}

/**
 * Build a product detail route path from a product ID.
 * @param {number|string} id
 * @returns {string}
 */
export function getProductRoute(id) {
  return `/product/${id}`;
}
