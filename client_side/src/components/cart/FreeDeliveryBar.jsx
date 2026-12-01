import { FREE_DELIVERY_THRESHOLD } from '@/constants/config';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Displays free-delivery qualification message based on current cart subtotal.
 */
export default function FreeDeliveryBar() {
  const { subtotal, hasFreeDelivery, freeDeliveryRemaining } = useCart();

  return (
    <p className="rounded-lg bg-green-50 p-3 text-green-800">
      {hasFreeDelivery || subtotal >= FREE_DELIVERY_THRESHOLD
        ? 'You unlocked FREE delivery!'
        : `Add ${formatPrice(freeDeliveryRemaining)} more for FREE delivery`}
    </p>
  );
}
