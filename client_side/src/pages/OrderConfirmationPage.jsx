import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ORDER_STATUS_STEPS } from '@/constants/config';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Post-checkout confirmation page displaying the generated demo order number and status timeline.
 */
export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const { orderNumber } = useCart();
  const { deliverySlot } = useUI();

  return (
    <section className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-center lg:p-14">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-800">
        <Icon name="check" className="h-10 w-10" />
      </span>
      <h1 className="mt-6 font-heading text-3xl font-semibold">
        Thank you! Your fresh picks are all set.
      </h1>
      <p className="mt-4 text-gray-600">
        Demo order <strong>{orderNumber}</strong> · {deliverySlot}
      </p>
      <p className="mt-2 text-sm text-gray-600">
        Saved on this device only. No real order or payment was processed.
      </p>

      <div className="my-8 grid grid-cols-4">
        {ORDER_STATUS_STEPS.map((status, index) => (
          <div
            key={status}
            className={`border-t-4 py-4 text-xs ${
              index === 0
                ? 'border-green-700 text-green-800'
                : 'border-gray-200 text-gray-600'
            }`}
          >
            {status}
          </div>
        ))}
      </div>

      <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
        Continue shopping
      </Button>
    </section>
  );
}
