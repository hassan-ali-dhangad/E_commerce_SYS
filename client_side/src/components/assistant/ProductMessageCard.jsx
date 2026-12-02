import { useEffect, useState } from 'react';
import Image from '@/components/ui/Image';
import Rating from '@/components/ui/Rating';
import { money } from '@/utils/formatPrice';
import { photo, ratingFor, reviewsFor } from '@/utils/productHelpers';

export default function ProductMessageCard({ product, onAdd, onView }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1000);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <article className="mt-3 rounded-xl border border-gray-200 bg-white p-3">
      <div className="flex gap-3">
        <Image
          lazy
          src={photo(product.image, 180)}
          alt={product.name}
          className="h-16 w-16 shrink-0 rounded-lg bg-gray-100 object-cover"
        />
        <div className="min-w-0">
          <p className="line-clamp-2 font-body text-sm font-semibold leading-5">
            {product.name}
          </p>
          <Rating compact rating={ratingFor(product)} reviews={reviewsFor(product)} />
          <strong className="mt-1 block font-body text-sm">{money(product.price)}</strong>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => {
            onAdd();
            setAdded(true);
          }}
          className="min-h-11 flex-1 rounded-full bg-[#FFD814] px-2 text-sm font-bold text-gray-950"
        >
          {added ? 'Added ✓' : 'Add to cart'}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-gray-200 px-4 text-sm font-semibold text-green-900 hover:bg-green-50"
          onClick={onView}
        >
          View
        </button>
      </div>
    </article>
  );
}
