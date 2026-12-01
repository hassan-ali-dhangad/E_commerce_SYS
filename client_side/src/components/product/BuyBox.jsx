import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Sticky purchase box on the Product Detail page.
 * @param {{ product: import('@/data/products').Product }} props
 */
export default function BuyBox({ product }) {
  const navigate = useNavigate();
  const { cart, updateQuantity } = useCart();
  const { location, setCheckoutStep, showToast } = useUI();

  const handleAdd = () => {
    updateQuantity(product.id, 1);
    showToast('Added to cart');
  };

  const handleBuyNow = () => {
    if (!cart[product.id]) {
      updateQuantity(product.id, 1);
      showToast('Added to cart');
    }
    setCheckoutStep(0);
    navigate(ROUTES.CHECKOUT);
  };

  return (
    <div className="h-fit rounded-xl border border-gray-200 p-5 lg:sticky lg:top-44">
      <strong className="text-2xl">{formatPrice(product.price)}</strong>
      <p className="mt-4 text-sm leading-6">
        Delivery to <strong>{location}</strong>
        <br />
        Today, 4:00 – 6:00 PM
      </p>
      <p className="my-4 text-sm font-semibold text-green-800">In stock</p>

      {cart[product.id] ? (
        <QuantityStepper product={product} />
      ) : (
        <Button
          variant="yellow"
          className="w-full rounded-full"
          onClick={handleAdd}
        >
          Add to cart
        </Button>
      )}

      <Button
        variant="amber"
        className="mt-3 w-full rounded-full"
        onClick={handleBuyNow}
      >
        Buy now
      </Button>

      <p className="mt-5 flex items-center gap-2 text-xs text-gray-600">
        <Icon name="shield" /> Secure transaction
      </p>
      <p className="mt-3 text-xs text-gray-600">
        Sold and delivered by Madino Supermarket
      </p>
    </div>
  );
}
