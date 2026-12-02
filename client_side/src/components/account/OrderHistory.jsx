import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useUI } from '@/hooks/useUI';

export default function OrderHistory() {
  const { order, deliverySlot } = useUI();
  const navigate = useNavigate();

  return (
    <div className="rounded-xl bg-white p-7">
      <h2 className="text-xl font-semibold">Order history</h2>
      <p className="my-4 text-sm text-gray-600">
        {order
          ? `Demo order ${order} · Confirmed · ${deliverySlot}`
          : 'No orders yet. Your next fresh start is just a shop away.'}
      </p>
      <Button className="bg-yellow-300" onClick={() => navigate(ROUTES.PRODUCTS)}>
        Shop favorites &amp; buy again
      </Button>
    </div>
  );
}
