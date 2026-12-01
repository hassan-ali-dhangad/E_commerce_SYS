import { useEffect, useState } from 'react';

/**
 * Debounce a changing value by the specified delay in milliseconds.
 * @template T
 * @param {T} value
 * @param {number} [delay=200]
 * @returns {T}
 */
export function useDebounce(value, delay = 200) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
