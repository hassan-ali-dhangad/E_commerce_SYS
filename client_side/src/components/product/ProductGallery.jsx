import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Product detail image gallery with main preview and thumbnail strip.
 * @param {{ product: import('@/data/products').Product }} props
 */
export default function ProductGallery({ product }) {
  return (
    <div>
      <ImageWithFallback
        src={getImageUrl(product.image, 900)}
        alt={product.name}
        className="h-80 w-full rounded-xl object-cover transition-transform hover:scale-105"
      />
      <div className="mt-4 flex gap-3">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            aria-label={`Product image ${index + 1}`}
            className="rounded-lg border border-green-700 p-1"
          >
            <ImageWithFallback
              src={getImageUrl(product.image, 200)}
              alt=""
              lazy
              className="h-16 w-16 rounded object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
