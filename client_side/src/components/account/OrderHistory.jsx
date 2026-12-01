import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Account order history panel displaying the latest demo order or an empty state CTA.
 */
export default function OrderHistory() {
  const navigate = useNavigate();
  const { orderNumber } = useCart();
  const { deliverySlot, resetFilters } = useUI();

  return (
    <div className="rounded-xl bg-white p-7">
      <h2 className="text-xl font-semibold">Order history</h2>
      <p className="my-4 text-sm text-gray-600">
        {orderNumber
          ? `Demo order ${orderNumber} · Confirmed · ${deliverySlot}`
          : 'No orders yet. Your next fresh start is just a shop away.'}
      </p>
      <Button
        variant="softYellow"
        onClick={() => {
          resetFilters();
          navigate(ROUTES.PRODUCTS);
        }}
      >
        Shop favorites &amp; buy again
      </Button>
    </div>
  );
}
