/**
 * @typedef {Object} Department
 * @property {string} name
 * @property {string} image
 * @property {string} subtitle
 * @property {string[]} subs
 */

export const groceryCategories = [
  ['Fruits & Vegetables', 'Fresh from the farm', 'photo-1619566636858-adf3ef46400b', 'bg-[#f0f6e8]'],
  ['Meat & Fish', 'Quality you can trust', 'photo-1607623814075-e51df1bdc82f', 'bg-[#fcf0ed]'],
  ['Dairy & Eggs', 'Everyday goodness', 'photo-1486297678162-eb2a19b0a32d', 'bg-[#fff7e5]'],
  ['Bakery', 'Baked fresh, daily', 'photo-1509440159596-0249088772ff', 'bg-[#f8eee2]'],
  ['Rice & Grains', 'Pantry essentials', 'photo-1586201375761-83865001e31c', 'bg-[#f7f3e8]'],
  ['Beverages', 'Sip, refresh, repeat', 'photo-1600271886742-f049cd451bba', 'bg-[#edf5ed]'],
  ['Snacks', 'A little something tasty', 'photo-1598373182133-52452f7691ef', 'bg-[#fff0e5]'],
  ['Cleaning & Household', 'A happier, cleaner home', 'photo-1563453392212-326f5e854473', 'bg-[#edf4fa]'],
  ['Personal Care', 'Feel your everyday best', 'photo-1608571423902-eed4a5ad8108', 'bg-[#f7edf2]'],
  ['Baby Products', 'Little ones, big love', 'photo-1519689680058-324335c77eba', 'bg-[#edf3f9]'],
];

/** @type {Department[]} */
export const departments = [
  { name: 'Groceries', image: 'photo-1542838132-92c53300491e', subtitle: 'Freshness for every day', subs: ['Fruits & Vegetables', 'Meat & Fish', 'Dairy & Eggs', 'Bakery', 'Rice & Grains', 'Beverages', 'Snacks'] },
  { name: 'Clothes', image: 'photo-1445205170230-053b83016050', subtitle: 'Find your new favorites', subs: ['Men', 'Women', 'Kids', 'Shoes', 'Abayas & Hijabs', 'Accessories'] },
  { name: 'Electronics', image: 'photo-1498049794561-7780e7231661', subtitle: 'Upgrade your everyday', subs: ['Phones', 'Laptops', 'TVs', 'Headphones', 'Smart Watches', 'Cameras', 'Chargers & Cables'] },
  { name: 'Furniture', image: 'photo-1555041469-a586c61ea9bc', subtitle: 'Make yourself at home', subs: ['Sofas', 'Beds', 'Tables', 'Chairs', 'Wardrobes', 'Office Furniture'] },
  { name: 'Home & Kitchen', image: 'photo-1556911220-bff31c812dba', subtitle: 'Thoughtful living starts here', subs: ['Cookware', 'Appliances', 'Bedding', 'Decor'] },
  { name: 'Beauty & Personal Care', image: 'photo-1596462502278-27bfdc403348', subtitle: 'A little everyday self-care', subs: ['Beauty & Personal Care'] },
  { name: 'Baby & Kids', image: 'photo-1515488042361-ee00e0ddd4e4', subtitle: 'For their little world', subs: ['Toys', 'Baby Products'] },
  { name: 'Sports & Outdoors', image: 'photo-1517836357463-d25dfeac3438', subtitle: 'More movement, more life', subs: ['Sports & Outdoors'] },
  { name: 'Cleaning & Household', image: 'photo-1563453392212-326f5e854473', subtitle: 'A fresh start for your home', subs: ['Cleaning & Household'] },
  { name: 'Deals', image: 'photo-1607082348824-0a96f2a4b9da', subtitle: 'Great finds. Even better prices.', subs: ['All deals'] },
];

export const departmentIcons = [
  'basket',
  'shirt',
  'device',
  'chair',
  'home',
  'sparkles',
  'baby',
  'sports',
  'cleaning',
  'tag',
];

export const departmentAdditionalLinks = {
  'Beauty & Personal Care': [
    ['Skin care', 'Beauty & Personal Care', 'Face'],
    ['Cleansers', 'Beauty & Personal Care', 'Cleanser'],
    ['Body care', 'Beauty & Personal Care', 'Body'],
    ['Sun protection', 'Beauty & Personal Care', 'Sunscreen'],
  ],
  'Baby & Kids': [
    ['Toys', 'Toys'],
    ['Baby Products', 'Baby Products'],
    ['Blankets & bedding', 'Baby Products', 'Blanket'],
    ['Feeding essentials', 'Baby Products', 'Feeding'],
    ['Baby bath & care', 'Baby Products', 'Wash'],
  ],
  'Sports & Outdoors': [
    ['Yoga & fitness', 'Sports & Outdoors', 'Yoga'],
    ['Hydration', 'Sports & Outdoors', 'Bottle'],
    ['Strength training', 'Sports & Outdoors', 'Resistance'],
    ['Camping & outdoors', 'Sports & Outdoors', 'Camping'],
  ],
  'Cleaning & Household': [
    ['Laundry care', 'Cleaning & Household', 'Laundry'],
    ['Surface cleaners', 'Cleaning & Household', 'Surface'],
    ['Dishwashing', 'Cleaning & Household', 'Dishwashing'],
    ['Cleaning accessories', 'Cleaning & Household', 'Cloth'],
  ],
};

/**
 * Find the parent department matching a category or department name.
 * @param {string} category
 * @returns {Department | undefined}
 */
export function findDepartmentForCategory(category) {
  return departments.find((d) => d.name === category || d.subs.includes(category));
}
