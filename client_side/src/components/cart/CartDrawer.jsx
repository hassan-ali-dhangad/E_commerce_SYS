import { useNavigate } from 'react-router-dom';
import CartItem from '@/components/cart/CartItem';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Modal from '@/components/ui/Modal';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { formatPrice } from '@/utils/formatPrice';

/**
 * Slide-over mini cart drawer.
 */
export default function CartDrawer() {
  const navigate = useNavigate();
  const { cartProducts, count, subtotal } = useCart();
  const { drawer, closeDrawer, setCheckoutStep, resetFilters } = useUI();

  const navigateAndClose = (path) => {
    closeDrawer();
    navigate(path);
  };

  return (
    <Modal
      open={drawer === 'cart'}
      title={`Your basket (${count})`}
      side="right"
      onClose={closeDrawer}
    >
      {count > 0 ? (
        <>
          <div className="flex-1">
            {cartProducts.map((product) => (
              <CartItem key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-6 border-t border-gray-200 pt-5">
            <p className="mb-5 flex justify-between font-semibold">
              <span>Subtotal ({count} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </p>
            <Button
              variant="softYellow"
              className="w-full"
              onClick={() => navigateAndClose(ROUTES.CART)}
            >
              View cart
            </Button>
            <Button
              variant="amber"
              className="mt-3 w-full"
              onClick={() => {
                setCheckoutStep(0);
                navigateAndClose(ROUTES.CHECKOUT);
              }}
            >
              Checkout
            </Button>
          </div>
        </>
      ) : (
        <div className="py-16 text-center">
          <Icon name="basket" className="mx-auto h-16 w-16 text-green-800" />
          <h3 className="my-5 text-xl font-semibold">
            Good things start with an empty basket
          </h3>
          <Button
            variant="softYellow"
            onClick={() => {
              resetFilters();
              navigateAndClose(ROUTES.PRODUCTS);
            }}
          >
            Start shopping
          </Button>
        </div>
      )}
    </Modal>
  );
}
