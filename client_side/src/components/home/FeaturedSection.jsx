import { useNavigate } from 'react-router-dom';
import ProductCarousel from '@/components/product/ProductCarousel';
import Icon from '@/components/ui/Icon';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { getCategoryRoute } from '@/constants/routes';
import { featuredSections } from '@/data/banners';
import { departments } from '@/data/categories';
import { useUI } from '@/hooks/useUI';
import { getImageUrl } from '@/utils/formatPrice';

/**
 * Department spotlight banner paired with its curated product carousel.
 * @param {{ name: 'Clothes'|'Electronics'|'Furniture'|'Groceries' }} props
 */
export default function FeaturedSection({ name }) {
  const navigate = useNavigate();
  const { resetFilters } = useUI();

  const department = departments.find((d) => d.name === name);
  const config = featuredSections[name];

  if (!department || !config) return null;

  return (
    <section className="mt-8">
      <button
        type="button"
        onClick={() => {
          resetFilters();
          navigate(getCategoryRoute(name));
        }}
        className="group relative flex min-h-56 w-full items-center overflow-hidden rounded-2xl bg-green-950 p-7 text-left text-white md:p-10"
      >
        <ImageWithFallback
          src={getImageUrl(department.image, 1400)}
          alt={name}
          lazy
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        <span className="relative max-w-lg">
          <span className="text-sm font-semibold tracking-widest">
            {name.toUpperCase()}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
            {config.title}
          </h2>
          <p className="mt-3 text-sm">{config.copy}</p>
          <span className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-lg bg-white px-5 text-sm font-bold text-green-950">
            Explore collection <Icon name="arrow" />
          </span>
        </span>
      </button>

      <ProductCarousel title={config.rowTitle} group={name} />
    </section>
  );
}
