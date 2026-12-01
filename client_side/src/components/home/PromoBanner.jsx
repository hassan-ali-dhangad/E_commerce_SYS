import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { getCategoryRoute, ROUTES } from '@/constants/routes';
import { dualPromoCards } from '@/data/banners';
import { useUI } from '@/hooks/useUI';

/**
 * Promotional banner block supporting the free-delivery strip and dual collection cards.
 * @param {{ variant?: 'freeDelivery'|'dual' }} props
 */
export default function PromoBanner({ variant = 'freeDelivery' }) {
  const navigate = useNavigate();
  const { resetFilters } = useUI();

  if (variant === 'dual') {
    return (
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {dualPromoCards.map(({ title, text, category }) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              resetFilters();
              navigate(getCategoryRoute(category));
            }}
            className="rounded-2xl border border-green-200 bg-[#f3f0e6] p-7 text-left"
          >
            <h2 className="text-2xl font-bold text-green-950">{title}</h2>
            <p className="mt-2 text-sm text-gray-700">{text}</p>
            <span className="mt-4 inline-flex items-center gap-3 text-sm font-bold text-green-900">
              Shop the collection <Icon name="arrow" />
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#e0ebd6] px-7 py-6">
      <div>
        <h2 className="text-2xl font-bold text-green-950">
          Your favorites. Delivered free.
        </h2>
        <p className="mt-2 text-sm text-green-900">
          Enjoy FREE delivery on every order over $30.
        </p>
      </div>
      <Button
        variant="secondary"
        onClick={() => {
          resetFilters();
          navigate(ROUTES.PRODUCTS);
        }}
      >
        Start exploring →
      </Button>
    </div>
  );
}
