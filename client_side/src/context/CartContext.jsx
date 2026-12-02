import { createContext, useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { PROMO_CODE, STORAGE_KEYS } from '@/constants/config';
import { products } from '@/data/products';
import { useUI } from '@/hooks/useUI';
import { calculateCartTotals } from '@/utils/calculateDiscount';

export const CartContext = createContext(null);

function loadInitialCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '{}');
  } catch {
    return {};
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_QUANTITY': {
      const { id, delta } = action.payload;
      const next = { ...state, [id]: Math.max(0, (state[id] || 0) + delta) };
      if (!next[id]) delete next[id];
      return next;
    }
    case 'REMOVE_ITEM': {
      const next = { ...state };
      delete next[action.payload];
      return next;
    }
    case 'CLEAR_CART':
      return {};
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(false);
  const { showToast } = useUI();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const updateQuantity = useCallback(
    (id, delta) => {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id, delta } });
      if (delta > 0) {
        showToast('Added to cart');
      }
    },
    [showToast],
  );

  const removeItem = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const applyPromo = useCallback(() => {
    const valid = promo.toUpperCase() === PROMO_CODE;
    setDiscount(valid);
    showToast(valid ? '10% discount applied' : 'Try FRESH10 for 10% off');
  }, [promo, showToast]);

  const cartItems = useMemo(
    () =>
      products
        .filter((p) => cart[p.id])
        .map((p) => ({ product: p, quantity: cart[p.id] })),
    [cart],
  );

  const count = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const subtotal = useMemo(
    () => products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0),
    [cart],
  );

  const totals = useMemo(
    () => calculateCartTotals(subtotal, discount),
    [subtotal, discount],
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        count,
        subtotal,
        promo,
        setPromo,
        discount,
        applyPromo,
        updateQuantity,
        removeItem,
        clearCart,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
