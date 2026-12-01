import { useEffect, useState } from 'react';

/**
 * Track whether the page has scrolled past a vertical threshold.
 * @param {number} [threshold=30]
 * @returns {boolean}
 */
export function useScrollPosition(threshold = 30) {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > threshold : false,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
