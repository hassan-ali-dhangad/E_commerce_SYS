import { createContext, useCallback } from 'react';
import { STORAGE_KEYS } from '@/constants/config';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [savedIds, setSavedIds] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);

  const toggleSaved = useCallback(
    (id) => {
      setSavedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [setSavedIds],
  );

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds]);

  return (
    <WishlistContext.Provider value={{ savedIds, toggleSaved, isSaved }}>
      {children}
    </WishlistContext.Provider>
  );
}
