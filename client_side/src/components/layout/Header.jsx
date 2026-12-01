import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import NavBar from '@/components/layout/NavBar';
import Icon from '@/components/ui/Icon';
import { SUGGESTED_SEARCHES } from '@/constants/config';
import { getCategoryRoute, ROUTES } from '@/constants/routes';
import { departments } from '@/data/categories';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useDebounce } from '@/hooks/useDebounce';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useUI } from '@/hooks/useUI';
import { resolveCategoryFromSlug } from '@/utils/slugify';

/**
 * Sticky storefront header with logo, location picker, search bar with suggestions, account, cart, and NavBar.
 */
export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { slug } = useParams();

  const { count } = useCart();
  const {
    megaMenuOpen,
    setMegaMenuOpen,
    openDrawer,
    closeDrawer,
    location,
    query,
    setQuery,
    recentSearches,
    recordSearch,
    resetFilters,
    setAccountTab,
  } = useUI();

  const scrolled = useScrollPosition(30);
  const [suggest, setSuggest] = useState(false);
  const [searchCategory, setSearchCategory] = useState('All categories');
  const debouncedQuery = useDebounce(query, 120);

  const isListingRoute =
    pathname === ROUTES.PRODUCTS || pathname.startsWith('/category/');

  useEffect(() => {
    if (pathname.startsWith('/category/') && slug) {
      const resolved = resolveCategoryFromSlug(slug);
      if (resolved) setSearchCategory(resolved);
    } else if (pathname === ROUTES.PRODUCTS) {
      setSearchCategory('All categories');
    }
  }, [pathname, slug]);

  const activeDepartment = isListingRoute
    ? departments.find(
        (d) => d.name === searchCategory || d.subs.includes(searchCategory),
      )?.name
    : undefined;

  const suggestionItems = (
    debouncedQuery
      ? products
          .filter((p) =>
            p.name.toLowerCase().includes(debouncedQuery.toLowerCase()),
          )
          .map((p) => p.name)
      : [...new Set([...recentSearches, ...SUGGESTED_SEARCHES])]
  ).slice(0, 5);

  const handleHomeClick = () => {
    setQuery('');
    setSuggest(false);
    setMegaMenuOpen('');
    closeDrawer();
    navigate(ROUTES.HOME);
  };

  const handleBrowse = (categoryName) => {
    resetFilters();
    setSearchCategory(categoryName);
    setMegaMenuOpen('');
    setSuggest(false);
    closeDrawer();
    navigate(getCategoryRoute(categoryName));
  };

  const handleSearch = (text = query) => {
    recordSearch(text);
    setSuggest(false);
    setMegaMenuOpen('');
    closeDrawer();
    navigate(getCategoryRoute(searchCategory));
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#14532D] text-white transition-shadow ${
        scrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center gap-x-3 gap-y-4 px-4 py-4 md:gap-x-4 lg:px-7 lg:py-5">
        <button
          type="button"
          aria-label="Madino Supermarket home"
          onClick={handleHomeClick}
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

        <span
          aria-hidden="true"
          className="mx-1 hidden h-9 w-px shrink-0 bg-white/15 xl:block"
        />

        <button
          type="button"
          aria-label={`Change delivery location, currently ${location}`}
          onClick={() => {
            setSuggest(false);
            openDrawer('location');
          }}
          className="hidden min-h-12 shrink-0 items-center gap-2 rounded-lg px-2 text-left hover:bg-white/10 focus-visible:outline-yellow-300! xl:flex"
        >
          <Icon name="pin" className="h-5 w-5 text-green-100" />
          <span>
            <span className="block text-xs leading-5 text-green-100">
              Deliver to
            </span>
            <strong className="flex max-w-32 items-center gap-1 text-sm font-semibold">
              <span className="truncate">{location}</span>
              <Icon name="chevron" className="h-3.5 w-3.5" />
            </strong>
          </span>
        </button>

        <div className="relative order-last flex h-[52px] w-full min-w-0 rounded-xl bg-white text-gray-900 shadow-sm ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-[#FFD814] md:order-none md:flex-1">
          <div className="relative my-2 hidden w-36 shrink-0 items-center border-r border-gray-200 lg:flex">
            <select
              aria-label="Search category"
              value={searchCategory}
              onChange={(e) => {
                const nextCategory = e.target.value;
                setSearchCategory(nextCategory);
                resetFilters();
                if (isListingRoute) {
                  navigate(getCategoryRoute(nextCategory));
                }
              }}
              className="h-full w-full appearance-none rounded-l-xl bg-white pl-4 pr-8 text-sm text-gray-700 outline-none"
            >
              <option>All categories</option>
              {departments.map((d) => (
                <optgroup key={d.name} label={d.name}>
                  <option value={d.name}>{d.name}</option>
                  {d.subs
                    .filter((sub) => sub !== d.name && sub !== 'All deals')
                    .map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <Icon
              name="chevron"
              className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-gray-600"
            />
          </div>

          <input
            aria-label="Search all products"
            value={query}
            onFocus={() => {
              setSuggest(true);
              setMegaMenuOpen('');
            }}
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
                  {debouncedQuery
                    ? 'Matching products'
                    : 'Discover your next favorite'}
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
                {suggestionItems.map((text) => (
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
                {debouncedQuery &&
                  !products.some((p) =>
                    p.name.toLowerCase().includes(debouncedQuery.toLowerCase()),
                  ) && (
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
              setAccountTab('Profile');
              setSuggest(false);
              setMegaMenuOpen('');
              closeDrawer();
              navigate(ROUTES.ACCOUNT);
            }}
            className="flex min-h-12 items-center gap-2.5 rounded-lg px-2 text-left hover:bg-white/10 focus-visible:outline-yellow-300! lg:px-3"
          >
            <Icon name="user" className="h-[22px] w-[22px]" />
            <span className="hidden lg:block">
              <span className="block text-xs leading-5 text-green-100">
                Welcome to Madino
              </span>
              <strong className="flex items-center gap-1 text-sm font-semibold">
                Your account
                <Icon name="chevron" className="h-3.5 w-3.5" />
              </strong>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAccountTab('Orders');
              setSuggest(false);
              setMegaMenuOpen('');
              closeDrawer();
              navigate(ROUTES.ACCOUNT);
            }}
            className="hidden min-h-12 rounded-lg px-3 text-left hover:bg-white/10 focus-visible:outline-yellow-300! xl:block"
          >
            <span className="block text-xs leading-5 text-green-100">
              Track &amp; manage
            </span>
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
              <span className="block text-xs leading-5 text-green-100">
                Your basket
              </span>
              <strong className="block text-sm font-semibold">Cart</strong>
            </span>
          </button>
        </div>
      </div>

      <NavBar
        active={activeDepartment}
        opened={megaMenuOpen}
        onOpen={setMegaMenuOpen}
        onBrowse={handleBrowse}
        onAll={() => openDrawer('categories')}
      />
    </header>
  );
}
