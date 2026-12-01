import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useUI } from '@/hooks/useUI';

/**
 * Fallback 404 page for unknown routes or missing items.
 */
export default function NotFoundPage() {
  const navigate = useNavigate();
  const { resetFilters } = useUI();

  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-white p-10 text-center lg:p-14">
      <Icon name="basket" className="mx-auto mb-5 h-16 w-16 text-green-800" />
      <h1 className="font-heading text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sm text-gray-600">
        We couldn’t find the aisle you’re looking for. Explore our fresh
        groceries and everyday favorites instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
          Back to home
        </Button>
        <Button
          variant="softYellow"
          onClick={() => {
            resetFilters();
            navigate(ROUTES.PRODUCTS);
          }}
        >
          Shop all products
        </Button>
      </div>
    </section>
  );
}
