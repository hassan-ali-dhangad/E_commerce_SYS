import { useEffect, useRef, useState } from 'react';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import { getCategoryPath, ROUTES } from '@/constants/routes';
import {
  departmentAdditionalLinks,
  departmentIcons,
  departments,
  findDepartmentForCategory,
} from '@/data/categories';
import { products } from '@/data/products';
import { useUI } from '@/hooks/useUI';
import { cn } from '@/utils/cn';
import { resolveCategoryFromSlug } from '@/utils/slugify';

const ROW_CLASS =
  'flex h-12 w-full cursor-pointer items-center gap-3 border-l-[3px] border-transparent px-4 text-left font-body! text-sm text-gray-800 transition-colors hover:border-green-700 hover:bg-[#F0FDF4] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-green-700';

const shortName = (name) =>
  name === 'Beauty & Personal Care'
    ? 'Beauty & Care'
    : name === 'Cleaning & Household'
      ? 'Household'
      : name;

export default function DepartmentsSidebar() {
  const {
    drawer,
    closeDrawer,
    headerHeight: top,
    desktop,
    sidebarCollapsed: collapsed,
    expandSidebar,
    openDrawer,
    setAccountTab,
  } = useUI();

  const navigate = useNavigate();
  const location = useLocation();

  const open = drawer === 'categories';
  const [mounted, setMounted] = useState(open);
  const [leaving, setLeaving] = useState(false);
  const [section, setSection] = useState('');
  const panelRef = useRef(null);
  const actionsRef = useRef({ closeDrawer });
  actionsRef.current = { closeDrawer };

  // Derive active category from current route
  let active = '';
  const categoryMatch = matchPath(ROUTES.CATEGORY, location.pathname);
  const productMatch = matchPath(ROUTES.PRODUCT_DETAIL, location.pathname);
  if (location.pathname === ROUTES.PRODUCTS) {
    active = 'All categories';
  } else if (categoryMatch) {
    active = resolveCategoryFromSlug(categoryMatch.params.slug, departments);
  } else if (productMatch) {
    const product = products.find((p) => String(p.id) === productMatch.params.id);
    active = product?.category || '';
  }

  const rail = desktop && collapsed;
  const currentDepartment = findDepartmentForCategory(active);

  useEffect(() => {
    if (currentDepartment) {
      setSection(currentDepartment.name);
    }
  }, [currentDepartment?.name]);

  useEffect(() => {
    if (open || desktop) {
      setMounted(true);
      setLeaving(false);
      return undefined;
    }
    setLeaving(true);
    const timer = setTimeout(() => setMounted(false), 250);
    return () => clearTimeout(timer);
  }, [open, desktop]);

  useEffect(() => {
    if (desktop || !open || !mounted) return undefined;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() =>
      panelRef.current?.querySelector('button')?.focus(),
    );

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        actionsRef.current.closeDrawer();
      }
      if (event.key === 'Tab') {
        const buttons = Array.from(
          panelRef.current?.querySelectorAll('button:not([disabled])') || [],
        ).filter((el) => !el.closest('[inert]'));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', handleKey);
      previous?.focus?.();
    };
  }, [open, mounted, desktop]);

  if (!desktop && !mounted) return null;

  const handleBrowse = (categoryName, keyword) => {
    closeDrawer();
    navigate(getCategoryPath(categoryName, keyword));
  };

  const handleHelp = (destination) => {
    if (destination === 'support') {
      openDrawer('support');
    } else {
      closeDrawer();
      setAccountTab(destination === 'orders' ? 'Orders' : 'Profile');
      navigate(ROUTES.ACCOUNT);
    }
  };

  return (
    <div
      className={cn(
        desktop
          ? 'pointer-events-none fixed inset-y-0 left-0 z-30'
          : 'fixed inset-x-0 bottom-0 z-50 transition-opacity duration-250',
        !desktop && leaving ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
      style={{ top }}
    >
      {!desktop && (
        <div
          className="absolute inset-0 bg-black/45"
          onClick={closeDrawer}
          aria-hidden="true"
        />
      )}
      <aside
        ref={panelRef}
        id="departments-sidebar"
        role={desktop ? 'complementary' : 'dialog'}
        aria-modal={desktop ? undefined : true}
        aria-label="Shop by department"
        className={cn(
          'pointer-events-auto flex h-full flex-col overflow-hidden border-r border-[#E5E7EB] bg-white shadow-[2px_0_8px_rgba(0,0,0,0.025)] transition-[width,transform] duration-250',
          desktop
            ? rail
              ? 'w-[72px]'
              : 'w-[260px]'
            : cn(
                'absolute inset-y-0 left-0 w-[85vw] max-w-80 motion-safe:animate-[department-enter_250ms_ease-out]',
                leaving ? '-translate-x-full' : 'translate-x-0',
              ),
        )}
      >
        <div
          className={cn(
            'flex h-16 shrink-0 items-center border-b border-gray-100',
            rail ? 'justify-center' : 'justify-between px-5',
          )}
        >
          {rail ? (
            <Icon name="menu" className="text-green-800" />
          ) : (
            <h2 className="whitespace-nowrap font-heading text-base font-bold text-green-950">
              Shop by department
            </h2>
          )}
          {!desktop && (
            <button
              type="button"
              aria-label="Close departments"
              onClick={closeDrawer}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 hover:bg-green-50"
            >
              <Icon name="close" />
            </button>
          )}
        </div>

        <nav
          aria-label="Departments"
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pb-4 [scrollbar-width:thin] [scrollbar-color:#bbd4c2_#f7faf7] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-green-200"
        >
          {departments.map((dept, index) => {
            const expanded = section === dept.name && !rail;
            const selected = currentDepartment?.name === dept.name;
            const links =
              departmentAdditionalLinks[dept.name] ||
              dept.subs
                .filter((sub) => sub !== dept.name && sub !== 'All deals')
                .map((sub) => [sub, sub]);

            return (
              <div key={dept.name}>
                <button
                  type="button"
                  title={rail ? shortName(dept.name) : undefined}
                  aria-label={shortName(dept.name)}
                  aria-expanded={dept.name === 'Deals' ? undefined : expanded}
                  aria-controls={dept.name === 'Deals' ? undefined : `sidebar-group-${index}`}
                  aria-current={selected ? 'location' : undefined}
                  onClick={() => {
                    if (dept.name === 'Deals') {
                      handleBrowse('Deals');
                      return;
                    }
                    if (rail) {
                      expandSidebar();
                      setSection(dept.name);
                    } else {
                      setSection(expanded ? '' : dept.name);
                    }
                  }}
                  className={cn(
                    ROW_CLASS,
                    rail && 'justify-center px-0',
                    (selected || expanded) && 'border-l-green-700! bg-[#F0FDF4]',
                    dept.name === 'Deals' && 'text-orange-800!',
                  )}
                >
                  <Icon
                    name={departmentIcons[index]}
                    className={dept.name === 'Deals' ? 'text-orange-700' : 'text-green-800'}
                  />
                  {!rail && (
                    <>
                      <span className="min-w-0 flex-1 whitespace-nowrap">
                        {shortName(dept.name)}
                      </span>
                      {dept.name === 'Deals' ? (
                        <Badge variant="hot" className="px-1.5 py-0.5 font-semibold">
                          Hot
                        </Badge>
                      ) : (
                        <Icon
                          name="chevron"
                          className={cn(
                            'h-4 w-4 text-gray-600 transition-transform duration-200',
                            expanded && 'rotate-180',
                          )}
                        />
                      )}
                    </>
                  )}
                </button>

                {dept.name !== 'Deals' && (
                  <div
                    id={`sidebar-group-${index}`}
                    inert={!expanded}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-200',
                      expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="border-b border-gray-100 bg-[#fbfdfb] py-1">
                        <button
                          type="button"
                          className="min-h-11 w-full px-5 pl-12 text-left font-body! text-sm font-semibold text-green-800 hover:bg-[#F0FDF4]"
                          onClick={() => handleBrowse(dept.name)}
                        >
                          All {shortName(dept.name)}
                        </button>
                        {links.map(([label, category, keyword]) => (
                          <button
                            key={label}
                            type="button"
                            aria-current={active === category && !keyword ? 'page' : undefined}
                            className={cn(
                              'min-h-11 w-full px-5 pl-12 text-left font-body! text-sm leading-5 text-gray-600 hover:bg-[#F0FDF4] hover:text-green-900',
                              active === category && !keyword && 'font-semibold text-green-800!',
                            )}
                            onClick={() => handleBrowse(category, keyword)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="mt-4 border-t border-gray-200 pt-4">
            {!rail && (
              <h3 className="mb-2 px-5 font-heading text-sm font-bold text-green-950">
                Help &amp; Settings
              </h3>
            )}
            {[
              ['Your account', 'account', 'user'],
              ['Your orders', 'orders', 'cart'],
              ['Customer service', 'support', 'headphones'],
            ].map(([label, destination, icon]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                title={rail ? label : undefined}
                className={cn(ROW_CLASS, rail && 'justify-center px-0')}
                onClick={() => handleHelp(destination)}
              >
                <Icon name={icon} className="text-gray-600" />
                {!rail && label}
              </button>
            ))}
          </div>
        </nav>
      </aside>
    </div>
  );
}
