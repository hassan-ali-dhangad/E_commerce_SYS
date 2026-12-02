import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

const NAV_ITEMS = [
  ['home', 'Home', ROUTES.HOME],
  ['menu', 'Categories', null],
  ['cart', 'Cart', ROUTES.CART],
  ['user', 'Account', ROUTES.ACCOUNT],
];

export default function MobileBottomNav() {
  const { count } = useCart();
  const { openDrawer, closeDrawer } = useUI();
  const navigate = useNavigate();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      {NAV_ITEMS.map(([icon, label, path]) => (
        <button
          key={label}
          type="button"
          onClick={() => {
            if (label === 'Categories') {
              openDrawer('categories');
            } else {
              closeDrawer();
              navigate(path);
            }
          }}
          className="flex min-h-16 min-w-16 flex-col items-center justify-center gap-1 text-xs text-green-900"
        >
          <Icon name={icon} />
          {label}
          {label === 'Cart' && count > 0 ? ` (${count})` : ''}
        </button>
      ))}
    </nav>
  );
}
