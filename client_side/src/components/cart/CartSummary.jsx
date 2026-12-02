import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { money } from '@/utils/formatPrice';
import FreeDeliveryBar from './FreeDeliveryBar';
import PromoCodeInput from './PromoCodeInput';

export default function CartSummary({ showActions = false }) {
  const { count, subtotal, discount, discountAmount, hasFreeDelivery, total } = useCart();
  const { setCheckoutStep } = useUI();
  const navigate = useNavigate();

  return (
    <div className="h-fit rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-5 text-xl font-semibold">Order summary</h2>
      <div className="space-y-3 text-sm">
        <p className="flex justify-between">
          <span>Subtotal ({count} items)</span>
          <span>{money(subtotal)}</span>
        </p>
        <p className="flex justify-between">
          <span>Delivery</span>
          <span>{hasFreeDelivery ? 'FREE' : '$3.00'}</span>
        </p>
        {discount && (
          <p className="flex justify-between text-green-800">
            <span>Welcome discount</span>
            <span>−{money(discountAmount)}</span>
          </p>
        )}
        <p className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold">
          <span>Total</span>
          <span>{money(total)}</span>
        </p>
        <FreeDeliveryBar />
      </div>
      {showActions && (
        <>
          <PromoCodeInput />
          <Button
            className="w-full bg-[#FFA41C]"
            onClick={() => {
              setCheckoutStep(0);
              navigate(ROUTES.CHECKOUT);
            }}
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
