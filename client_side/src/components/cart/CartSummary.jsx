import { useNavigate } from 'react-router-dom';
import FreeDeliveryBar from '@/components/cart/FreeDeliveryBar';
import PromoCodeInput from '@/components/cart/PromoCodeInput';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Order summary panel shown on Cart and Checkout pages.
 * @param {{ showCheckoutControls?: boolean }} props
 */
export default function CartSummary({ showCheckoutControls = false }) {
  const navigate = useNavigate();
  const {
    count,
    subtotal,
    discountApplied,
    discountAmount,
    hasFreeDelivery,
    total,
  } = useCart();
  const { setCheckoutStep } = useUI();

  const handleProceedToCheckout = () => {
    setCheckoutStep(0);
    navigate(ROUTES.CHECKOUT);
  };

  return (
    <div className="h-fit rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 text-xl font-semibold">Order summary</h2>
      <div className="space-y-3 text-sm">
        <p className="flex justify-between">
          <span>Subtotal ({count} items)</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        <p className="flex justify-between">
          <span>Delivery</span>
          <span>{hasFreeDelivery ? 'FREE' : '$3.00'}</span>
        </p>
        {discountApplied && (
          <p className="flex justify-between text-green-800">
            <span>Welcome discount</span>
            <span>−{formatPrice(discountAmount)}</span>
          </p>
        )}
        <p className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </p>
        <FreeDeliveryBar />
      </div>

      {showCheckoutControls && (
        <>
          <PromoCodeInput />
          <Button
            variant="amber"
            className="w-full"
            onClick={handleProceedToCheckout}
          >
            Proceed to checkout
          </Button>
        </>
      )}

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-600">
        <Icon name="shield" className="h-4 w-4" /> Safe &amp; secure checkout
      </p>
    </div>
  );
}
