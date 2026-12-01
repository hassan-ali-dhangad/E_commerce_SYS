import { createContext, useCallback, useEffect, useMemo, useReducer } from 'react';
import { PROMO_CODE } from '@/constants/config';
import { products } from '@/data/products';
import { calculateCartTotals } from '@/utils/calculateDiscount';

export const CartContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

function getInitialState() {
  const lastOrder = readStorage('madino-last-order', null);
  return {
    cart: readStorage('madino-cart', {}),
    promoCode: '',
    discountApplied: false,
    purchasedIds: readStorage('madino-purchased', []),
    orderNumber: lastOrder?.number || '',
  };
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_QUANTITY': {
      const { id, delta } = action.payload;
      const nextCart = {
        ...state.cart,
        [id]: Math.max(0, (state.cart[id] || 0) + delta),
      };
      if (!nextCart[id]) {
        delete nextCart[id];
      }
      return { ...state, cart: nextCart };
    }
    case 'REMOVE_ITEM': {
      const nextCart = { ...state.cart };
      delete nextCart[action.payload];
      return { ...state, cart: nextCart };
    }
    case 'SET_PROMO_CODE': {
      return { ...state, promoCode: action.payload };
    }
    case 'APPLY_PROMO': {
      const isValid = state.promoCode.toUpperCase() === PROMO_CODE;
      return { ...state, discountApplied: isValid };
    }
    case 'COMPLETE_ORDER': {
      const { orderNumber, total, purchasedItemIds } = action.payload;
      const nextPurchased = [...new Set([...state.purchasedIds, ...purchasedItemIds])];
      writeStorage('madino-last-order', {
        number: orderNumber,
        total,
        date: new Date().toISOString(),
      });
      writeStorage('madino-purchased', nextPurchased);
      return {
        ...state,
        cart: {},
        orderNumber,
        purchasedIds: nextPurchased,
      };
    }
    case 'CLEAR_CART': {
      return { ...state, cart: {} };
    }
    default:
      return state;
  }
}

/**
 * Provides cart items, pricing totals, promo code state, and order persistence.
 * @param {{ children: import('react').ReactNode }} props
 */
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, getInitialState);

  useEffect(() => {
    writeStorage('madino-cart', state.cart);
  }, [state.cart]);

  const count = useMemo(
    () => Object.values(state.cart).reduce((sum, qty) => sum + qty, 0),
    [state.cart],
  );

  const subtotal = useMemo(
    () => products.reduce((sum, product) => sum + product.price * (state.cart[product.id] || 0), 0),
    [state.cart],
  );

  const totals = useMemo(
    () => calculateCartTotals(subtotal, state.discountApplied),
    [subtotal, state.discountApplied],
  );

  const cartProducts = useMemo(
    () => products.filter((product) => state.cart[product.id]),
    [state.cart],
  );

  const updateQuantity = useCallback((id, delta) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, delta } });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const setPromoCode = useCallback((code) => {
    dispatch({ type: 'SET_PROMO_CODE', payload: code });
  }, []);

  const applyPromo = useCallback(() => {
    dispatch({ type: 'APPLY_PROMO' });
    return state.promoCode.toUpperCase() === PROMO_CODE;
  }, [state.promoCode]);

  const completeOrder = useCallback(() => {
    const orderNumber = `MD-${Date.now().toString().slice(-7)}`;
    const purchasedItemIds = cartProducts.map((product) => product.id);
    dispatch({
      type: 'COMPLETE_ORDER',
      payload: { orderNumber, total: totals.total, purchasedItemIds },
    });
    return orderNumber;
  }, [cartProducts, totals.total]);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const value = useMemo(
    () => ({
      cart: state.cart,
      cartProducts,
      count,
      ...totals,
      promoCode: state.promoCode,
      discountApplied: state.discountApplied,
      purchasedIds: state.purchasedIds,
      orderNumber: state.orderNumber,
      updateQuantity,
      removeItem,
      setPromoCode,
      applyPromo,
      completeOrder,
      clearCart,
    }),
    [
      state.cart,
      cartProducts,
      count,
      totals,
      state.promoCode,
      state.discountApplied,
      state.purchasedIds,
      state.orderNumber,
      updateQuantity,
      removeItem,
      setPromoCode,
      applyPromo,
      completeOrder,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
