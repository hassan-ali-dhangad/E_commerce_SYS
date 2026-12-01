import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useUI } from '@/hooks/useUI';

/**
 * Floating status toast notification with a View Cart shortcut.
 */
export default function Toast() {
  const navigate = useNavigate();
  const { toast, dismissToast, closeDrawer, setMegaMenuOpen } = useUI();

  if (!toast) return null;

  const handleViewCart = () => {
    dismissToast();
    closeDrawer();
    setMegaMenuOpen('');
    navigate(ROUTES.CART);
  };

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 z-[70] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-5 rounded-xl border border-green-200 bg-white px-4 py-3 text-sm shadow-xl md:bottom-6"
    >
      <Icon name="check" className="text-green-700" />
      {toast}
      <button
        type="button"
        onClick={handleViewCart}
        className="min-h-11 font-semibold text-green-800"
      >
        View cart
      </button>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={dismissToast}
        className="min-h-11"
      >
        <Icon name="close" />
      </button>
    </div>
  );
}
