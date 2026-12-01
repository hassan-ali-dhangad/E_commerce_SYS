import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LOCATION,
  DELIVERY_SLOTS,
  MAX_PRICE_LIMIT,
  PAYMENT_METHODS,
} from '@/constants/config';

export const UIContext = createContext(null);

/**
 * Provides global UI state: drawers, toasts, mega-menu, location, search, filters, and checkout progress.
 * @param {{ children: import('react').ReactNode }} props
 */
export function UIProvider({ children }) {
  const [drawer, setDrawer] = useState('');
  const [toast, setToast] = useState('');
  const [megaMenuOpen, setMegaMenuOpen] = useState('');
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [sort, setSort] = useState('Featured');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_LIMIT);
  const [activeFilters, setActiveFilters] = useState({});
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [deliverySlot, setDeliverySlot] = useState(DELIVERY_SLOTS[0]);
  const [accountTab, setAccountTab] = useState('Profile');

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToast('');
  }, []);

  const openDrawer = useCallback((name) => {
    setMegaMenuOpen('');
    setDrawer(name);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawer('');
  }, []);

  const resetFilters = useCallback(() => {
    setActiveFilters({});
    setOrganicOnly(false);
    setMaxPrice(MAX_PRICE_LIMIT);
    setQuery('');
  }, []);

  const recordSearch = useCallback((text) => {
    setQuery(text);
    setRecentSearches((prev) =>
      [text, ...prev.filter((item) => item !== text)].slice(0, 4),
    );
  }, []);

  const value = useMemo(
    () => ({
      drawer,
      setDrawer,
      openDrawer,
      closeDrawer,
      toast,
      showToast,
      dismissToast,
      megaMenuOpen,
      setMegaMenuOpen,
      location,
      setLocation,
      query,
      setQuery,
      recentSearches,
      recordSearch,
      sort,
      setSort,
      organicOnly,
      setOrganicOnly,
      maxPrice,
      setMaxPrice,
      activeFilters,
      setActiveFilters,
      resetFilters,
      checkoutStep,
      setCheckoutStep,
      paymentMethod,
      setPaymentMethod,
      deliverySlot,
      setDeliverySlot,
      accountTab,
      setAccountTab,
    }),
    [
      drawer,
      openDrawer,
      closeDrawer,
      toast,
      showToast,
      dismissToast,
      megaMenuOpen,
      location,
      query,
      recentSearches,
      recordSearch,
      sort,
      organicOnly,
      maxPrice,
      activeFilters,
      resetFilters,
      checkoutStep,
      paymentMethod,
      deliverySlot,
      accountTab,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}
