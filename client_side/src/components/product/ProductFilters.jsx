import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { MAX_PRICE_LIMIT } from '@/constants/config';
import { getCategoryRoute } from '@/constants/routes';
import { departments } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { useUI } from '@/hooks/useUI';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Sidebar and drawer product filters (category, attribute facets, max price, organic toggle).
 * @param {{ category: string, onPageReset: () => void }} props
 */
export default function ProductFilters({ category, onPageReset }) {
  const navigate = useNavigate();
  const {
    organicOnly,
    setOrganicOnly,
    maxPrice,
    setMaxPrice,
    activeFilters,
    setActiveFilters,
    resetFilters,
    closeDrawer,
  } = useUI();

  const department = departments.find(
    (d) => d.name === category || d.subs.includes(category),
  );
  const departmentProducts = getProductsByCategory(category);
  const facetNames =
    department?.name === 'Clothes'
      ? ['Brand', 'Size', 'Color']
      : department?.name === 'Electronics'
        ? category === 'Phones' ||
          category === 'Laptops' ||
          category === 'Electronics'
          ? ['Brand', 'RAM', 'Storage']
          : ['Brand']
        : department?.name === 'Furniture'
          ? ['Material']
          : ['Brand'];

  const categoryOptions = [
    'All categories',
    ...(department
      ? [...new Set([department.name, ...department.subs])]
      : departments.map((d) => d.name)),
  ];

  const handleCategorySelect = (nextCategory) => {
    resetFilters();
    onPageReset();
    closeDrawer();
    navigate(getCategoryRoute(nextCategory));
  };

  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Filter by</h3>

      <div>
        <h4 className="mb-2 text-sm font-semibold">Category</h4>
        {categoryOptions.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => handleCategorySelect(c)}
            className={`block min-h-11 text-left text-sm ${
              category === c ? 'font-semibold text-green-800' : 'text-gray-600'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {facetNames.map((facet) => (
        <label key={facet} className="block text-sm font-semibold">
          {facet}
          <select
            value={activeFilters[facet] || ''}
            onChange={(e) => {
              setActiveFilters((prev) => ({ ...prev, [facet]: e.target.value }));
              onPageReset();
            }}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-300 bg-white px-2 font-body font-normal"
          >
            <option value="">All {facet.toLowerCase()}s</option>
            {[
              ...new Set(
                departmentProducts
                  .map((p) => p.attributes?.[facet])
                  .filter(Boolean),
              ),
            ].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      ))}

      <div>
        <h4 className="text-sm font-semibold">
          Price: up to {formatPrice(maxPrice)}
        </h4>
        <input
          aria-label="Maximum price"
          type="range"
          min="1"
          max={MAX_PRICE_LIMIT}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            onPageReset();
          }}
          className="mt-4 w-full accent-green-700"
        />
      </div>

      {(!department || department.name === 'Groceries') && (
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={organicOnly}
            onChange={(e) => {
              setOrganicOnly(e.target.checked);
              onPageReset();
            }}
            className="h-4 w-4 accent-green-700"
          />{' '}
          Organic products only
        </label>
      )}

      <Button
        variant="outline"
        onClick={() => {
          resetFilters();
          onPageReset();
        }}
      >
        Reset filters
      </Button>
    </div>
  );
}
