import Image from '@/components/ui/Image';
import Modal from '@/components/ui/Modal';
import { cn } from '@/utils/cn';
import { money } from '@/utils/formatPrice';
import { photo, sizesFor } from '@/utils/productHelpers';
import { FILTER_CONTROL_CLASS } from './ProductFilters';

export default function ProductQuickView({
  product,
  size,
  onChangeSize,
  cartQuantity,
  onAddToCart,
  onViewDetails,
  onClose,
}) {
  if (!product) return null;

  return (
    <Modal
      title="A closer look"
      titleId="listing-dialog-title"
      maxWidth="max-w-lg"
      zIndex="z-[80]"
      backdropClass="bg-black/35"
      lockScroll
      animated
      headerClassName="mb-6 border-b border-gray-100 pb-4"
      titleClassName="text-xl font-bold"
      closeButtonClassName="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100"
      onClose={onClose}
    >
      <Image
        lazy
        src={photo(product.image, 800)}
        alt={product.name}
        className="aspect-[4/5] max-h-80 w-full rounded-xl bg-gray-100 object-cover"
      />
      <p className="mt-5 text-sm text-green-800">{product.tag}</p>
      <h2 className="mt-2 text-2xl font-bold">{product.name}</h2>
      <p className="mt-3 font-body text-2xl font-bold">{money(product.price)}</p>
      <p className="my-4 text-sm leading-6 text-gray-600">
        {product.details?.[0] || 'Selected for quality and everyday value.'}
      </p>
      <label className="text-sm">
        {product.department === 'Clothes' ? 'Size' : 'Pack / edition'}
        <select
          aria-label="Choose product size"
          value={size}
          onChange={(e) => onChangeSize(e.target.value)}
          className={cn(FILTER_CONTROL_CLASS, 'my-2 w-full')}
        >
          {sizesFor(product).map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <button
        type="button"
        className="mt-4 min-h-11 rounded-full bg-[#FFD814] text-sm font-bold"
        onClick={onAddToCart}
      >
        Add to cart{cartQuantity ? ` (${cartQuantity} in basket)` : ''}
      </button>
      <button
        type="button"
        className="mt-3 min-h-11 text-sm font-semibold text-green-800"
        onClick={onViewDetails}
      >
        View full details →
      </button>
    </Modal>
  );
}
