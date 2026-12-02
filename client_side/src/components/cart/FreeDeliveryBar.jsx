import { useCart } from '@/hooks/useCart';
import { money } from '@/utils/formatPrice';

export default function FreeDeliveryBar() {
  const { hasFreeDelivery, remainingForFreeDelivery } = useCart();

  return (
    <p className="rounded-lg bg-green-50 p-3 text-green-800">
      {hasFreeDelivery
        ? 'You unlocked FREE delivery!'
        : `Add ${money(remainingForFreeDelivery)} more for FREE delivery`}
    </p>
  );
}
