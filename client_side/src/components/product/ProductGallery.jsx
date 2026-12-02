import Image from '@/components/ui/Image';
import { photo } from '@/utils/productHelpers';

export default function ProductGallery({ product }) {
  return (
    <div>
      <Image
        lazy
        src={photo(product.image, 900)}
        alt={product.name}
        className="h-80 w-full rounded-xl object-cover transition-transform hover:scale-105"
      />
      <div className="mt-4 flex gap-3">
        {[0, 1, 2].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Product image ${n + 1}`}
            className="rounded-lg border border-green-700 p-1"
          >
            <Image
              lazy
              src={photo(product.image, 200)}
              alt=""
              className="h-16 w-16 rounded object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
