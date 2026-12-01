import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '@/components/product/ProductCard';
import Icon from '@/components/ui/Icon';
import { getCategoryRoute } from '@/constants/routes';
import { getCollectionRow } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

/**
 * Accessible horizontal product carousel with pause/play auto-advance and keyboard navigation.
 * @param {{
 *   title: string,
 *   deals?: boolean,
 *   group?: string,
 *   headerAddon?: import('react').ReactNode
 * }} props
 */
export default function ProductCarousel({
  title,
  deals = false,
  group,
  headerAddon = null,
}) {
  const navigate = useNavigate();
  const { purchasedIds } = useCart();
  const { resetFilters } = useUI();

  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const visibleRef = useRef(false);

  const [edges, setEdges] = useState({ start: true, end: false });
  const [automatic, setAutomatic] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const rowProducts = getCollectionRow({ group, title, purchasedIds });

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting || false;
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!automatic) return;
    const timer = setInterval(() => {
      const node = trackRef.current;
      if (
        !node ||
        pausedRef.current ||
        !visibleRef.current ||
        document.hidden ||
        node.scrollWidth <= node.clientWidth + 2
      ) {
        return;
      }
      const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 2;
      const width =
        (node.firstElementChild?.getBoundingClientRect().width || 165) + 12;
      if (atEnd) {
        node.scrollTo({ left: 0, behavior: 'instant' });
      } else {
        node.scrollBy({
          left: width,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        });
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [automatic]);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const syncEdges = () => {
      setEdges({
        start: node.scrollLeft <= 2,
        end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 2,
      });
    };
    syncEdges();
    node.addEventListener('scroll', syncEdges, { passive: true });
    const observer = new ResizeObserver(syncEdges);
    observer.observe(node);
    return () => {
      node.removeEventListener('scroll', syncEdges);
      observer.disconnect();
    };
  }, [rowProducts.length]);

  const move = (direction) => {
    setAutomatic(false);
    const node = trackRef.current;
    if (!node) return;
    const card = node.firstElementChild;
    const width = (card?.getBoundingClientRect().width || 165) + 12;
    const distance =
      Math.max(1, Math.floor((node.clientWidth + 12) / width)) * width;
    node.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };

  const handleBrowse = () => {
    resetFilters();
    navigate(getCategoryRoute(deals ? 'Deals' : group || 'All categories'));
  };

  const renderControl = (direction) => (
    <button
      type="button"
      aria-label={`${direction < 0 ? 'Previous' : 'Next'} ${title} products`}
      disabled={direction < 0 ? edges.start : edges.end}
      onClick={() => move(direction)}
      className="flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full border border-green-200 bg-white text-green-900 shadow-sm transition-colors hover:border-green-700 hover:bg-green-50 focus-visible:ring-2 focus-visible:ring-green-700 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none"
    >
      <Icon name="arrow" className={direction < 0 ? 'rotate-180' : ''} />
    </button>
  );

  return (
    <section
      aria-label={title}
      aria-roledescription="carousel"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          pausedRef.current = false;
        }
      }}
      className="mt-7 rounded-xl bg-white p-4 shadow-sm lg:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="font-heading text-xl font-bold lg:text-2xl">{title}</h2>
          {headerAddon}
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-pressed={automatic}
            aria-label={`${automatic ? 'Pause' : 'Start'} automatic sliding for ${title}`}
            onClick={() => setAutomatic((value) => !value)}
            className="min-h-11 rounded-lg border border-gray-200 px-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            {automatic ? 'Pause slider' : 'Play slider'}
          </button>
          <button
            type="button"
            className="min-h-11 text-sm font-semibold text-green-800"
            onClick={handleBrowse}
          >
            View all →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 md:gap-3">
        {renderControl(-1)}
        <div
          ref={trackRef}
          role="region"
          aria-label={`${title} slider`}
          tabIndex={0}
          onTouchStart={() => setAutomatic(false)}
          onWheel={() => setAutomatic(false)}
          onKeyDown={(e) => {
            if (
              e.target === e.currentTarget &&
              (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
            ) {
              e.preventDefault();
              move(e.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
          className="grid min-w-0 auto-cols-[minmax(165px,80%)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain snap-x snap-proximity rounded-lg py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 md:auto-cols-[calc((100%_-_24px)/3)] xl:auto-cols-[calc((100%_-_60px)/6)]"
        >
          {title === 'Buy it again' && !purchasedIds.length && (
            <div className="col-span-2 flex flex-col justify-center rounded-xl bg-green-50 p-5">
              <h3 className="text-lg font-bold text-green-950">
                Your next everyday favorites
              </h3>
              <p className="mt-2 font-body text-sm leading-6 text-gray-700">
                Complete a demo order and your purchased items will appear here.
                For now, explore these popular picks.
              </p>
            </div>
          )}
          {rowProducts.slice(0, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {renderControl(1)}
      </div>
    </section>
  );
}
