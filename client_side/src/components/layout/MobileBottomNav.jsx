import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

const NAV_ITEMS = [
  { icon: 'home', label: 'Home', path: ROUTES.HOME },
  { icon: 'menu', label: 'Categories', drawer: 'categories' },
  { icon: 'cart', label: 'Cart', path: ROUTES.CART },
  { icon: 'user', label: 'Account', path: ROUTES.ACCOUNT },
];

/**
 * Fixed mobile bottom navigation bar shown below the md breakpoint.
 */
export default function MobileBottomNav() {
  const navigate = useNavigate();
  const { count } = useCart();
  const { openDrawer, closeDrawer, setMegaMenuOpen } = useUI();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => {
            if (item.drawer) {
              openDrawer(item.drawer);
            } else {
              closeDrawer();
              setMegaMenuOpen('');
              navigate(item.path);
            }
          }}
          className="flex min-h-16 min-w-16 flex-col items-center justify-center gap-1 text-xs text-green-900"
        >
          <Icon name={item.icon} />
          {item.label}
          {item.label === 'Cart' && count > 0 ? ` (${count})` : ''}
        </button>
      ))}
    </nav>
  );
}
