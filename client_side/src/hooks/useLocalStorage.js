import { useEffect, useState } from 'react';

/**
 * Persist React state in localStorage with safe JSON parsing.
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @returns {[T, import('react').Dispatch<import('react').SetStateAction<T>>]}
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
    } catch {
      // Ignore storage access or parse errors in restricted environments
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage write errors
    }
  }, [key, value]);

  return [value, setValue];
}
