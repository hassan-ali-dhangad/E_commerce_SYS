import { useNavigate } from 'react-router-dom';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import ProductCarousel from '@/components/product/ProductCarousel';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';

export default function CartPage() {
  const { cartItems, count } = useCart();
  const navigate = useNavigate();

  return (
    <>
      <h1 className="mb-6 font-heading text-3xl font-semibold">
        Shopping cart{' '}
        <span className="text-lg font-normal text-gray-600">({count} items)</span>
      </h1>

      {count ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
          <div className="rounded-xl bg-white px-5">
            {cartItems.map(({ product, quantity }) => (
              <CartItem key={product.id} product={product} quantity={quantity} />
            ))}
          </div>
          <CartSummary showActions />
        </div>
      ) : (
        <div className="rounded-xl bg-white p-16 text-center">
          <Icon name="cart" className="mx-auto mb-5 h-16 w-16 text-green-800" />
          <h2 className="text-2xl font-semibold">
            Your basket is waiting for something fresh
          </h2>
          <p className="my-4 text-sm text-gray-600">
            Fill it with your everyday favorites.
          </p>
          <Button
            className="bg-[#FFD814]"
            onClick={() => navigate(ROUTES.PRODUCTS)}
          >
            Start shopping
          </Button>
        </div>
      )}

      <ProductCarousel title="Recommended for you" />
    </>
  );
}
