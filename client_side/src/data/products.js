import { departments, groceryCategories } from '@/data/categories';
import { formatPrice } from '@/utils/formatPrice';

/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {string} unit
 * @property {string} image
 * @property {string} tag
 * @property {string} [department]
 * @property {string} [brand]
 * @property {Record<string, string>} [attributes]
 * @property {string[]} [details]
 */

export const groceryProducts = [
  { id: 1, name: 'Fresh Cavendish Bananas', category: 'Fruits & Vegetables', price: 1.99, unit: '1 kg', image: 'photo-1571771894821-ce9b6c11b08e', tag: 'Best seller' },
  { id: 2, name: 'Fresh Red Tomatoes', category: 'Fruits & Vegetables', price: 2.49, unit: '1 kg', image: 'photo-1546094096-0df4bcaaa337', tag: 'Fresh' },
  { id: 3, name: 'Farm Fresh Brown Eggs', category: 'Dairy & Eggs', price: 3.99, unit: 'Pack of 12', image: 'photo-1518569656558-1f25e69d93d7', tag: 'Farm fresh' },
  { id: 4, name: 'Premium Basmati Rice', category: 'Rice & Grains', price: 8.49, unit: '5 kg', image: 'photo-1586201375761-83865001e31c', tag: 'Great value' },
  { id: 5, name: 'Fresh Hass Avocados', category: 'Fruits & Vegetables', price: 3.49, unit: 'Pack of 2', image: 'photo-1523049673857-eb18f1d7b578', tag: 'Organic' },
  { id: 6, name: 'Fresh Whole Milk', category: 'Dairy & Eggs', price: 2.79, unit: '1 litre', image: 'photo-1563636619-e9143da7973b', tag: 'Fresh' },
  { id: 7, name: 'Artisan Sourdough Bread', category: 'Bakery', price: 3.99, unit: '500 g', image: 'photo-1509440159596-0249088772ff', tag: 'Baked today' },
  { id: 8, name: 'Sweet Valencia Oranges', category: 'Fruits & Vegetables', price: 2.99, unit: '1 kg', image: 'photo-1547514701-42782101795e', tag: 'Organic' },
];

