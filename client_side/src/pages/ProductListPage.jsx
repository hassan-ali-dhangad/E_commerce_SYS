import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductFilters from '@/components/product/ProductFilters';
import ProductGrid from '@/components/product/ProductGrid';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { SORT_OPTIONS } from '@/constants/config';
import { ROUTES } from '@/constants/routes';
import { getProductsByCategory } from '@/data/products';
import { useUI } from '@/hooks/useUI';

/**
 * Product catalog listing page with sidebar/drawer filters, sorting, and pagination.
 * @param {{ initialCategory?: string }} props
 */
export default function ProductListPage({
  initialCategory = 'All categories',
}) {
  const navigate = useNavigate();
  const {
    query,
    setQuery,
    sort,
    setSort,
    organicOnly,
    maxPrice,
    activeFilters,
    resetFilters,
    drawer,
    openDrawer,
    closeDrawer,
  } = useUI();

  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [initialCategory, query]);

  const departmentProducts = useMemo(
    () => getProductsByCategory(initialCategory),
    [initialCategory],
  );

  const filtered = useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    return departmentProducts
      .filter(
        (product) =>
          (!query || product.name.toLowerCase().includes(normalizedQuery)) &&
          (!organicOnly || product.tag === 'Organic') &&
          product.price <= maxPrice &&
          Object.entries(activeFilters).every(
            ([key, value]) => !value || product.attributes?.[key] === value,
          ),
      )
      .sort((a, b) => {
        if (sort === 'Price: low to high') return a.price - b.price;
        if (sort === 'Price: high to low') return b.price - a.price;
        return a.id - b.id;
      });
  }, [departmentProducts, query, organicOnly, maxPrice, activeFilters, sort]);

  const handleClearAll = () => {
    resetFilters();
    setPage(1);
    navigate(ROUTES.PRODUCTS);
  };

  const heading = query
    ? `Results for “${query}”`
    : initialCategory === 'All categories'
      ? 'Discover everything at Madino'
      : initialCategory;

  return (
    <>
      <p className="mb-5 text-sm text-gray-600">
        <button
          type="button"
          onClick={() => {
            setQuery('');
            navigate(ROUTES.HOME);
          }}
        >
          Home
        </button>{' '}
        / Shop / {initialCategory}
      </p>

      <div className="flex gap-6">
        <aside className="hidden w-56 shrink-0 rounded-xl bg-white p-5 lg:block">
          <ProductFilters
            category={initialCategory}
            onPageReset={() => setPage(1)}
          />
        </aside>

        <section className="min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-semibold">{heading}</h1>
              <p className="mt-2 text-sm text-gray-600">
                {filtered.length ? (page - 1) * 24 + 1 : 0}–
                {Math.min(page * 24, filtered.length)} of {filtered.length}{' '}
                products
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => openDrawer('filters')}
              >
                Filters
              </Button>
              <select
                aria-label="Sort products"
                className="min-h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <ProductGrid
            products={filtered}
            page={page}
            onPageChange={setPage}
            onClearAll={handleClearAll}
          />
        </section>
      </div>

      <Modal
        open={drawer === 'filters'}
        title="Refine your shop"
        side="left"
        onClose={closeDrawer}
      >
        <ProductFilters
          category={initialCategory}
          onPageReset={() => setPage(1)}
        />
        <Button
          variant="secondary"
          className="mt-6"
          onClick={closeDrawer}
        >
          Show {filtered.length} products
        </Button>
      </Modal>
    </>
  );
}
