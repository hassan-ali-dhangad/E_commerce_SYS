import { useNavigate } from 'react-router-dom';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import ProductCarousel from '@/components/product/ProductCarousel';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Shopping cart page showing cart items, summary, promo input, or empty basket state.
 */
export default function CartPage() {
  const navigate = useNavigate();
  const { cartProducts, count } = useCart();
  const { resetFilters } = useUI();

  return (
    <>
      <h1 className="mb-6 font-heading text-3xl font-semibold">
        Shopping cart{' '}
        <span className="text-lg font-normal text-gray-600">
          ({count} items)
        </span>
      </h1>

      {count > 0 ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
          <div className="rounded-xl bg-white px-5">
            {cartProducts.map((product) => (
              <CartItem key={product.id} product={product} />
            ))}
          </div>
          <CartSummary showCheckoutControls />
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
            variant="yellow"
            onClick={() => {
              resetFilters();
              navigate(ROUTES.PRODUCTS);
            }}
          >
            Start shopping
          </Button>
        </div>
      )}

      <ProductCarousel title="Recommended for you" />
    </>
  );
}
