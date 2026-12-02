import { useEffect, useState } from 'react';

/**
 * Return a debounced copy of a value after the given delay in milliseconds.
 * @template T
 * @param {T} value
 * @param {number} [delay=200]
 * @returns {T}
 */
export function useDebounce(value, delay = 200) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
