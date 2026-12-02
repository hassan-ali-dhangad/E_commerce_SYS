import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import Image from '@/components/ui/Image';
import QuantityStepper from '@/components/ui/QuantityStepper';
import Rating from '@/components/ui/Rating';
import { cn } from '@/utils/cn';
import { money } from '@/utils/formatPrice';
import {
  oldPriceFor,
  photo,
  ratingFor,
  reviewsFor,
  saleFor,
  sizesFor,
} from '@/utils/productHelpers';

export default function ListingProductCard({
  product,
  quantity,
  onChangeQuantity,
  onView,
  onQuickView,
  list,
  saved,
  onToggleSave,
}) {
  const isSale = saleFor(product);
  const sizes = sizesFor(product);

  return (
    <article
      className={cn(
        'group relative flex h-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg',
        list ? 'flex-row' : 'flex-col',
      )}
    >
      <div
        className={cn(
          'relative shrink-0 overflow-hidden bg-[#f4f5f2]',
          list ? 'w-[38%] max-w-60' : 'aspect-[4/5]',
        )}
      >
        <button
          type="button"
          onClick={onView}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            lazy
            src={photo(product.image, 650)}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </button>
        <Badge
          variant={isSale ? 'sale' : 'surface'}
          className="absolute left-2 top-2 font-semibold"
        >
          {isSale ? '−20%' : product.tag === 'New arrival' ? 'New' : product.tag}
        </Badge>
        <button
          type="button"
          aria-label={`${saved ? 'Unsave' : 'Save'} ${product.name}`}
          aria-pressed={saved}
          onClick={onToggleSave}
          className={cn(
            'absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm',
            saved ? 'text-red-700' : 'text-gray-600',
          )}
        >
          <Icon name="heart" />
        </button>
        <button
          type="button"
          aria-label={`Quick view ${product.name}`}
          onClick={onQuickView}
          className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-green-950 shadow-md transition-opacity focus:opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <Icon name="eye" />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 md:p-4">
        <p className="mb-1 text-xs font-medium text-gray-600">
          {product.brand || 'Madino Select'}
        </p>
        <button
          type="button"
          onClick={onView}
          className="line-clamp-2 min-h-11 text-left font-body! text-sm font-semibold leading-5 hover:text-green-800"
        >
          {product.name}
        </button>
        <Rating rating={ratingFor(product)} reviews={reviewsFor(product)} />
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <strong className="font-body text-xl">{money(product.price)}</strong>
          {isSale && (
            <>
              <del className="text-xs text-gray-600">{money(oldPriceFor(product))}</del>
              <span className="text-xs font-semibold text-red-700">−20%</span>
            </>
          )}
        </div>
        {(product.department === 'Clothes' || product.department === 'Furniture') && (
          <div
            className="mt-3 flex gap-1.5"
            aria-label={`Color: ${product.attributes?.Color || 'Natural'}`}
          >
            {['#d9cbb5', '#222b26', '#9cae96'].map((swatch) => (
              <span
                key={swatch}
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ background: swatch }}
              />
            ))}
          </div>
        )}
        <p className="mt-2 min-h-5 text-xs text-gray-600">
          {product.department === 'Clothes'
            ? `${product.category === 'Kids' ? 'Ages' : 'Sizes'} ${sizes[0]}–${sizes[sizes.length - 1]}`
            : product.unit}
        </p>

        <div className="mt-auto pt-3">
          <p className="mb-3 text-xs leading-5 text-green-800">
            In stock <span className="text-gray-600">· Delivery available</span>
          </p>
          {quantity > 0 ? (
            <QuantityStepper
              productName={product.name}
              quantity={quantity}
              onDecrement={() => onChangeQuantity(-1)}
              onIncrement={() => onChangeQuantity(1)}
              buttonClassName="h-11 w-11 text-xl"
            />
          ) : (
            <button
              type="button"
              onClick={() => onChangeQuantity(1)}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#FFD814] px-2 text-sm font-bold text-gray-950 hover:bg-yellow-400"
            >
              <span aria-hidden="true">+</span>Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
