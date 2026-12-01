import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/ui/Button';
import { ITEMS_PER_PAGE } from '@/constants/config';

/**
 * Responsive product grid with empty state and pagination controls.
 * @param {{
 *   products: import('@/data/products').Product[],
 *   page: number,
 *   onPageChange: (nextPage: number) => void,
 *   onClearAll: () => void
 * }} props
 */
export default function ProductGrid({
  products,
  page,
  onPageChange,
  onClearAll,
}) {
  if (!products.length) {
    return (
      <div className="rounded-xl bg-white p-10 text-center">
        <h2 className="text-xl font-semibold">
          More fresh finds are coming soon
        </h2>
        <p className="my-4 text-sm text-gray-600">
          Try another category or clear your filters.
        </p>
        <Button variant="softYellow" onClick={onClearAll}>
          Shop all products
        </Button>
      </div>
    );
  }

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const pagedProducts = products.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {pagedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length > ITEMS_PER_PAGE && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isCurrent = page === pageNumber;
            return (
              <Button
                key={pageNumber}
                aria-label={`Page ${pageNumber}`}
                aria-current={isCurrent ? 'page' : undefined}
                variant={isCurrent ? 'secondary' : 'plain'}
                className={isCurrent ? '' : 'bg-white'}
                onClick={() => {
                  onPageChange(pageNumber);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
              >
                {pageNumber}
              </Button>
            );
          })}
        </div>
      )}
    </>
  );
}