// Four product families per subcategory, each offered in three distinct editions.
const families = {
  'Fruits & Vegetables': 'Sweet Strawberries|Fresh Broccoli|Red Apples|Garden Carrots',
  'Meat & Fish': 'Chicken Breast|Atlantic Salmon Fillet|Lean Beef Mince|Lamb Chops',
  'Dairy & Eggs': 'Natural Greek Yogurt|Salted Butter|Cheddar Cheese|Free Range Eggs',
  Bakery: 'Butter Croissants|Wholemeal Loaf|Soft Dinner Rolls|Sesame Bagels',
  'Rice & Grains': 'Basmati Rice|Rolled Oats|Red Lentils|White Quinoa',
  Beverages: 'Orange Juice|Arabica Coffee|Green Tea|Sparkling Water',
  Snacks: 'Roasted Almonds|Sea Salt Crisps|Dark Chocolate|Oat Cookies',
  Men: 'Cotton Oxford Shirt|Straight Leg Chinos|Essential Crew Tee|Linen Resort Shirt',
  Women: 'Linen Midi Dress|Relaxed Cotton Blouse|Wide Leg Trousers|Knitted Cardigan',
  Kids: 'Cotton Play Set|Denim Dungarees|Striped T-Shirt|Zip Up Hoodie',
  Shoes: 'Everyday Sneakers|Leather Loafers|Running Trainers|Strappy Sandals',
  'Abayas & Hijabs': 'Classic Open Abaya|Jersey Hijab|Pleated Chiffon Hijab|Embroidered Abaya',
  Accessories: 'Canvas Tote Bag|Leather Crossbody|Woven Belt|Classic Sunglasses',
  Phones: 'Galaxy A55 Smartphone|Pixel 8a Smartphone|iPhone 15 Smartphone|Redmi Note 13 Smartphone',
  Laptops: 'IdeaPad Slim Laptop|Inspiron 15 Laptop|VivoBook Laptop|Aspire 5 Laptop',
  TVs: 'Crystal UHD Smart TV|QLED 4K Smart TV|LED Full HD TV|OLED Smart TV',
  Headphones: 'Wireless Over Ear Headphones|Noise Cancelling Earbuds|Studio Headphones|Sport Wireless Earbuds',
  'Smart Watches': 'Fitness Smart Watch|GPS Sport Watch|Classic Smart Watch|Active Health Watch',
  Cameras: 'Mirrorless Camera|Compact Digital Camera|Action Camera|Instant Film Camera',
  'Chargers & Cables': 'USB-C Fast Charger|Braided USB-C Cable|Wireless Charging Stand|Travel Power Adapter',
  Sofas: 'Oslo Two Seat Sofa|Luna Corner Sofa|Milo Loveseat|Cloud Three Seat Sofa',
  Beds: 'Nordic Platform Bed|Siena Upholstered Bed|Oak Storage Bed|Classic Panel Bed',
  Tables: 'Round Dining Table|Nesting Coffee Tables|Oak Side Table|Extendable Dining Table',
  Chairs: 'Curved Dining Chair|Boucle Accent Chair|Upholstered Armchair|Woven Lounge Chair',
  Wardrobes: 'Sliding Door Wardrobe|Two Door Wardrobe|Open Clothes Wardrobe|Mirrored Wardrobe',
  'Office Furniture': 'Ergonomic Desk Chair|Standing Desk|Compact Writing Desk|Office Storage Cabinet',
  Cookware: 'Nonstick Frying Pan|Stainless Steel Stockpot|Cast Iron Casserole|Ceramic Saucepan',
  Appliances: 'Digital Air Fryer|Glass Electric Kettle|Countertop Blender|Two Slice Toaster',
  Bedding: 'Cotton Duvet Set|Linen Pillowcase Pair|Quilted Bedspread|Fitted Cotton Sheet',
  Decor: 'Ceramic Table Vase|Woven Storage Basket|Framed Wall Print|Linen Table Lamp',
  'Beauty & Personal Care': 'Hydrating Face Cream|Gentle Facial Cleanser|Nourishing Body Lotion|Daily Mineral Sunscreen',
  Toys: 'Wooden Building Blocks|Soft Teddy Bear|Creative Puzzle Set|Magnetic Construction Set',
  'Baby Products': 'Soft Cotton Baby Blanket|Gentle Baby Wash|Silicone Feeding Set|Organic Cotton Bib Set',
  'Cleaning & Household': 'Laundry Liquid|Multi Surface Cleaner|Dishwashing Liquid|Microfiber Cloth Set',
  'Sports & Outdoors': 'Non Slip Yoga Mat|Insulated Water Bottle|Resistance Band Set|Lightweight Camping Chair',
};

const productImages = {
  Clothes: ['photo-1598033129183-c4f50c736f10', 'photo-1434389677669-e08b4cac3105', 'photo-1542272604-787c3835535d', 'photo-1549298916-b41d501d3772'],
  Electronics: ['photo-1511707171634-5f897ff02aa9', 'photo-1496181133206-80ce9b88a853', 'photo-1546435770-a3e426bf472b', 'photo-1593359677879-a4bb92f829d1'],
  Furniture: ['photo-1555041469-a586c61ea9bc', 'photo-1505693416388-ac5ce068fe85', 'photo-1533090161767-e6ffed986c88', 'photo-1598300042247-d088f8ab3a91'],
  'Home & Kitchen': ['photo-1556911220-bff31c812dba', 'photo-1584990347449-a18f47fc3080', 'photo-1631049307264-da0ec9d70304', 'photo-1578749556568-bc2c40e68b61'],
};

