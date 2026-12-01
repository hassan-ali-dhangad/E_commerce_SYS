import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BuyBox from '@/components/product/BuyBox';
import ProductCarousel from '@/components/product/ProductCarousel';
import ProductGallery from '@/components/product/ProductGallery';
import { getCategoryRoute, ROUTES } from '@/constants/routes';
import { getProductById } from '@/data/products';
import { useUI } from '@/hooks/useUI';
import NotFoundPage from '@/pages/NotFoundPage';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Product detail page displaying gallery, specifications, variant selectors, buy box, and related carousels.
 */
export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resetFilters } = useUI();

  const [option, setOption] = useState('');
  const [color, setColor] = useState('');

  useEffect(() => {
    setOption('');
    setColor('');
  }, [id]);

  const product = getProductById(id);

  if (!product) {
    return <NotFoundPage />;
  }

  const variantFields =
    product.department === 'Clothes'
      ? [
          { label: 'Size', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
          { label: 'Color', values: ['Sand', 'Black', 'Sage'] },
        ]
      : [
          {
            label: product.department === 'Groceries' ? 'Pack size' : 'Edition',
            values: [product.unit],
          },
        ];

  const bulletDetails = product.details || [
    'Carefully selected for exceptional quality',
    `Pack size: ${product.unit}`,
    'Freshness checked before delivery',
    'See packaging for storage and allergens',
  ];

  return (
    <>
      <p className="mb-5 text-sm text-gray-600">
        <button type="button" onClick={() => navigate(ROUTES.HOME)}>
          Home
        </button>{' '}
        /{' '}
        <button
          type="button"
          onClick={() => {
            resetFilters();
            navigate(getCategoryRoute(product.category));
          }}
        >
          {product.category}
        </button>{' '}
        / {product.name}
      </p>

      <div className="grid gap-7 rounded-xl bg-white p-5 lg:grid-cols-[1fr_1fr_300px] lg:p-7">
        <ProductGallery product={product} />

        <div>
          <span className="text-sm font-medium text-green-800">
            {product.tag}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-semibold">
            {product.name}
          </h1>
          <div className="mt-5 border-y border-gray-200 py-5">
            <span className="text-3xl font-bold">
              {formatPrice(product.price)}
            </span>
            <p className="mt-2 text-sm text-gray-600">
              {formatPrice(product.price)} / {product.unit}
            </p>
          </div>

          <h2 className="mt-5 font-semibold">
            {product.department === 'Groceries'
              ? 'Fresh goodness, every day'
              : 'Thoughtful details, trusted quality'}
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-3 text-sm leading-6 text-gray-600">
            {bulletDetails.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {variantFields.map((field, index) => (
              <label key={field.label} className="text-sm font-medium">
                {field.label}
                <select
                  aria-label={field.label}
                  value={
                    index === 0
                      ? option || field.values[0]
                      : color || field.values[0]
                  }
                  onChange={(e) =>
                    index === 0
                      ? setOption(e.target.value)
                      : setColor(e.target.value)
                  }
                  className="mt-2 block min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3"
                >
                  {field.values.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>

        <BuyBox product={product} />
      </div>

      <div className="mt-6 rounded-xl bg-white p-7">
        <h2 className="text-xl font-semibold">Product details &amp; care</h2>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          {product.name} is part of our {product.department || 'Groceries'}{' '}
          collection.{' '}
          {product.details?.join('. ') ||
            `Carefully selected, quality checked and delivered with care. Pack size: ${product.unit}. See packaging for nutrition and allergen information.`}
        </p>
      </div>

      <ProductCarousel title="Frequently bought together" />
      <ProductCarousel title="Customers also bought" />
    </>
  );
}
