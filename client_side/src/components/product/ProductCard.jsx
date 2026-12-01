import { useNavigate } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import PriceTag from '@/components/ui/PriceTag';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { getProductRoute } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Product card displaying thumbnail, tag, title, unit, price, and add-to-cart control.
 * @param {{ product: import('@/data/products').Product }} props
 */
export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { cart, updateQuantity } = useCart();
  const { showToast, closeDrawer, setMegaMenuOpen } = useUI();

  const handleOpenProduct = () => {
    closeDrawer();
    setMegaMenuOpen('');
    navigate(getProductRoute(product.id));
  };

  const handleAdd = () => {
    updateQuantity(product.id, 1);
    showToast('Added to cart');
  };

  return (
    <article className="group relative min-w-0 cursor-pointer rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md lg:p-4">
      <button
        type="button"
        className="block w-full cursor-pointer"
        onClick={handleOpenProduct}
      >
        <ImageWithFallback
          src={getImageUrl(product.image)}
          alt={product.name}
          lazy
          className="mb-3 h-36 w-full rounded-lg object-cover transition-transform duration-200 group-hover:scale-[1.02] lg:h-40"
        />
      </button>
      <Badge>{product.tag}</Badge>
      <button
        type="button"
        onClick={handleOpenProduct}
        className="mt-2 block min-h-11 text-left font-body! text-sm font-semibold leading-5 hover:text-green-700"
      >
        {product.name}
      </button>
      <p className="mt-1 text-sm text-gray-600">{product.unit}</p>
      <div className="mt-3">
        <PriceTag amount={product.price} />
      </div>
      <p className="mb-3 mt-1 text-xs text-green-800">
        In stock · Free delivery $30+
      </p>
      {cart[product.id] ? (
        <QuantityStepper product={product} />
      ) : (
        <Button
          variant="yellow"
          className="flex w-full items-center justify-center gap-2 rounded-full"
          onClick={handleAdd}
        >
          <span className="text-lg leading-none">+</span> Add to cart
        </Button>
      )}
    </article>
  );
}
