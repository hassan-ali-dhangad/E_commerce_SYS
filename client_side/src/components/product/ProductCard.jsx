import { useNavigate } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Image from '@/components/ui/Image';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { getProductPath } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { money } from '@/utils/formatPrice';
import { photo } from '@/utils/productHelpers';

export default function ProductCard({ product }) {
  const { cart, updateQuantity } = useCart();
  const navigate = useNavigate();
  const quantity = cart[product.id] || 0;

  const openProduct = () => navigate(getProductPath(product.id));

  return (
    <article className="group relative min-w-0 cursor-pointer rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md lg:p-4">
      <button type="button" className="block w-full cursor-pointer" onClick={openProduct}>
        <Image
          lazy
          src={photo(product.image)}
          alt={product.name}
          className="mb-3 h-36 w-full rounded-lg object-cover transition-transform duration-200 group-hover:scale-[1.02] lg:h-40"
        />
      </button>
      <Badge>{product.tag}</Badge>
      <button
        type="button"
        onClick={openProduct}
        className="mt-2 block min-h-11 text-left font-body! text-sm font-semibold leading-5 hover:text-green-700"
      >
        {product.name}
      </button>
      <p className="mt-1 text-sm text-gray-600">{product.unit}</p>
      <div className="mt-3">
        <strong className="font-body text-xl font-bold tracking-tight">
          {money(product.price)}
        </strong>
      </div>
      <p className="mb-3 mt-1 text-xs text-green-800">In stock · Free delivery $30+</p>
      {quantity ? (
        <QuantityStepper
          productName={product.name}
          quantity={quantity}
          onDecrement={() => updateQuantity(product.id, -1)}
          onIncrement={() => updateQuantity(product.id, 1)}
        />
      ) : (
        <Button
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD814] hover:bg-yellow-400"
          onClick={() => updateQuantity(product.id, 1)}
        >
          <Icon name="plus" className="hidden" />
          <span className="text-lg leading-none">+</span> Add to cart
        </Button>
      )}
    </article>
  );
}
