import { useNavigate } from 'react-router-dom';
import Image from '@/components/ui/Image';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { getProductPath } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { money } from '@/utils/formatPrice';
import { photo } from '@/utils/productHelpers';

export default function CartItem({ product, quantity }) {
  const { updateQuantity, removeItem } = useCart();
  const { closeDrawer } = useUI();
  const navigate = useNavigate();

  const handleViewProduct = () => {
    closeDrawer();
    navigate(getProductPath(product.id));
  };

  return (
    <div className="flex gap-4 border-b border-gray-200 py-5">
      <Image
        lazy
        src={photo(product.image, 200)}
        alt={product.name}
        className="h-24 w-24 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <button
          type="button"
          className="text-left text-sm font-semibold"
          onClick={handleViewProduct}
        >
          {product.name}
        </button>
        <p className="my-1 text-xs text-green-800">In stock · {product.unit}</p>
        <div className="w-32">
          <QuantityStepper
            productName={product.name}
            quantity={quantity}
            onDecrement={() => updateQuantity(product.id, -1)}
            onIncrement={() => updateQuantity(product.id, 1)}
          />
        </div>
        <div className="mt-2 flex gap-4 text-sm text-green-800">
          <button type="button" onClick={() => removeItem(product.id)}>
            Delete
          </button>
        </div>
      </div>
      <strong className="text-sm">{money(product.price * quantity)}</strong>
    </div>
  );
}
