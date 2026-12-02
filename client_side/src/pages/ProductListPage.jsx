import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ListingProductCard from '@/components/product/ListingProductCard';
import ProductFilters, {
  createEmptyFilters,
  FILTER_CONTROL_CLASS,
} from '@/components/product/ProductFilters';
import ProductQuickView from '@/components/product/ProductQuickView';
import Icon from '@/components/ui/Icon';
import Skeleton from '@/components/ui/Skeleton';
import { getCategoryPath, getProductPath } from '@/constants/routes';
import { departments, findDepartmentForCategory } from '@/data/categories';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/utils/cn';
import { ratingFor, saleFor, sizesFor } from '@/utils/productHelpers';
import { resolveCategoryFromSlug } from '@/utils/slugify';

export default function ProductListPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { cart, updateQuantity } = useCart();
  const { isSaved, toggleSaved } = useWishlist();

  const category = resolveCategoryFromSlug(slug, departments);
  const query = searchParams.get('q') || '';
  const department = findDepartmentForCategory(category);

  const [filters, setFilters] = useState(createEmptyFilters);
  const [draft, setDraft] = useState(createEmptyFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sort, setSort] = useState('Featured');
  const [list, setList] = useState(false);
  const [limit, setLimit] = useState(12);
  const [loading, setLoading] = useState(true);
  const [quickProduct, setQuickProduct] = useState(null);
  const [quickSize, setQuickSize] = useState('');

  useEffect(() => {
    setFilters(createEmptyFilters());
    setLimit(12);
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, [category, query]);

  useEffect(() => {
    setLimit(12);
  }, [filters, sort]);

  const source = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === 'All categories' ||
            category === 'Deals' ||
            p.category === category ||
            p.department === category) &&
          (!query || p.name.toLowerCase().includes(query.toLowerCase())),
      ),
    [category, query],
  );

  const result = useMemo(
    () =>
      source
        .filter(
          (p) =>
            Object.entries(filters.facets).every(
              ([field, value]) =>
                !value ||
                (field === 'Size'
                  ? sizesFor(p).includes(value)
                  : (p.attributes?.[field] || p.brand || 'Madino Select') === value),
            ) &&
            (!filters.price || p.price <= Number(filters.price)) &&
            (!filters.rating || ratingFor(p) >= Number(filters.rating)) &&
            (!filters.sale || saleFor(p)),
        )
        .sort((a, b) =>
          sort === 'Price: low to high'
            ? a.price - b.price
            : sort === 'Price: high to low'
              ? b.price - a.price
              : sort === 'Top rated'
                ? ratingFor(b) - ratingFor(a)
                : a.id - b.id,
        ),
    [source, filters, sort],
  );

  const handleNavigateCategory = (nextCategory) => {
    navigate(getCategoryPath(nextCategory));
  };

  return (
    <section className="@container min-w-0">
      <ProductFilters
        category={category}
        query={query}
        department={department}
        source={source}
        resultCount={result.length}
        filters={filters}
        setFilters={setFilters}
        draft={draft}
        setDraft={setDraft}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        sort={sort}
        setSort={setSort}
        list={list}
        setList={setList}
        onNavigateCategory={handleNavigateCategory}
      />

      <div
        className={cn(
          'grid items-stretch gap-3 md:gap-5',
          list ? 'grid-cols-1' : 'grid-cols-2 @min-[640px]:grid-cols-3 @min-[1000px]:grid-cols-4',
        )}
      >
        {loading ? (
          <Skeleton count={8} />
        ) : (
          result.slice(0, limit).map((product) => (
            <ListingProductCard
              key={product.id}
              product={product}
              quantity={cart[product.id] || 0}
              onChangeQuantity={(delta) => updateQuantity(product.id, delta)}
              onView={() => navigate(getProductPath(product.id))}
              onQuickView={() => {
                setQuickProduct(product);
                setQuickSize(sizesFor(product)[0]);
              }}
              list={list}
              saved={isSaved(product.id)}
              onToggleSave={() => toggleSaved(product.id)}
            />
          ))
        )}
      </div>

      {!loading && !result.length && (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
          <Icon name="search" className="mx-auto mb-4 h-10 w-10 text-green-800" />
          <h2 className="text-2xl font-bold">No products found</h2>
          <p className="my-4 text-sm text-gray-600">
            Try removing a filter or explore another collection.
          </p>
          <button
            type="button"
            className={cn(FILTER_CONTROL_CLASS, 'bg-green-900! px-6 text-white!')}
            onClick={() => {
              setFilters(createEmptyFilters());
              if (query) handleNavigateCategory(category);
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && result.length > 0 && (
        <div className="mt-8 text-center">
          <p className="mb-4 text-sm text-gray-600">
            Showing {Math.min(limit, result.length)} of {result.length} products
          </p>
          {limit < result.length && (
            <button
              type="button"
              className={cn(FILTER_CONTROL_CLASS, 'min-w-48 border-green-800 text-green-900')}
              onClick={() => setLimit((n) => n + 12)}
            >
              Load more products
            </button>
          )}
        </div>
      )}

      <ProductQuickView
        product={quickProduct}
        size={quickSize}
        onChangeSize={setQuickSize}
        cartQuantity={quickProduct ? cart[quickProduct.id] || 0 : 0}
        onAddToCart={() => quickProduct && updateQuantity(quickProduct.id, 1)}
        onViewDetails={() => {
          if (!quickProduct) return;
          const id = quickProduct.id;
          setQuickProduct(null);
          navigate(getProductPath(id));
        }}
        onClose={() => setQuickProduct(null)}
      />
    </section>
  );
}