const subImages = {
  Cameras: 'photo-1516035069371-29a1b244cc32',
  'Smart Watches': 'photo-1523275335684-37898b6baf30',
  'Chargers & Cables': 'photo-1600490722773-35753aea6332',
  Accessories: 'photo-1553062407-98eeb64c6a62',
  'Abayas & Hijabs': 'photo-1585487000160-6ebcfceb0d03',
  Cookware: 'photo-1556911220-bff31c812dba',
  Bedding: 'photo-1631049307264-da0ec9d70304',
  Decor: 'photo-1578749556568-bc2c40e68b61',
  'Office Furniture': 'photo-1592078615290-033ee584e267',
  Toys: 'photo-1558877385-81a1c48ab7b1',
};

const catalog = departments
  .filter((d) => d.name !== 'Deals')
  .flatMap((d, di) =>
    d.subs.flatMap((sub, si) =>
      (families[sub] || families['Cleaning & Household'])
        .split('|')
        .flatMap((name, ni) =>
          [0, 1, 2].map((v) => {
            const fashion = d.name === 'Clothes';
            const tech = d.name === 'Electronics';
            const furniture = d.name === 'Furniture';
            const grocery = d.name === 'Groceries';
            const editions = fashion
              ? ['Sand', 'Black', 'Sage']
              : tech
                ? ['Essential', 'Plus', 'Pro']
                : furniture
                  ? ['Natural Oak', 'Walnut', 'Ivory']
                  : grocery
                    ? ['Classic', 'Organic', 'Family Pack']
                    : ['Classic', 'Premium', 'Value Set'];
            const base = tech
              ? [249, 549, 329, 49, 79, 299, 12][si]
              : furniture
                ? [399, 349, 119, 89, 259, 139][si]
                : fashion
                  ? [24, 32, 18, 39][ni]
                  : grocery
                    ? [2.49, 4.99, 3.29, 5.49][ni]
                    : 14.99 + ni * 9;
            const price = Number((base * (1 + v * 0.3)).toFixed(2));
            const brand = (fashion
              ? ['Madino Studio', 'Everyday Co.', 'Linen House']
              : tech
                ? sub === 'Phones'
                  ? ['Samsung', 'Google', 'Apple', 'Xiaomi']
                  : sub === 'Laptops'
                    ? ['Lenovo', 'Dell', 'ASUS', 'Acer']
                    : ['Madino Tech', 'Soundcore', 'Everyday Tech']
                : furniture
                  ? ['Nordic Living', 'Casa', 'Oak & Co.']
                  : ['Madino Select', 'Nature’s Best', 'Everyday'])[
              tech && (sub === 'Phones' || sub === 'Laptops') ? ni : v
            ];
            const unit = grocery
              ? ['500 g', '1 kg', '2 kg'][v]
              : tech
                ? ['Standard edition', 'Enhanced edition', 'Premium edition'][v]
                : fashion
                  ? 'Sizes XS – XXL'
                  : furniture
                    ? 'Assembly included'
                    : '1 pack';
            const attributes = fashion
              ? { Brand: brand, Size: ['S', 'M', 'L'][v], Color: editions[v] }
              : tech
                ? {
                    Brand: brand,
                    RAM: ['8 GB', '16 GB', '32 GB'][v],
                    Storage: ['128 GB', '256 GB', '512 GB'][v],
                  }
                : furniture
                  ? { Material: ['Solid oak', 'Walnut wood', 'Upholstered fabric'][v] }
                  : { Brand: brand };

            const specificImage =
              subImages[sub] ||
              (tech
                ? productImages.Electronics[
                    si === 0 ? 0 : si === 1 ? 1 : si === 2 ? 3 : 2
                  ]
                : furniture
                  ? productImages.Furniture[Math.min(si, 3)]
                  : fashion
                    ? productImages.Clothes[sub === 'Shoes' ? 3 : ni % 3]
                    : grocery
                      ? groceryCategories.find((c) => c[0] === sub)?.[2] ||
                        groceryProducts[ni].image
                      : d.image);

            const details = fashion
              ? [
                  'Soft, breathable fabric with a comfortable fit',
                  `Color: ${editions[v]}`,
                  'Available sizes: XS, S, M, L, XL, XXL',
                  'Machine wash cold; easy 14-day returns',
                ]
              : tech
                ? [
                    `Edition: ${editions[v]}`,
                    ...(sub === 'Phones' || sub === 'Laptops'
                      ? [`Memory: ${attributes.RAM} · Storage: ${attributes.Storage}`]
                      : sub === 'TVs'
                        ? [
                            `${[43, 50, 55][v]}-inch display · Smart streaming apps`,
                            'HDMI and Wi-Fi connectivity',
                          ]
                        : sub === 'Headphones'
                          ? [
                              'Bluetooth 5.3 · USB-C charging',
                              'Up to 30 hours battery life',
                            ]
                          : sub === 'Smart Watches'
                            ? [
                                'Heart rate and activity tracking',
                                'Water resistant · iOS and Android compatible',
                              ]
                            : sub === 'Cameras'
                              ? [
                                  '24 MP sensor · Full HD video',
                                  'Rechargeable battery and strap included',
                                ]
                              : [
                                  'USB-C compatible · overcharge protection',
                                  '12-month cable replacement cover',
                                ]),
                    '12-month manufacturer warranty',
                    'Quality tested and securely packaged',
                  ]
                : furniture
                  ? [
                      `Material: ${attributes.Material}`,
                      `Dimensions: ${
                        si === 0
                          ? '210 × 90 × 85'
                          : si === 1
                            ? '200 × 160 × 95'
                            : '120 × 60 × 75'
                      } cm`,
                      'Professional assembly included',
                      '1-year structural warranty',
                    ]
                  : grocery
                    ? [
                        `Pack weight: ${unit}`,
                        `${formatPrice(price)} per ${unit}`,
                        'Quality checked before delivery',
                        'Check packaging for allergens and storage instructions',
                      ]
                    : [
                        `Edition: ${editions[v]}`,
                        'Carefully sourced, quality materials',
                        'Easy 14-day returns',
                        'See packaging for care instructions',
                      ];

            return {
              id: 100 + di * 1000 + si * 20 + ni * 3 + v,
              name: `${name} — ${editions[v]}`,
              category: sub,
              department: d.name,
              price,
              unit,
              image: specificImage,
              tag:
                v === 1 && grocery
                  ? 'Organic'
                  : ['Best seller', 'New arrival', 'Great value'][v],
              brand,
              attributes,
              details,
            };
          }),
        ),
    ),
  );

