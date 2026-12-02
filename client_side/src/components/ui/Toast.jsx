import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useUI } from '@/hooks/useUI';
import Icon from './Icon';

export default function Toast() {
  const { toast, clearToast, closeDrawer } = useUI();
  const navigate = useNavigate();

  if (!toast) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 z-[70] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-5 rounded-xl border border-green-200 bg-white px-4 py-3 text-sm shadow-xl md:bottom-6"
    >
      <Icon name="check" className="text-green-700" />
      {toast}
      <button
        type="button"
        onClick={() => {
          closeDrawer();
          navigate(ROUTES.CART);
        }}
        className="min-h-11 font-semibold text-green-800"
      >
        View cart
      </button>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={clearToast}
        className="min-h-11"
      >
        <Icon name="close" />
      </button>
    </div>
  );
}
