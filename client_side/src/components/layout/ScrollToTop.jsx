import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll window to the top immediately on route pathname changes.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