/** @type {Product[]} */
export const products = [
  ...groceryProducts.map((p) => ({ ...p, department: 'Groceries' })),
  ...catalog,
];

/**
 * Find a product by its numeric or string ID.
 * @param {number|string} id
 * @returns {Product|undefined}
 */
export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}

/**
 * Filter products by department/category name.
 * @param {string} category
 * @returns {Product[]}
 */
export function getProductsByCategory(category) {
  return products.filter(
    (p) =>
      category === 'All categories' ||
      category === 'Deals' ||
      p.category === category ||
      p.department === category,
  );
}

/**
 * Build a curated row of products for carousels.
 * @param {{ group?: string, title: string, purchasedIds?: number[] }} options
 * @returns {Product[]}
 */
export function getCollectionRow({ group, title, purchasedIds = [] }) {
  const collection = group
    ? departments.find((d) => d.name === group)
    : undefined;
  const mixed = collection
    ? [0, 3, 6].flatMap((offset) =>
        collection.subs
          .map((sub) => products.filter((p) => p.category === sub)[offset])
          .filter(Boolean),
      )
    : [0, 1].flatMap((offset) =>
        departments
          .filter((d) => d.name !== 'Deals')
          .map((d) => products.filter((p) => p.department === d.name)[offset * 3])
          .filter(Boolean),
      );

  if (title === 'Buy it again' && purchasedIds.length) {
    return products.filter((p) => purchasedIds.includes(p.id));
  }
  return mixed;
}
