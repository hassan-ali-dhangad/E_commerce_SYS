import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { DEFAULT_SEARCH_SUGGESTIONS } from '@/constants/config';
import { getCategoryPath, ROUTES } from '@/constants/routes';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useDebounce } from '@/hooks/useDebounce';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useUI } from '@/hooks/useUI';
import { cn } from '@/utils/cn';

export default function Header() {
  const { count } = useCart();
  const {
    headerRef,
    desktop,
    sidebarCollapsed,
    toggleSidebar,
    drawer,
    openDrawer,
    closeDrawer,
    setAccountTab,
    recentSearches,
    addRecentSearch,
  } = useUI();
  const navigate = useNavigate();
  const location = useLocation();
  const scrollY = useScrollPosition();
  const scrolled = scrollY > 30;

  const [query, setQuery] = useState('');
  const [suggest, setSuggest] = useState(false);
  const debouncedQuery = useDebounce(query, 120);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlQuery = params.get('q') || '';
    setQuery(urlQuery);
  }, [location.pathname, location.search]);

  const handleSearch = (text = query) => {
    setSuggest(false);
    closeDrawer();
    addRecentSearch(text);
    navigate(getCategoryPath('All categories', text));
  };

  const suggestionSource = debouncedQuery
    ? products
        .filter((p) => p.name.toLowerCase().includes(debouncedQuery.toLowerCase()))
        .map((p) => p.name)
    : [...new Set([...recentSearches, ...DEFAULT_SEARCH_SUGGESTIONS])];

  const hasMatches = debouncedQuery
    ? products.some((p) => p.name.toLowerCase().includes(debouncedQuery.toLowerCase()))
    : true;

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 bg-[#14532D] text-white transition-shadow',
        scrolled && 'shadow-lg',
      )}
    >
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-x-2 gap-y-3 px-4 py-3 md:gap-x-3 lg:px-7 lg:py-4">
        <button
          type="button"
          aria-label="Madino Supermarket home"
          onClick={() => {
            setQuery('');
            setSuggest(false);
            closeDrawer();
            navigate(ROUTES.HOME);
          }}
          className="flex min-h-12 shrink-0 items-center gap-2.5 rounded-lg pr-2 text-left focus-visible:outline-yellow-300!"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c7e9a5]/10 text-[#c7e9a5]">
            <Icon name="basket" className="h-8 w-8" />
          </span>
          <span>
            <strong className="block font-heading text-[30px] font-bold leading-8 tracking-tight">
              madino<span className="text-[#c7e9a5]">.</span>
            </strong>
            <span className="mt-0.5 block text-xs font-medium tracking-[.15em] text-green-100">
              SUPERMARKET
            </span>
          </span>
        </button>

        <button
          type="button"
          aria-label="All departments"
          aria-expanded={desktop ? !sidebarCollapsed : drawer === 'categories'}
          aria-controls="departments-sidebar"
          onClick={() => {
            setSuggest(false);
            if (desktop) {
              toggleSidebar();
            } else if (drawer === 'categories') {
              closeDrawer();
            } else {
              openDrawer('categories');
            }
          }}
          className="order-first flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 text-sm font-semibold hover:bg-white/15 focus-visible:outline-yellow-300! md:order-none md:h-12 md:w-auto md:px-3"
        >
          <Icon name="menu" />
          <span className="hidden whitespace-nowrap lg:inline">All departments</span>
        </button>

        <div className="relative order-last flex h-[52px] w-full min-w-0 rounded-xl bg-white text-gray-900 shadow-sm ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-[#FFD814] md:order-none md:flex-1">
          <input
            aria-label="Search all products"
            value={query}
            onFocus={() => setSuggest(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSuggest(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch();
              if (e.key === 'Escape') setSuggest(false);
            }}
            placeholder="Search for anything at Madino..."
            className="w-full min-w-0 rounded-l-xl bg-transparent px-4 text-sm text-gray-900 placeholder:text-gray-600 focus-visible:outline-none! focus-visible:ring-0"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                setSuggest(true);
              }}
              className="flex w-11 shrink-0 items-center justify-center text-gray-600 hover:text-gray-900"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            aria-label="Search products"
            onClick={() => handleSearch()}
            className="m-1 flex w-12 shrink-0 items-center justify-center rounded-lg bg-[#FFD814] text-green-950 hover:bg-yellow-400"
          >
            <Icon name="search" className="h-[22px] w-[22px]" />
          </button>

          {suggest && (
            <div className="absolute inset-x-0 top-[60px] z-[60] overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-900 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.2)]">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                  {debouncedQuery ? 'Matching products' : 'Discover your next favorite'}
                </span>
                <button
                  type="button"
                  aria-label="Close search suggestions"
                  className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100"
                  onClick={() => setSuggest(false)}
                >
                  <Icon name="close" className="h-4 w-4" />
                </button>
              </div>
              <div className="p-2">
                {suggestionSource.slice(0, 5).map((text) => (
                  <button
                    key={text}
                    type="button"
                    onClick={() => handleSearch(text)}
                    className="group flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-green-50"
                  >
                    <Icon name="search" className="h-4 w-4 text-gray-600" />
                    <span className="min-w-0 flex-1 truncate">{text}</span>
                    <Icon name="arrow" className="h-4 w-4 text-green-800" />
                  </button>
                ))}
                {debouncedQuery && !hasMatches && (
                  <p className="px-3 py-5 text-sm text-gray-600">
                    No suggestions yet. Press Enter to search the store.
                  </p>
                )}
              </div>
              <div className="border-t border-gray-100 bg-gray-50 px-5 py-3 text-xs text-gray-600">
                Groceries, fashion, home and everything in between.
              </div>
            </div>
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0 lg:gap-2">
          <button
            type="button"
            aria-label="Your account"
            onClick={() => {
              setSuggest(false);
              closeDrawer();
              navigate(ROUTES.ACCOUNT);
            }}
            className="hidden min-h-12 items-center gap-2 rounded-lg px-2 text-left hover:bg-white/10 focus-visible:outline-yellow-300! md:flex"
          >
            <Icon name="user" className="h-[22px] w-[22px]" />
            <span className="hidden lg:block">
              <span className="block text-xs leading-5 text-green-100">Welcome to Madino</span>
              <strong className="flex items-center gap-1 text-sm font-semibold">
                Your account
              </strong>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSuggest(false);
              closeDrawer();
              setAccountTab('Orders');
              navigate(ROUTES.ACCOUNT);
            }}
            className="hidden min-h-12 rounded-lg px-2 text-left hover:bg-white/10 focus-visible:outline-yellow-300! lg:block"
          >
            <span className="block text-xs leading-5 text-green-100">Track &amp; manage</span>
            <strong className="block text-sm font-semibold">Your orders</strong>
          </button>

          <span aria-hidden="true" className="mx-1 h-8 w-px bg-white/20" />

          <button
            type="button"
            aria-label={`Open cart, ${count} items`}
            onClick={() => {
              setSuggest(false);
              openDrawer('cart');
            }}
            className="flex min-h-12 items-center gap-3 rounded-lg pl-2 pr-1 hover:bg-white/10 focus-visible:outline-yellow-300! lg:pr-3"
          >
            <span className="relative">
              <Icon name="cart" className="h-7 w-7" />
              <span
                key={count}
                className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 animate-[pop_.18s_ease-out] items-center justify-center rounded-full border-2 border-[#14532D] bg-[#FFD814] px-1 text-xs font-bold leading-none text-green-950"
              >
                {count}
              </span>
            </span>
            <span className="hidden text-left lg:block">
              <span className="block text-xs leading-5 text-green-100">Your basket</span>
              <strong className="block text-sm font-semibold">Cart</strong>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
