import { useNavigate } from 'react-router-dom';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { getProductRoute } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { formatPrice, getImageUrl } from '@/utils/formatPrice';

/**
 * Single cart line item row with thumbnail, title, quantity stepper, and delete action.
 * @param {{ product: import('@/data/products').Product }} props
 */
export default function CartItem({ product }) {
  const navigate = useNavigate();
  const { cart, removeItem } = useCart();
  const { closeDrawer, setMegaMenuOpen } = useUI();

  const handleOpenProduct = () => {
    closeDrawer();
    setMegaMenuOpen('');
    navigate(getProductRoute(product.id));
  };

  return (
    <div className="flex gap-4 border-b border-gray-200 py-5">
      <ImageWithFallback
        src={getImageUrl(product.image, 200)}
        alt={product.name}
        lazy
        className="h-24 w-24 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <button
          type="button"
          className="text-left text-sm font-semibold"
          onClick={handleOpenProduct}
        >
          {product.name}
        </button>
        <p className="my-1 text-xs text-green-800">In stock · {product.unit}</p>
        <div className="w-32">
          <QuantityStepper product={product} />
        </div>
        <div className="mt-2 flex gap-4 text-sm text-green-800">
          <button type="button" onClick={() => removeItem(product.id)}>
            Delete
          </button>
        </div>
      </div>
      <strong className="text-sm">
        {formatPrice(product.price * (cart[product.id] || 0))}
      </strong>
    </div>
  );
}
