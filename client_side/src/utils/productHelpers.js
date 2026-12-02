/**
 * Resolve an Unsplash photo ID or full URL into a sized image URL.
 * @param {string} id
 * @param {number} [width=500]
 * @returns {string}
 */
export const photo = (id, width = 500) =>
  id.startsWith('http')
    ? id
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

/**
 * Available size or pack options for a product.
 * @param {import('@/data/products').Product} product
 * @returns {string[]}
 */
export const sizesFor = (product) =>
  product.category === 'Kids'
    ? ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y']
    : product.category === 'Shoes'
      ? ['36', '37', '38', '39', '40', '41', '42', '43', '44']
      : product.department === 'Clothes'
        ? ['XS', 'S', 'M', 'L', 'XL', 'XXL']
        : [product.unit];

export const ratingFor = (product) =>
  Number((4.3 + (product.id % 7) / 10).toFixed(1));

export const reviewsFor = (product) => 24 + (product.id % 170);

export const saleFor = (product) => product.tag === 'Great value';

export const oldPriceFor = (product) => Number((product.price / 0.8).toFixed(2));
