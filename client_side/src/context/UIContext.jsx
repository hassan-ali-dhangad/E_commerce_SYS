import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_DELIVERY_LOCATION,
  DEFAULT_DELIVERY_SLOT,
  DEFAULT_PAYMENT_METHOD,
  STORAGE_KEYS,
} from '@/constants/config';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [drawer, setDrawer] = useState('');
  const [toast, setToast] = useState('');
  const [desktop, setDesktop] = useState(() =>
    window.matchMedia('(min-width: 1024px)').matches,
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage(
    STORAGE_KEYS.SIDEBAR_COLLAPSED,
    false,
  );
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantPinned, setAssistantPinned] = useState(false);
  const [assistantSeen, setAssistantSeen] = useLocalStorage(
    STORAGE_KEYS.AI_SEEN,
    false,
  );
  const [location, setLocation] = useState(DEFAULT_DELIVERY_LOCATION);
  const [accountTab, setAccountTab] = useState('Profile');
  const [recentSearches, setRecentSearches] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState(DEFAULT_PAYMENT_METHOD);
  const [deliverySlot, setDeliverySlot] = useState(DEFAULT_DELIVERY_SLOT);
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [order, setOrder] = useState('');
  const [purchased, setPurchased] = useLocalStorage(STORAGE_KEYS.PURCHASED, []);
  const [headerHeight, setHeaderHeight] = useState(92);
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    const measure = () => setHeaderHeight(Math.ceil(header.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => {
      setDesktop(media.matches);
      setDrawer((current) => (current === 'categories' ? '' : current));
    };
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = useCallback((message) => setToast(message), []);
  const clearToast = useCallback(() => setToast(''), []);
  const openDrawer = useCallback((name) => setDrawer(name), []);
  const closeDrawer = useCallback(() => setDrawer(''), []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((value) => !value);
  }, [setSidebarCollapsed]);

  const expandSidebar = useCallback(() => {
    setSidebarCollapsed(false);
  }, [setSidebarCollapsed]);

  const toggleAssistant = useCallback(() => {
    setAssistantOpen((open) => !open);
    setAssistantSeen(true);
  }, [setAssistantSeen]);

  const closeAssistant = useCallback(() => {
    setAssistantOpen(false);
  }, []);

  const addRecentSearch = useCallback((term) => {
    if (!term) return;
    setRecentSearches((prev) => [term, ...prev.filter((x) => x !== term)].slice(0, 4));
  }, []);

  const completeDemoOrder = useCallback(
    ({ number, total, purchasedIds }) => {
      setOrder(number);
      try {
        localStorage.setItem(
          STORAGE_KEYS.LAST_ORDER,
          JSON.stringify({ number, total, date: new Date().toISOString() }),
        );
      } catch {
        // Ignore storage write errors
      }
      setPurchased((prev) => [...new Set([...prev, ...purchasedIds])]);
    },
    [setPurchased],
  );

  return (
    <UIContext.Provider
      value={{
        drawer,
        openDrawer,
        closeDrawer,
        toast,
        showToast,
        clearToast,
        desktop,
        sidebarCollapsed,
        toggleSidebar,
        expandSidebar,
        assistantOpen,
        assistantPinned,
        setAssistantPinned,
        assistantSeen,
        toggleAssistant,
        closeAssistant,
        location,
        setLocation,
        accountTab,
        setAccountTab,
        recentSearches,
        addRecentSearch,
        paymentMethod,
        setPaymentMethod,
        deliverySlot,
        setDeliverySlot,
        checkoutStep,
        setCheckoutStep,
        order,
        purchased,
        completeDemoOrder,
        headerRef,
        headerHeight,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
