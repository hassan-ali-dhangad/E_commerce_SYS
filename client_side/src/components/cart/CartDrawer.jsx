import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Modal from '@/components/ui/Modal';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { money } from '@/utils/formatPrice';
import CartItem from './CartItem';

export default function CartDrawer() {
  const { cartItems, count, subtotal } = useCart();
  const { closeDrawer, setCheckoutStep } = useUI();
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    closeDrawer();
    navigate(path);
  };

  return (
    <Modal title={`Your basket (${count})`} titleId="drawer-title" onClose={closeDrawer}>
      {count ? (
        <>
          <div className="flex-1">
            {cartItems.map(({ product, quantity }) => (
              <CartItem key={product.id} product={product} quantity={quantity} />
            ))}
          </div>
          <div className="mt-6 border-t border-gray-200 pt-5">
            <p className="mb-5 flex justify-between font-semibold">
              <span>Subtotal ({count} items)</span>
              <span>{money(subtotal)}</span>
            </p>
            <Button
              className="w-full bg-yellow-300"
              onClick={() => handleNavigate(ROUTES.CART)}
            >
              View cart
            </Button>
            <Button
              className="mt-3 w-full bg-[#FFA41C]"
              onClick={() => {
                setCheckoutStep(0);
                handleNavigate(ROUTES.CHECKOUT);
              }}
            >
              Checkout
            </Button>
          </div>
        </>
      ) : (
        <div className="py-16 text-center">
          <Icon name="basket" className="mx-auto h-16 w-16 text-green-800" />
          <h3 className="my-5 text-xl font-semibold">Good things start with an empty basket</h3>
          <Button
            className="bg-yellow-300"
            onClick={() => handleNavigate(ROUTES.PRODUCTS)}
          >
            Start shopping
          </Button>
        </div>
      )}
    </Modal>
  );
}
